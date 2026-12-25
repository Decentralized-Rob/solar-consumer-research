import assert from "node:assert/strict";
import test from "node:test";

async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200, path);
  return response.text();
}

test("EverBright case gets a crawlable, source-backed search landing page", async () => {
  const href = "/research/everbright-sher-solar-lawsuit-arbitration";
  const html = await render(href);
  assert.match(html, /<title>EverBright Solar Lawsuit Update: Gill and Sher Rulings<\/title>/i);
  assert.match(html, /rel="canonical"[^>]*href="https:\/\/solarcomplaint\.com\/research\/everbright-sher-solar-lawsuit-arbitration"/i);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /"dateModified":"2026-12-25"/);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const pdf = "https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_26-cv-04545/pdf/USCOURTS-cand-3_26-cv-04545-3.pdf";
  assert.ok(main.includes(`href="${pdf}"`));
  for (const page of [5, 6, 14]) assert.ok(main.includes(`href="${pdf}#page=${page}"`));
  assert.match(main, /5:10:47 p.m. and a signing time of 5:11:47 p.m./);
  assert.match(main, /eight electronic signatures and 36 initials/);
  assert.match(main, /through November 24. It does not report an outcome of the appeal/);
  assert.match(main, /Nevertheless, the fact pattern is concerningly familiar\./);
  assert.match(main, /3:26-cv-04545-CRB/);
  assert.match(main, /December 21, 2026 arbitration order, document 94/);
  assert.match(main, /failed to prove a valid agreement/);
  const comparison = main.match(/<table[^>]*aria-labelledby="compare-cases"[^>]*>([\s\S]*?)<\/table>/)?.[1] ?? "";
  assert.match(comparison, /Gill v\. EverBright[\s\S]*Sher v\. EverBright/);
  assert.equal((comparison.match(/scope="col"/g) ?? []).length, 2);
  assert.ok(main.indexOf('id="gill"') > 0 && main.indexOf('id="gill"') < main.indexOf('id="docket-status"'));
  assert.match(html, /September 10, 2026/);
  assert.match(html, /had not signed or entered the disputed power purchase agreement/i);
  assert.match(html, /Both judges denied motions to compel arbitration. Neither ruling decided the remaining consumer claims/i);
  assert.match(html, /November 6, 2026/);
  assert.match(html, /denied reconsideration/i);
  assert.match(html, /What did EverBright appeal\?/);
  assert.match(html, /November 24/);
  assert.match(html, /notice of appeal on November 12, 2026/);
  assert.match(html, /processed to the Ninth Circuit on November 13/);
  assert.match(html, /stay motion without prejudice/);
  assert.match(html, /meet and confer before filing motions/);
  assert.doesNotMatch(html, /That decision kept the case in court|As of this October 16/);
  assert.match(html, /"datePublished":"2026-12-02"/);
  assert.match(html, /property="og:type" content="article"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /25-year power purchase agreement/i);
  assert.match(html, /\$784\.98/);
  assert.match(html, /complaint alleged that monthly charges under its escalating payment terms would eventually reach/i);
  assert.match(html, /declining to provide that recording/i);
  assert.match(html, /payments alone did not establish her consent/i);
  assert.match(html, /law\.justia\.com\/cases\/federal\/district-courts\/california\/caedce\/1:2026cv04646\/492533\/20\//);
  assert.match(html, /href="\/states\/california"/);
  assert.match(html, /href="\/guides\/solar-complaint-record-checklist"/);
  assert.doesNotMatch(html, /noindex/i);
});

test("research index and sitemap discover the EverBright article", async () => {
  const url = "/research/everbright-sher-solar-lawsuit-arbitration";
  const index = await render("/research");
  assert.match(index, /EverBright Solar Lawsuit/);
  const main = index.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.equal(main.split(`href="${url}"`).length - 1, 1, "one prominent research listing");
  assert.match(main, /id="everbright-case-title"/);
  const sitemap = await render("/sitemap.xml");
  const entries = sitemap.split("</url>").filter(entry => entry.includes(`<loc>https://solarcomplaint.com${url}</loc>`));
  assert.equal(entries.length, 1);
  assert.match(entries[0], /<lastmod>2026-12-25/);
});

test("EverBright report is discoverable from relevant hubs, search and contextual links", async () => {
  const href = "/research/everbright-sher-solar-lawsuit-arbitration";
  for (const source of ["/lawsuits-settlements", "/states/california", "/stories", "/search?q=EverBright", "/research/sunrun-new-jersey-complaints-lawsuits", "/guides/solar-complaint-record-checklist"]) {
    assert.ok((await render(source)).includes(`href="${href}"`), `Missing inbound link: ${source}`);
  }
});

test("EverBright report has working internal destinations and citations for both cases", async () => {
  const html = await render("/research/everbright-sher-solar-lawsuit-arbitration");
  for (const link of new Set([...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)].map(match => match[1]))) {
    await render(link);
  }
  assert.ok(html.includes("492533/34/"));
  assert.ok(html.includes("docket entries 35 and 36"));
  assert.ok(html.includes("https://ecf.caed.uscourts.gov/cgi-bin/DktRpt.pl?492533="));
});

test("EverBright metadata matches the visible report and its court links", async () => {
  const path = "/research/everbright-sher-solar-lawsuit-arbitration";
  const html = await render(path);
  const url = "https://solarcomplaint.com" + path;
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1])["@graph"] ?? []);
  const reports = graphs.filter(item => item["@type"] === "Article");
  assert.equal(reports.length, 1);
  const [report] = reports;
  assert.equal(report.mainEntityOfPage["@id"], url);
  assert.equal(report.datePublished, "2026-12-02");
  assert.equal(report.dateModified, "2026-12-25");
  assert.equal(report.headline, main.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]);
  assert.equal(new Set(report.citation.map(item => item.url)).size, 4);
  for (const item of report.citation) assert.ok(main.includes(`href="${item.url}"`), item.name);
  assert.equal((html.match(/<link[^>]*rel="canonical"/g) ?? []).length, 1);
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => match[0]);
  for (const [key, value] of [["og:url", url], ["og:title", report.headline], ["twitter:title", report.headline], ["og:image", report.image[0]]]) {
    assert.ok(tags.some(tag => tag.includes(`="${key}"`) && tag.includes(`content="${value}"`)), key);
  }
  const descriptions = tags.filter(tag => tag.includes('name="description"'));
  assert.equal(descriptions.length, 1);
  assert.match(descriptions[0], /Gill and Sher/);
});
