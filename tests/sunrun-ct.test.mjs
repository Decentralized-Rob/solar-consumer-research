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

test("Taggart, Steins and the state case distinguish outcomes and missing records", () => {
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
  assert.ok(filterCourtRecords({q:"Chandler Anderson"}).some(r=> r.name === "Wada v. Sunrun"));
});
