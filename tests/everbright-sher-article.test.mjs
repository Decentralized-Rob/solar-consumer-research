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
  assert.match(html, /<title>EverBright Solar Lawsuit Update: California Ruling and Appeal<\/title>/i);
  assert.match(html, /rel="canonical"[^>]*href="https:\/\/solarcomplaint\.com\/research\/everbright-sher-solar-lawsuit-arbitration"/i);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /September 10, 2026/);
  assert.match(html, /had not signed or entered the disputed power purchase agreement/i);
  assert.match(html, /These orders addressed arbitration; the remaining claims were not decided/i);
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
  assert.ok(index.includes(`href="${url}"`));
  const sitemap = await render("/sitemap.xml");
  assert.ok(sitemap.includes(`https://solarcomplaint.com${url}`));
});

test("EverBright report is discoverable from relevant hubs, search and contextual links", async () => {
  const href = "/research/everbright-sher-solar-lawsuit-arbitration";
  for (const source of ["/lawsuits-settlements", "/states/california", "/stories", "/search?q=EverBright", "/research/sunrun-new-jersey-complaints-lawsuits", "/guides/solar-complaint-record-checklist"]) {
    assert.ok((await render(source)).includes(`href="${href}"`), `Missing inbound link: ${source}`);
  }
});

test("EverBright report has working internal destinations and both signed-order citations", async () => {
  const html = await render("/research/everbright-sher-solar-lawsuit-arbitration");
  for (const link of new Set([...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)].map(match => match[1]))) {
    await render(link);
  }
  assert.ok(html.includes("492533/34/"));
  assert.ok(html.includes("docket entries 35 and 36"));
  assert.ok(html.includes("https://ecf.caed.uscourts.gov/cgi-bin/DktRpt.pl?492533="));
});
