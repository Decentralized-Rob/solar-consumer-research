import test from "node:test";
import assert from "node:assert/strict";
import { courtRecords, filterCourtRecords } from "../lib/sunrun-court-records.ts";
import state from "../docs/research/ct-superior-2026-12-30.json" with { type: "json" };
import steins from "../docs/research/steins-ctd-2026-12-30.json" with { type: "json" };

test("each of the 98 Connecticut dockets has its own entry and the archived court links match", () => {
  const records = courtRecords.filter(r => r.state === "Connecticut" && r.court.startsWith("Connecticut Superior Court"));
  assert.equal(records.length,98);
  assert.equal(Object.keys(state).length,98);
  assert.equal(new Set(Object.values(state).flatMap(r => r.documentNumbers)).size,2512);
  assert.equal(new Set(Object.values(state).flatMap(r => r.archivedNumbers)).size,212);
  for (const [key, row] of Object.entries(state)) {
    const matches = records.filter(r => r.dockets.includes(key));
    assert.equal(matches.length,1,key);
    const r = matches[0];
    assert.ok(row.filed <= r.eventDate, key);
    const links = r.sources.map(s => s[1]);
    assert.equal(new Set(links).size,links.length,key);
    assert.ok(links.includes(row.docketUrl),key);
    for (const n of row.archivedNumbers) {
      assert.ok(row.documentNumbers.includes(n), n);
      assert.ok(links.includes("https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo="+n), key);
    }
  }
});

test("judgments are counted once and mortgage complaints never contribute awards", () => {
  const foreclosures = filterCourtRecords({topic:"Foreclosures naming Sunrun"});
  assert.equal(foreclosures.length,59);
  assert.ok(foreclosures.every(r => !r.collection));
  const cases = filterCourtRecords({topic:"Collections by Sunrun"}).map(r => r.collection);
  assert.equal(cases.length,32);
  const sum = (items,key) => items.reduce((total,r) => total + (r[key] ?? 0),0);
  const hearing = cases.filter(r => r.outcome === "Damages hearing");
  const agreed = cases.filter(r => r.outcome === "Stipulated");
  assert.equal(sum(cases,"claimCents"),90219542);
  assert.equal(hearing.length,12);
  assert.equal(hearing.filter(r => r.defaultOrders.at(-1)?.ground === "Failure to appear").length,11);
  assert.equal(hearing.filter(r => r.defaultOrders.at(-1)?.ground === "Failure to plead").length,1);
  assert.equal(agreed.length,5);
  assert.equal(sum(hearing,"awardCents"),36338087);
  assert.equal(sum(hearing,"costsCents"),576500);
  assert.ok(hearing.every(r => r.judgmentCents === r.awardCents + r.costsCents));
  assert.equal(sum(agreed,"judgmentCents"),10792321);
  assert.equal(cases.filter(r => r.judgmentCents != null).length,17);
  assert.equal(sum(cases,"judgmentCents"),47706908);
});

test("The collection suit, registration dispute and the state case distinguish outcomes and missing records", () => {
  const [tag] = filterCourtRecords({q:"DBD-CV-25-6053338-S"});
  assert.equal(tag.collection.outcome,"Withdrawn");
  assert.equal(tag.collection.judgmentCents,undefined);
  assert.equal(tag.listedFilings.length,11);
  assert.equal(tag.sources.length,8);
  assert.match(tag.evidenceNotes.join(" "),/May 30, 2025 and August 27, 2026/);
  assert.equal(steins.entries.length,60);
  assert.deepEqual(steins.entries.filter(e => e.available).map(e => e.no),[1]);
  const [st] = filterCourtRecords({q:steins.docket});
  assert.match(st.summary,/out-of-court settlement/);
  assert.match(st.evidenceNotes.join(" "),/connection remains unconfirmed/);
  assert.match(st.summary,/as to all defendants/);
  assert.equal(st.eventDate,"2025-12-05");
  const [ag] = filterCourtRecords({q:"HHD-CV24-6188068-S"});
  assert.equal(ag.statePayment.amountCents,30000000);
  assert.equal(ag.statePayment.judgmentDate,"2026-10-26");
  assert.equal(ag.eventLabel,"Default against Bright Planet only");
  assert.ok(filterCourtRecords({q:"Chandler Anderson"}).some(r=> r.dockets.includes("HHD-CV26-6233259-S")));
});

test("the December 30 appearance categories partition the 32 collection dockets", () => {
  const rows = courtRecords.filter(r => r.collection?.reviewedOn === "2026-12-30");
  assert.equal(rows.length,32);
  for (const [q,n] of [["Non-appearing",21],["Self-represented",9],["Attorney listed",2]]) {
    const filtered = filterCourtRecords({state:"Connecticut",topic:"Collections by Sunrun",q});
    assert.equal(filtered.length,n);
    assert.deepEqual(filtered.map(r=>r.id),rows.filter(r=>r.collection.appearance===q).map(r=>r.id));
  }
  const signed = rows.filter(r=>r.collection.judgmentCents !== undefined);
  assert.equal(signed.reduce((n,r)=>n+r.collection.claimCents,0),49048911);
  const absent = signed.filter(r=>r.collection.appearance==="Non-appearing");
  assert.equal(absent.length,11);
  assert.ok(absent.every(r=>r.collection.defaultOrders.at(-1)?.ground==="Failure to appear" && r.collection.outcome==="Damages hearing"));
  assert.equal(absent.reduce((n,r)=>n+r.collection.judgmentCents,0),31501687);
  assert.equal(rows.find(r=>r.dockets.includes("DBD-CV25-6053338-S")).collection.appearance,"Self-represented");
});

test("the Connecticut summary separates judgments, earlier defaults and overlapping liens", async () => {
  const { ctCollectionReview: review } = await import("../lib/sunrun-court-records.ts");
  assert.deepEqual([review.cases,review.claims,review.matched,review.matchedClaims,review.judgments],[32,90219542,17,49048911,47706908]);
  assert.deepEqual([review.defaults,review.closedAfterDefault,review.noAppearanceJudgments,review.noAppearanceCents],[25,7,11,31501687]);
  assert.deepEqual([review.afterDefault,review.byAgreement],[12,5]);
  assert.equal(review.lienCents,12246994);
  assert.deepEqual(review.liens.map(l=>[l.record.dockets[0],l.foreclosure.dockets[0],l.document,l.page,l.recorded,l.days,l.amountCents]),[
    ["NNH-CV24-6146539-S","NNH-CV26-6172879-S",33223740,4,"2025-06-16",7,6003050],
    ["FBT-CV24-6138085-S","FBT-CV25-6147124-S",30118272,4,"2025-05-09",11,2000000],
    ["HHD-CV25-6199566-S","HHD-CV26-6229732-S",33315592,3,"2026-02-11",21,4243944],
  ]);
  for (const link of review.liens) {
    assert.equal(link.amountCents, link.record.collection.judgmentCents);
    assert.equal(link.foreclosure.topic, "Foreclosures naming Sunrun");
    assert.ok(state[link.foreclosure.dockets[0]].archivedNumbers.includes(link.document));
    assert.equal(link.complaintUrl, "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo="+link.document+"#page="+link.page);
    for (const record of [link.record,link.foreclosure]) {
      assert.deepEqual(filterCourtRecords({q:record.dockets[0]}).map(r=>r.id),[record.id]);
    }
  }
});
