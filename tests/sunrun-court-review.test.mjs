import test from "node:test";
import assert from "node:assert/strict";
import review from "../lib/sunrun-court-review.json" with { type: "json" };
import { courtRecords, filterCourtRecords } from "../lib/sunrun-court-records.ts";
import ct from "../docs/research/ct-superior-2026-12-30.json" with { type: "json" };

const residential = "Residential suits against Sunrun";
const request = "Sunrun arbitration request in individual suit";
const byFinding = (finding, group) => filterCourtRecords({finding,group});

test("the review covers every stable ID and separates filing parties", () => {
  assert.deepEqual(Object.keys(review).sort(),courtRecords.map(r=>r.id).sort());
  for (const r of courtRecords) {
    assert.ok(r.group);
    assert.equal(new Set(r.findings).size,r.findings.length);
    if (r.topic==="Foreclosures naming Sunrun") assert.equal(r.group,"Foreclosures filed by others");
    if (r.collection) assert.equal(r.group,"Contract suits filed by Sunrun");
  }
  assert.equal(filterCourtRecords({group:residential}).length,39);
  assert.equal(filterCourtRecords({group:"Contract suits filed by Sunrun"}).length,36);
  assert.equal(byFinding("Signature or consent",residential).length,17);
  assert.equal(byFinding("Roof work or warranty",residential).length,10);
  assert.equal(byFinding("Change order or revised agreement","Contract suits filed by Sunrun").length,8);
});

test("individual arbitration requests exclude other movants, discussions and contract text alone", () => {
  const requests = byFinding(request,residential);
  assert.equal(requests.length,16);
  assert.equal(requests.filter(r=>r.findings.includes("Agreed arbitration motion at filing")).length,2);
  assert.equal(byFinding(request,"Individual suits with uncertain residential link").length,11);
  assert.equal(byFinding(request).length,27);
  assert.ok(byFinding(request).every(r=>r.reviewDetail && !r.collection));
  assert.deepEqual(filterCourtRecords({finding:request,state:"Connecticut"}).map(r=>r.id),["case-connecticut-ttd-cv25-6032106-s"]);
  assert.equal(requests.some(r=>r.id==="case-puerto-rico-cc-2024-0599"),false);
  assert.equal(filterCourtRecords({finding:request,q:"4:25-cv-02848"}).length,1);
  assert.equal(filterCourtRecords({finding:request,q:"HHD-CV26-6233259-S"}).length,0);
  assert.ok(requests.find(r=>r.id==="case-connecticut-ttd-cv25-6032106-s").sources.some(([,url])=>url.endsWith("31234119")));
});

test("collection figures reconcile to the correct exhibit and complaint", () => {
  const rows = courtRecords.filter(r=>r.collection);
  const notices = rows.filter(r=>r.notice);
  for (const r of rows) {
    for (const exhibit of [r.contract,r.notice].filter(Boolean)) {
      assert.ok(ct[r.dockets[0]].documentNumbers.includes(exhibit.document));
      assert.ok(r.sources.some(([,url])=>url.endsWith("="+exhibit.document)));
      assert.ok(Number.isInteger(exhibit.page) && exhibit.page>0);
    }
    if (r.notice) {
      const delta=r.collection.claimCents-r.notice.makeWholeCents;
      assert.ok(delta===0 || delta===r.notice.electricityCents);
      assert.ok(r.findings.includes(delta===0 ? "CT claim matches make-whole amount alone" : "CT claim matches both notice charges"));
    }
  }
  assert.equal(notices.length,16);
  assert.equal(notices.reduce((n,r)=>n+r.notice.makeWholeCents,0),44822100);
  assert.equal(notices.reduce((n,r)=>n+r.notice.electricityCents,0),1254117);
  assert.equal(byFinding("CT claim matches both notice charges").length,11);
  assert.equal(byFinding("CT claim matches make-whole amount alone").length,5);
  assert.equal(rows.filter(r=>r.contract).length,31);
  const wording=byFinding("CT collections with one-arbitrator wording");
  assert.equal(wording.length,23);
  assert.equal(wording.reduce((n,r)=>n+r.collection.claimCents,0),67109718);
  assert.equal(wording.reduce((n,r)=>n+(r.collection.judgmentCents??0),0),34960758);
  assert.equal(wording.filter(r=>r.findings.includes("Contract version 2020Q1V1")).length,10);
  assert.equal(rows.find(r=>r.dockets.includes("UWY-CV24-6082720-S")).contract.document,28786622);
});

test("rendered filters support combined searches and page-specific sources", async () => {
  const {default:worker}=await import("../dist/server/index.js");
  for (const query of [{group:residential,finding:request},{finding:"Itemized deactivation notice"},{group:"Contract suits filed by Sunrun",finding:"Contract version 2020Q1V1"}]) {
    const res=await worker.fetch(new Request("http://localhost/cases/sunrun-court-records?"+new URLSearchParams(query)),{ASSETS:{fetch:async()=>new Response("Not found",{status:404})}},{waitUntil(){}});
    const html=await res.text();
    assert.equal(res.status,200);
    const matches=filterCourtRecords(query);
    assert.deepEqual([...html.matchAll(/<article\b[^>]*\bid="([^"]+)"/g)].map(m=>m[1]),matches.map(r=>r.id));
    for (const {notice,contract} of matches) for (const e of [notice,contract].filter(Boolean)) assert.ok(html.includes("DocumentNo="+e.document+"#page="+e.page));
  }
});

test("consumer listings use docket references and neutral anchors", () => {
  const groups = new Set([
    residential, "Contract suits filed by Sunrun", "Vivint-only customer cases",
    "Foreclosures filed by others", "Individual suits with uncertain residential link",
    "Calls, texts and lead generation", "Limited case information", "Consumer agency appeals",
  ]);
  for (const r of courtRecords.filter(r => groups.has(r.group))) {
    if (r.dockets.includes("TTD-CV26-6037193-S")) continue; // LLC defendant
    const ref = r.dockets[0]?.split(" ")[0] ?? r.caseReference?.match(/TCN-\d+/)?.[0];
    assert.ok(ref && r.name.endsWith(ref), r.id);
    assert.doesNotMatch(r.name, / v\. /);
    assert.match(r.id, /^(?:case-|ct-|sf-)/);
    assert.ok(filterCourtRecords({ q: ref }).some(item => item.id === r.id), r.id);
  }
});
