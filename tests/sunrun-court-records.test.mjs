import test from "node:test";
import assert from "node:assert/strict";
import additions from "../lib/sunrun-court-additions.json" with { type: "json" };
import { courtRecords, courtRecordStats, filterCourtRecords } from "../lib/sunrun-court-records.ts";
import { default as worker } from "../dist/server/index.js";

const path = "/cases/sunrun-court-records";
const ctx = { waitUntil() {}, passThroughOnException() {} };
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
function ids(html) {
  return [...html.matchAll(/<article\b[^>]*\bid="([^"]+)"/g)].map(m=>m[1]);
}

test("search matches companion docket numbers and combines facets", () => {
  assert.deepEqual(filterCourtRecords({q:"1:24-cv-11462"}).map(r=>r.id),["case-new-jersey-1-24-cv-11462"]);
  assert.deepEqual(filterCourtRecords({q:"CAM L 3134 24"}).map(r=>r.id),["case-new-jersey-1-24-cv-11462"]);
  assert.deepEqual(filterCourtRecords({state:"Massachusetts",evidence:"Docket only"}).map(r=>r.id),["karam-v-sunrun"]);
  assert.equal(filterCourtRecords({q:"nothing matches this",state:"Connecticut"}).length,0);
});
test("court data only contains stable unique records and public HTTPS evidence", () => {
  assert.equal(new Set(courtRecords.map(r=>r.id)).size,courtRecords.length);
  const seen = new Set();
  for (const r of courtRecords) {
    if (r.evidence === "Regulatory archive summary") {
      assert.equal(r.dockets.length, 0);
      assert.ok(r.eventDate);
    } else {
      assert.ok(r.sources.length);
      assert.ok(r.dockets.length || r.caseReference || r.evidence === "Official agency record" || r.evidence === "Advertising self-regulation");
    }
    if (r.caseReference) {
      assert.equal(r.dockets.length,0);
      assert.equal(r.evidence,"Court filing");
    }
    if (r.eventDate) assert.ok(Number.isFinite(Date.parse(r.eventDate)));
    for (const docket of r.dockets) {
      const key = r.court+":"+docket;
      assert.ok(!seen.has(key),key);
      seen.add(key);
    }
    for (const [,url] of [...r.sources, ...(r.filings ?? [])]) {
      assert.ok(["aicasepredict.com","securities.stanford.edu","illinoisshines.com","storage.courtlistener.com","azag.gov","www.azag.gov","www.govinfo.gov","civilinquiry.jud.ct.gov","portal.ct.gov","ecf.flmd.uscourts.gov","dockets.justia.com","law.justia.com","docs.justia.com","www.pacermonitor.com","www.nycourts.gov","www2.mdd.uscourts.gov","www.nclc.org","www2.ventura.courts.ca.gov","lebelaw.com","www.fresno.courts.ca.gov","www.eldorado.courts.ca.gov","courtrecords.mypinellasclerk.gov","dts.poderjudicial.pr","trellis.law","www.decisiondepot.legal","www.courtlistener.com","gryphon.ai","www.docketbird.com","www.cslb.ca.gov","investors.sunrun.com","www.plainsite.org","www.texasattorneygeneral.gov","treinenlawoffice.com","www.nj.gov","ag.ny.gov","rivcoda.org","www.sdcda.org","bbbprograms.org","www.mass.gov","www.synapse-energy.com","www.fjc.gov","www.permitlinkonline.com"].includes(new URL(url).hostname),url);
      assert.equal(new URL(url).protocol,"https:");
    }
  }
});
test("production route renders cases and sources without client JavaScript", async () => {
  const response = await worker.fetch(new Request("http://localhost"+path),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.match(html,/<h1[^>]*>Sunrun Legal Record<\/h1>/);
  assert.match(html,/<title>Search Sunrun Court Records by Case, State or Issue/);
  assert.match(html,/<div class="info-lede"><p[^>]*>Search Sunrun lawsuits, court filings, and regulatory records across the United States\.[^<]*<\/p><p[^>]*>Read what the parties alleged/);
  assert.match(html,/rel="canonical"[^>]*href="https:\/\/solarcomplaint\.com\/cases\/sunrun-court-records"/i);
  assert.match(html,/property="og:url" content="https:\/\/solarcomplaint\.com\/cases\/sunrun-court-records"/);
  assert.doesNotMatch(html,/<meta[^>]+name="robots"[^>]+content="noindex/);
  assert.deepEqual(ids(html), courtRecords.slice(0,5).map(record=>record.id));
  assert.match(html, /href="\/cases\/sunrun-court-records\?page=2"[^>]*>See all /);
  const nav = html.indexOf('aria-label="Court record pages"');
  assert.ok(nav > html.indexOf('id="'+courtRecords[4].id+'"'));
  assert.match(html.slice(nav), /href="\/companies\/sunrun"[^>]*>Sunrun Research/);
});
test("production search handles no-result and filtered requests", async () => {
  for (const [query,expected] of [["?q=CAM-L-3134-24",["case-new-jersey-1-24-cv-11462"]],["?state=Massachusetts&evidence=Docket+only",["karam-v-sunrun"]],["?q=no-such-docket",[]]]) {
    const response = await worker.fetch(new Request("http://localhost"+path+query),env,ctx);
    assert.equal(response.status,200,query);
    const html = await response.text();
    assert.deepEqual(ids(html),expected,query);
    if (!expected.length) assert.match(html,/No matching records/);
  }
});

test("search finds the signature cases and links the signature excerpt to the opinion page", async () => {
  const relatedCases = ["case-new-jersey-1-24-cv-11462", "case-new-jersey-2-25-cv-03099", "case-new-jersey-1-24-cv-06651", "sf-c28", "sf-c27", "case-new-jersey-1-18-cv-12356"];
  const matches = filterCourtRecords({q:"forged signature"});
  assert.deepEqual(matches.filter(r => r.state === "New Jersey").map(r => r.id), relatedCases);
  assert.ok(matches.some(r => r.id === "connecticut-v-sunrun"));

  const query = new URLSearchParams({q:"strikingly similar allegations of forged customer signatures"});
  const response = await worker.fetch(new Request("http://localhost"+path+"?"+query),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.deepEqual(ids(html), ["case-new-jersey-1-24-cv-11462"]);
  assert.match(html, /<blockquote[^>]*><p>In this District alone, Sunrun has been sued on numerous occasions based upon strikingly similar allegations of forged customer signatures\.<\/p><\/blockquote>/);
  assert.match(html, /href="https:\/\/www\.govinfo\.gov\/content\/pkg\/USCOURTS-njd-1_24-cv-11462\/pdf\/USCOURTS-njd-1_24-cv-11462-0\.pdf#page=4"/);
});
test("discovery links and sitemap point to the canonical index", async () => {
  for (const p of ["/companies/sunrun","/lawsuits-settlements","/sitemap.xml"]) {
    const response = await worker.fetch(new Request("http://localhost"+p),env,ctx);
    assert.equal(response.status,200,p);
    const html = await response.text();
    assert.ok(html.includes(path),p);
    if (p==="/sitemap.xml") {
      const entries = [...html.matchAll(/<loc>https:\/\/solarcomplaint\.com([^<]+)<\/loc>/g)]
        .map(m => m[1]).filter(url => url.startsWith(path));
      assert.deepEqual(entries.sort(), ["", "?page=2", "/arbitration", "/collections", "/disputed-signatures"].map(s => path + s).sort());
    }
  }
});

test("expanded index searches regulatory matters and keeps them separate from dockets", () => {
  assert.ok(courtRecords.length > 50);
  assert.equal(courtRecordStats.courtCaseEntries + courtRecordStats.regulatoryTopics + courtRecordStats.advertisingReviews, courtRecordStats.indexedRecords);
  assert.equal(courtRecordStats.regulatoryTopics, 21);
  assert.equal(filterCourtRecords({state:"Puerto Rico"}).length, 6);
  assert.equal(filterCourtRecords({q:"signature", state:"Illinois"})[0]?.id, "il-signatures");
  assert.equal(filterCourtRecords({q:"318A-SF-2174348"})[0].id,"sunrun-fbi-investigation-2017");
  assert.deepEqual(filterCourtRecords({q:"3:17-cv-03743"}).map(r=>r.id),["sf-n55"]);
  assert.equal(filterCourtRecords({q:"BUR-L-000722-23"})[0].id,"case-new-jersey-bur-l-000722-23");
  assert.equal(filterCourtRecords({q:"2:22-cv-02773"})[0].evidence,"Court order");
  assert.equal(filterCourtRecords({q:"C-24-CV-25-002165"})[0]?.id, "case-maryland-1-25-cv-01381-jkb");
  assert.equal(filterCourtRecords({state:"Illinois", evidence:"Court order"}).length, 0);
});

test("four archive additions surface their documents by docket or alias", () => {
  for (const [q,id,evidence] of [
    ["2484-CV-03201", "case-massachusetts-2484-cv-03201", "Court filing"],
    ["PAS-L-1446-23", "case-new-jersey-a-0471-24", "Court order"],
    ["TTD CV 25 6032106 S", "case-connecticut-ttd-cv25-6032106-s", "Court filing"],
    ["2025CUNP049224", "state-farm-v-sunrun", "Court order"]
  ]) {
    const [record] = filterCourtRecords({q,evidence});
    assert.equal(record?.id,id);
    assert.ok(record.sources.length >= 1);
  }
});

test("Homepage leads with Sunrun court records and complaint filing", async () => {
  const response = await worker.fetch(new Request("http://localhost/"),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.match(html, /<h1 id="home-court-index-title">Sunrun complaints, lawsuits, and court records<\/h1>/);
  assert.ok(html.indexOf('id="home-court-index-title"') < html.indexOf('aria-label="Latest stories"'), "records feature must precede Latest Stories");
  assert.match(html, /href="\/cases\/sunrun-court-records"[^>]*>Search Sunrun court records/);
  assert.match(html, /href="\/research\/sunrun-complaints-what-to-check#how-to-file"[^>]*>How to file a Sunrun complaint/);
  assert.equal([...html.matchAll(/data-engagement-placement="homepage_sunrun"/g)].length, 2);
  assert.match(html, /data-engagement-impression="homepage_sunrun"/);
  const guide = await worker.fetch(new Request("http://localhost/research/sunrun-complaints-what-to-check"),env,ctx);
  assert.equal(guide.status,200);
  assert.match(await guide.text(), /id="how-to-file">How to file a complaint against Sunrun/);
  assert.match(html, /id="start"/);
  assert.equal([...html.matchAll(/<h1\b/g)].length,1);
  const robots = await worker.fetch(new Request("http://localhost/robots.txt"),env,ctx);
  assert.equal(robots.status,200);
  const rules = await robots.text();
  assert.ok(rules.includes("Disallow: /cases/sunrun-court-records?*"));
  assert.ok(rules.includes("Allow: /cases/sunrun-court-records?page=2$"));
  assert.ok(!rules.split("\n").includes("Disallow: /cases/sunrun-court-records"));
});
test("tentative rulings and filed decisions remain separate in search", () => {
  assert.equal(filterCourtRecords({q:"25CECG03536",evidence:"Tentative ruling"})[0]?.id,"case-california-25cecg03536");
  assert.equal(filterCourtRecords({q:"26CECG00082",evidence:"Court order"}).length,0);
  assert.equal(filterCourtRecords({q:"26STCV19004",evidence:"Court order"}).length,0);
  assert.equal(filterCourtRecords({q:"26STCV19004",evidence:"Tentative ruling"})[0]?.id,"case-california-26stcv19004");
  assert.equal(filterCourtRecords({q:"22STCV25672",evidence:"Court order"})[0]?.id,"mondragon-v-sunrun");
  assert.equal(filterCourtRecords({q:"2:24-cv-00034"})[0]?.id,"vivint-v-sunrun");
});


test("Pinellas filings are findable by docket or roofing terms", () => {
  assert.deepEqual(filterCourtRecords({q:"26-005923-CI",state:"Florida"}).map(r=>r.id),["case-florida-26-005923-ci"]);
  assert.deepEqual(filterCourtRecords({q:"24-004406-CI",state:"Florida"}).map(r=>r.id),["case-florida-24-004406-ci"]);
  const matches = filterCourtRecords({q:"solar penetrations",state:"Florida",evidence:"Court filing"});
  assert.ok(matches.some(r=>r.id==="case-florida-26-005923-ci"));
  assert.ok(matches.some(r=>r.id==="case-florida-24-004406-ci"));
});


test("court search shows one wording tip and collapses filters by default", async () => {
  const response = await worker.fetch(new Request("http://localhost"+path),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.match(html, /id="court-search-tip"[^>]*>SCR omits customer names from these listings\. Source links and original documents may identify the parties\. Try similar words separately\. “Forged” and “forgery” can return different results\.<\/p>[\s\S]*?<input[^>]*aria-describedby="court-search-tip"/);
  assert.match(html, /<details[^>]*><summary>Filters<\/summary>/);
  assert.doesNotMatch(html, /id="court-search-help"/);
});

test("page two contains each remaining record once and has its own canonical URL", async () => {
  const response = await worker.fetch(new Request("http://localhost"+path+"?page=2"), env, ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.deepEqual(ids(html),courtRecords.slice(5).map(record=>record.id));
  assert.match(html,/rel="canonical"[^>]*href="https:\/\/solarcomplaint\.com\/cases\/sunrun-court-records\?page=2"/);
  assert.match(html,/href="\/cases\/sunrun-court-records\?page=2#case-new-jersey-1-24-cv-11462"/);
  assert.match(html,/href="https:\/\/www\.govinfo\.gov\/app\/details\/USCOURTS-njd-1_24-cv-11462"/);
});

test("keyword searching still covers the records on page two", async () => {
  const query = "forged signature";
  const response = await worker.fetch(new Request("http://localhost"+path+"?q="+encodeURIComponent(query)), env, ctx);
  const html = await response.text();
  assert.equal(response.status,200);
  assert.deepEqual(ids(html),filterCourtRecords({q:query}).map(record=>record.id));
});


test("court index notes keep definitions out of the default view", async () => {
  for (const suffix of ["", "?page=2"]) {
    const response = await worker.fetch(new Request("http://localhost"+path+suffix), env, ctx);
    assert.equal(response.status,200);
    const html = await response.text();
    assert.match(html,/These are selected records, not a complete list\. Allegations are not court findings\./);
    assert.match(html,/<details(?![^>]*\bopen\b)[^>]*><summary>How to read this index<\/summary>[\s\S]*?<dt>Tentative ruling<\/dt>/);
    assert.match(html,/<nav[^>]*aria-label="Editorial information"[^>]*>[\s\S]*?href="\/disclaimer"[^>]*>Legal disclaimer<\/a>/);
    assert.doesNotMatch(html,/aria-label="Legal information disclaimer"/);
  }
});

test("federal filings distinguish allegations, disputed consent and discovery", () => {
  for (const [q,id] of [["07036","case-california-3-26-cv-07036"],["QuoteWallet","case-california-4-23-cv-05034"],["5:23-cv-05034","case-california-4-23-cv-05034"],["4:23-cv-05034","case-california-4-23-cv-05034"],["07877","case-california-4-24-cv-07877"],["joint letter","case-california-4-24-cv-07877"],["privilege log","case-california-4-24-cv-07877"],["102-3 deposition","case-california-4-23-cv-05034"]]) {
    assert.deepEqual(filterCourtRecords({q}).map(r=>r.id),[id]);
  }
  const [record] = filterCourtRecords({q:"QuoteWallet"});
  assert.match(record.summary,/Counsel withdrew earlier denials/);
  assert.equal(record.eventDate,"2026-12-30");
  assert.match(record.summary,/March 11, 2027/);
  assert.ok(record.sources.some(([,url]) => url.endsWith("418865.108.0.pdf")));
  assert.match(record.sourceExcerpt.url,/102\.2\.pdf#page=4$/);
  const [banks] = filterCourtRecords({q:"07877"});
  assert.equal(banks.eventDate,"2026-12-29");
  assert.match(banks.eventLabel,/ECF 103.*ECF 104/);
  assert.match(banks.summary,/does not reopen fact discovery/);
  assert.ok(banks.sources.some(([,url]) => url.endsWith("439158.103.0.pdf")));
  assert.ok(banks.sources.some(([,url]) => url.endsWith("439158.104.0.pdf#page=6")));
  assert.ok(banks.sources.some(([label, url]) =>
    label.includes("ECF 102 (docket only)") &&
    url === "https://www.courtlistener.com/docket/69364576/102/banks-v-sunrun-inc/"
  ));
  const [teasley] = filterCourtRecords({q:"2:26-at-01340"});
  assert.equal(teasley.filedDate,"2026-08-09");
  assert.equal(teasley.eventDate,"2026-10-27");
  assert.match(teasley.summary,/notice of voluntary dismissal on October 25, 2026.*October 27 minute order/);
  assert.ok(teasley.sources.some(([label, url]) =>
    label.includes("ECF 6 (docket only)") &&
    url === "https://www.courtlistener.com/docket/73743803/6/teasley-v-sunrun-inc/"
  ));
  assert.equal(teasley.addedAt.slice(0,10),"2026-12-26");
});

test("reviewed docket summaries retain one case per dispute and verified sources", async () => {
  const [harle] = filterCourtRecords({q:"MER-L-2347-24"});
  assert.equal(harle?.id,"sf-c02");
  assert.equal(harle.sources[0][1],"https://dockets.justia.com/docket/new-jersey/njdce/3:2025cv00030/560659");
  assert.match(harle.summary,/unopposed motion to compel arbitration/);
  const [watson] = filterCourtRecords({q:"CAM-L-002633-25"});
  assert.equal(watson?.id,"sf-c03");
  assert.match(watson.summary,/pending settlement/);
  const [melanson] = filterCourtRecords({q:"25-CA-001876",evidence:"Court order"});
  assert.equal(melanson?.id,"sf-c16");
  assert.equal(melanson.sources[0][1],"https://ecf.flmd.uscourts.gov/cgi-bin/show_public_doc?2025-00583-37-5-cv=");
  const response = await worker.fetch(new Request("http://localhost"+path+"?q=MER-L-2347-24"),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.deepEqual(ids(html),["sf-c02"]);
  assert.match(html,/560659/);
  assert.doesNotMatch(html,/560873/);
});

test("Lopez docket source resolves to the verified case and preserves dismissal scope", async () => {
  const [lopez] = filterCourtRecords({q:"OCN-L-3071-24"});
  assert.equal(lopez?.id,"sf-c04");
  assert.equal(lopez.sources[0][1],"https://dockets.justia.com/docket/new-jersey/njdce/3:2025cv00012/560636");
  assert.match(lopez.summary,/dismissing Sunrun with prejudice/);
  assert.match(lopez.summary,/denied Sunrun's motion to compel arbitration as moot/);
  const response = await worker.fetch(new Request("http://localhost"+path+"?q=OCN-L-3071-24"),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.deepEqual(ids(html),["sf-c04"]);
  assert.match(html,/560636/);
  assert.doesNotMatch(html,/560863/);
});


test("reconciliation counts distinguish court references and agency records", async () => {
  assert.equal(courtRecordStats.indexedRecords,282);
  assert.equal(courtRecordStats.courtCaseEntries,260);
  assert.equal(courtRecordStats.regulatoryTopics,21);
  assert.equal(courtRecordStats.advertisingReviews,1);
  assert.equal(courtRecordStats.jurisdictions,18);
  const [hernandez] = filterCourtRecords({q:"TCN-964622"});
  assert.equal(hernandez.id,"case-california-tcn-964622");
  assert.deepEqual(hernandez.dockets,[]);
  assert.match(hernandez.caseReference,/official court docket number not verified/);
  const response = await worker.fetch(new Request("http://localhost"+path+"?q=TCN-964622"),env,ctx);
  const html = await response.text();
  assert.deepEqual(ids(html),[hernandez.id]);
  assert.match(html,/Provider case reference:/);
  assert.doesNotMatch(html,/<strong>Docket number/);
  const referrals=filterCourtRecords({q:"N2026 142",evidence:"Official agency record"});
  assert.ok(referrals.some(r=>r.id==="ca-cslb-n2026-142"));
  const citations=courtRecords.find(r=>r.id==="ca-cslb-historical-citations");
  assert.equal(citations.dockets.length,0);
  assert.equal(citations.attachments.length,15);
  assert.equal(citations.sources.filter(([,url])=>url.includes("CitationViolationDisclosure")).length,18);
  assert.ok(filterCourtRecords({q:"2-2017-2803"}).some(r=>r.id===citations.id));
});


test("Murphy transfer aliases identify the same case without claiming original-order review", () => {
  for (const q of ["1:25-cv-11708","4:25-cv-11708"]) {
    const [record]=filterCourtRecords({q});
    assert.equal(record.id,"sf-n53");
    assert.equal(record.evidence,"Docket reference");
    assert.equal(record.eventDate,"2026-12-02");
    assert.match(record.summary,/staying the case/);
  }
});

test("court search groups coordinated proceedings and keeps disputed signatures in context", async () => {
  for (const [id, numbers] of [
    ["case-puerto-rico-ta2025ra00150", ["TA2025RA00150","TA2025RA00156"]],
    ["sunrun-securities-fink-hall-sanogo", ["3:17-cv-02537","3:17-cv-02571","3:17-cv-02865"]],
    ["pytel-v-sunrun-related-actions", ["3:16-cv-02566","3:16-cv-02568","3:16-cv-02569","3:16-cv-02570","3:16-cv-02572","3:16-cv-02573"]],
    ["case-california-4-19-cv-04548", ["4:19-cv-04548","1:19-cv-03127"]],
    ["sf-n39", ["3:16-cv-02480","17-15449"]],
  ]) {
    for (const q of numbers) assert.deepEqual(filterCourtRecords({q}).map(r=>r.id),[id],q);
  }
  const [caraballo] = filterCourtRecords({state:"Puerto Rico",q:"forged signature"});
  assert.equal(caraballo.id,"case-puerto-rico-ta2025ra00052");
  assert.match(caraballo.summary,/rejected the signature challenge/);
  assert.match(filterCourtRecords({q:"TA2025RA00256"})[0].summary,/initials/);
  assert.match(filterCourtRecords({q:"3:24-cv-06441",evidence:"Court order"})[0].summary,/without deciding responsibility/);
  for (const q of ["TA2025RA00156","TA2025RA00052","TA2025RA00256","TA2025RA00419","TA2026RA00052"]) {
    const response = await worker.fetch(new Request("http://localhost"+path+"?q="+q),env,ctx);
    const html = await response.text();
    assert.equal(response.status,200);
    assert.equal(ids(html).length,1);
    assert.ok(html.includes("https://dts.poderjudicial.pr/ta/"));
    assert.ok(html.includes("https://storage.courtlistener.com/pdf/"));
  }
});

test("court activity sorts dated records first and leaves the default order intact", () => {
  const original = courtRecords.map(r => r.id);
  const dates = courtRecords.map(r => r.eventDate).filter(Boolean).sort();
  const undated = Array(courtRecords.length - dates.length).fill(null);
  assert.deepEqual(filterCourtRecords({sort:"oldest"}).map(r => r.eventDate), dates.concat(undated));
  assert.deepEqual(filterCourtRecords({}).map(r => r.eventDate), dates.reverse().concat(undated));
  const names = filterCourtRecords({sort:"az"}).map(r => r.name);
  assert.deepEqual(names, courtRecords.map(r => r.name).sort(new Intl.Collator("en", {sensitivity:"base", numeric:true}).compare));
  assert.deepEqual(filterCourtRecords({sort:"unknown"}).map(r => r.id), original);
  assert.deepEqual(courtRecords.map(r => r.id), original);
});

test("each record belongs to one publication batch and updates keep the original date", () => {
  assert.deepEqual(Object.values(additions).flat().sort(), courtRecords.map(r => r.id).sort());
  for (const timestamp of Object.keys(additions)) {
    assert.equal(new Date(timestamp).toISOString(), timestamp.replace("Z", ".000Z"));
  }
  const recent = filterCourtRecords({sort:"added"});
  assert.deepEqual(recent.map(r => r.addedAt), courtRecords.map(r => r.addedAt).sort().reverse());
  assert.equal(recent.find(r => r.id === "case-california-4-24-cv-07877").addedAt.slice(0,10), "2026-12-12");
  for (const [timestamp, batch] of Object.entries(additions)) {
    assert.deepEqual(recent.filter(r => r.addedAt === timestamp), courtRecords.filter(r => batch.includes(r.id)));
  }
});

test("both pages keep the selected order and link to each record's default location", async () => {
  for (const sort of ["oldest","added","az"]) {
    const expected = filterCourtRecords({sort}).map(r => r.id);
    const render = async query => (await worker.fetch(new Request("http://localhost"+path+query),env,ctx)).text();
    const first = await render("?sort="+sort);
    const second = await render("?page=2&sort="+sort);
    assert.deepEqual(ids(first), expected.slice(0,5));
    assert.deepEqual(ids(second), expected.slice(5));
    assert.ok(first.includes('href="'+path+'?page=2&amp;sort='+sort+'"'));
    assert.ok(second.includes('href="'+path+'?sort='+sort+'"'));
    for (const [index, record] of courtRecords.entries()) {
      const page = expected.indexOf(record.id) < 5 ? first : second;
      const canonical = path + (index < 5 ? "" : "?page=2") + "#" + record.id;
      assert.ok(page.includes('href="'+canonical+'"'), canonical);
    }
    assert.equal(first.includes("Added to index:"), sort === "added");
  }
});

test("a filtered search keeps its sort, including when the filters are cleared", async () => {
  const params = {q:"signature",state:"New Jersey",sort:"az"};
  const response = await worker.fetch(new Request("http://localhost"+path+"?"+new URLSearchParams(params)),env,ctx);
  const html = await response.text();
  assert.deepEqual(ids(html), filterCourtRecords(params).map(r => r.id));
  assert.ok(ids(html).length > 1);
  assert.match(html, /<option[^>]*value="az"[^>]*selected/);
  assert.match(html, /href="\/cases\/sunrun-court-records\?sort=az"[^>]*>Clear search and filters/);
});

test("federal dates and agency notices stay distinct from publication dates", async () => {
  const reviewed = courtRecords.filter(r => r.filedDate);
  assert.ok(reviewed.length >= 26);
  for (const r of courtRecords) {
    assert.ok(r.eventDate, r.id);
    assert.equal(new Date(r.eventDate).toISOString().slice(0,10), r.eventDate);
    if (r.filedDate) {
      assert.equal(new Date(r.filedDate).toISOString().slice(0,10), r.filedDate);
      assert.ok(r.filedDate <= r.eventDate, r.id);
      assert.ok(r.court.startsWith("U.S. District Court, "), r.id);
    }
  }
  const [karam] = filterCourtRecords({q:"1:24-cv-11112"});
  assert.equal(karam.filedDate, "2024-04-25");
  assert.equal(karam.eventDate, "2024-12-10");
  assert.equal(karam.addedAt.slice(0,10), "2026-12-02");
  const render = async q => (await worker.fetch(new Request("http://localhost"+path+"?sort=added&q="+q),env,ctx)).text();
  const html = (await render("1:24-cv-11112")).replaceAll("<!-- -->", "");
  assert.match(html, /Federal case filed:[^<]*<\/strong> <time dateTime="2024-04-25"/i);
  assert.match(html, /Docket entry:[^<]*<\/strong> <time dateTime="2024-12-10"/i);
  assert.match(html, /Added to index:/);
  const notices = filterCourtRecords({evidence:"Regulatory archive summary"});
  assert.equal(notices.length,11);
  assert.ok(notices.every(r => r.eventLabel && !r.filedDate && !r.dockets.length));
  assert.equal(notices[0].id, "il-warning");
  assert.equal(notices[0].eventDate, "2024-09-26");
  assert.match(notices[0].sources[0][1], /illinoisshines[.]com.*#page=71/);
  const late = await render("2024-05-16");
  assert.ok(ids(late).includes("il-late-disclosures"));
  for (const date of ["2024-02-22","2024-05-16","2024-06-07"]) assert.ok(late.includes(date));
});

test("the old Sklar division and bookmark point to the grouped court record", async () => {
  for (const q of ["4:17-cv-03743","3:17-cv-03743","3:19-cv-02109"]) {
    assert.deepEqual(filterCourtRecords({q}).map(r => r.id), ["sf-n55"]);
  }
  const response = await worker.fetch(new Request("http://localhost"+path+"?page=2"),env,ctx);
  const html = await response.text();
  assert.equal(html.split('id="sf-n26"').length, 2);
  assert.ok(!ids(html).includes("sf-n26"));
  assert.doesNotMatch(html, /Record cited:<\/strong> Undated/);
});

test("orders and notices preserve the scope of the documented outcomes", () => {
  const byId = id => courtRecords.find(r => r.id === id);
  assert.match(byId("sf-n22").summary, /4,000 judgment for the plaintiff individually/);
  assert.equal(byId("sf-n22").eventDate, "2025-11-18");
  assert.match(byId("sf-n08").summary, /individual claims with prejudice.*class claims without prejudice/);
  assert.match(byId("sf-c34").summary, /administratively/);
  assert.match(byId("sf-c33").summary, /dismissed/);
  assert.match(byId("sf-n82").summary, /without prejudice/);
  assert.match(byId("sf-c43").summary, /with prejudice/);
  assert.equal(byId("sf-c31").eventDate, "2023-03-31");
  assert.equal(byId("sf-c41").eventDate, "2026-12-10");
  assert.equal(byId("sf-c41").eventLabel, "Docket entry 14");
});

test("federal updates distinguish signatures, authorization, employment and historical cases", () => {
  const byId = id => courtRecords.find(r => r.id === id);
  assert.equal(courtRecordStats.historicalVivint, 14);
  assert.deepEqual(filterCourtRecords({q:"historical Vivint Solar"}).map(r => r.id),
    courtRecords.filter(r => r.historicalVivint).map(r => r.id));
  assert.equal(filterCourtRecords({q:"Sunrun"}).some(r => r.historicalVivint), false);
  assert.equal(byId("case-new-jersey-1-24-cv-11462").eventDate, "2026-05-26");
  assert.match(byId("case-new-jersey-1-24-cv-11462").eventLabel, /ECF 29/);
  assert.match(byId("sf-n46").sourceExcerpt.url, /398227\.1\.0_1\.pdf#page=3$/);
  assert.equal(filterCourtRecords({state:"Florida",q:"8:22-cv-00266 forged signature"})[0].id, "sf-n46");
  assert.equal(filterCourtRecords({q:"C-16-CV-24-002166"})[0].id, "case-maryland-1-24-cv-01668");
  assert.equal(filterCourtRecords({q:"3:21-cv-02387"})[0].id, filterCourtRecords({q:"5:21-cv-02387"})[0].id);
  assert.equal(filterCourtRecords({q:"4:21-cv-02387"}).length, 0);
  assert.equal(filterCourtRecords({q:"2:20-cv-00919"})[0].id, filterCourtRecords({q:"1:19-cv-05777"})[0].id);
  assert.match(byId("case-new-mexico-1-21-cv-00138").summary, /electronically signed/);
  assert.match(byId("case-new-jersey-1-18-cv-12356").evidenceNotes[0], /could have/);
  for (const record of courtRecords.filter(r => r.filings)) {
    const urls = [...record.sources, ...record.filings].map(([,url]) => url);
    assert.equal(new Set(urls).size, urls.length, record.id);
    for (const [,url] of record.filings) assert.match(url,/\.pdf(?:#page=[1-9]\d*)?$/);
  }
});

test("search exposes exhibit links and keeps docket-only materials clearly labeled", async () => {
  const render = async q => (await worker.fetch(new Request("http://localhost"+path+"?q="+encodeURIComponent(q)),env,ctx)).text();
  const html = await render("checkbox training");
  assert.deepEqual(ids(html), ["sf-c27"]);
  assert.match(html, /<details[^>]*open[^>]*><summary>Filings and exhibits/);
  for (const page of [36,74,90,111,128,166,185,247]) assert.ok(html.includes(".pdf#page="+page+'"'));
  const listed = await render("5-11 certifications");
  assert.deepEqual(ids(listed), ["case-new-jersey-1-24-cv-11462"]);
  assert.match(listed, /Separate copies were unavailable/);
  assert.match(listed, /560500\.28\.0\.pdf#page=2/);
  assert.doesNotMatch(listed, /560500\.5\.11\.pdf/);
  assert.match(await render("3:24-cv-00386 BrightSave"), /2021 Sunrun Solar Installation Agreement/);
  const brown = await render("8:18-cv-02838");
  assert.match(brown, /Historical Vivint Solar case/);
  assert.match(brown, /357362\.21\.3\.pdf/);
});

test("state investigations, court proceedings and advertising reviews keep distinct counts", () => {
  for (const [q, state, id, date, evidence, docketCount] of [
    ["Texas attorney general", "Texas", "texas-ag-sunrun-investigation", "2026-04-03", "Official agency record", 0],
    ["25VECV02844", "California", "case-california-25vecv02844", "2026-09-16", "Tentative ruling", 1],
    ["D-202-CV-2018-01936", "New Mexico", "new-mexico-v-vivint-solar", "2020-10-01", "Court order", 1],
    ["consent order", "New Jersey", "new-jersey-vivint-solar-consent-order", "2019-08-19", "Official agency record", 0],
    ["19-161", "New York", "new-york-vivint-solar-assurance", "2020-01-06", "Official agency record", 0],
    ["CVRI2506720", "California", "california-vivint-solar-settlement", "2026-02-19", "Official agency record", 1],
    ["NAD", "Nationwide", "sunrun-nad-savings-claims", "2020-01-29", "Advertising self-regulation", 0],
  ]) {
    const results = filterCourtRecords({q, state, evidence});
    assert.deepEqual(results.map(r => r.id), [id]);
    assert.equal(results[0].eventDate, date);
    assert.equal(results[0].dockets.length, docketCount);
    assert.equal(results[0].addedAt.slice(0,10), "2026-12-27");
  }
  assert.equal(filterCourtRecords({q:"historical Vivint Solar"}).length, 16);
  assert.equal(filterCourtRecords({q:"25VECV02844", evidence:"Court order"}).length, 0);
  assert.equal(filterCourtRecords({q:"G3 Solar"}).length, 0);
  assert.deepEqual(filterCourtRecords({q:"nad"}).map(r => r.id), ["sunrun-nad-savings-claims"]);
});

test("the advertising filter exposes the NAD source without a court docket", async () => {
  const query = new URLSearchParams({evidence:"Advertising self-regulation"});
  const response = await worker.fetch(new Request("http://localhost"+path+"?"+query),env,ctx);
  assert.equal(response.status,200);
  const html = await response.text();
  assert.deepEqual(ids(html), ["sunrun-nad-savings-claims"]);
  assert.match(html, /href="https:\/\/bbbprograms\.org\/media\/newsroom\/decisions\//);
  assert.doesNotMatch(html, /<strong>Docket number/);
  assert.match(html, /<dt>Advertising self-regulation<\/dt>/);
});

const visibleMarkup = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,"").replaceAll("<!-- -->","");

test("Connecticut findings render with the 32 cases, court links and paired filings", async () => {
  const read = async suffix => (await worker.fetch(new Request("http://localhost"+path+suffix),env,ctx)).text();
  const html = visibleMarkup(await read("?state=Connecticut&topic=Collections+by+Sunrun"));
  assert.equal(ids(html).length,32);
  assert.match(html, /<details[^>]*id="ct-collections"[^>]*open/);
  for (const text of ["$902,195.42","$490,489.11","$477,069.08","$315,016.87","$122,469.94","66%","Attorney listed (2)","Non-appearing (21)","Self-represented (9)","7, 11, and 21 days"]) assert.ok(html.includes(text),text);
  for (const page of ["33223740#page=4","30118272#page=4","33315592#page=3"]) assert.ok(html.includes("DocumentNo="+page));
  assert.equal((html.match(/Defendant on the /g)??[]).length,32);
  assert.equal((html.match(/Matching foreclosure filing/g)??[]).length,3);
  const linked = visibleMarkup(await read("?q=FBT-CV25-6147124-S"));
  assert.match(linked,/Matching collection judgment/);
  assert.ok(linked.includes("?q=FBT-CV24-6138085-S"));
  assert.ok(!linked.includes('id="ct-collections"'));
});

test("California disclosure records include a license search fallback", async () => {
  const response = await worker.fetch(new Request("http://localhost"+path+"?q=750184"),env,ctx);
  const html = visibleMarkup(await response.text());
  assert.equal((html.match(/>California license search<\/a>/g) ?? []).length,3);
  assert.match(html, /enter 750184 or 969975/);
});

test("Massachusetts federal review distinguishes related suits and transfer numbers", () => {
  const lookup = q => filterCourtRecords({q, state:"Massachusetts"});
  const [insurer] = lookup("1782CV01178");
  const [residents] = lookup("1:16-cv-10517");
  assert.equal(lookup("1:17-cv-12343")[0].id, insurer.id);
  assert.notEqual(residents.id, insurer.id);
  assert.equal(lookup("propane").length, 2);
  assert.match(insurer.summary, /did not decide/);
  assert.match(residents.summary, /motion to compel moot/);
  assert.equal(lookup("1:21-cv-11324")[0].id, lookup("3:21-cv-11324")[0].id);
  assert.equal(lookup("2685CV00925")[0].eventDate, "2026-11-19");
  assert.equal(lookup("1:19-cv-12327").length, 0);
  assert.equal(lookup("Sunrun").some(row=>row.vivintOnly), false);
  assert.equal(lookup("Vivint Solar").filter(row=>row.vivintOnly).length, 3);
});
