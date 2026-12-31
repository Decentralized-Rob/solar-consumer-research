import test from "node:test";
import assert from "node:assert/strict";
import { courtRecords } from "../lib/sunrun-court-records.ts";
import worker from "../dist/server/index.js";

async function render(path, status = 200) {
  const response = await worker.fetch(new Request("https://solarcomplaint.com" + path), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, status, path);
  return response.text();
}

test("Sunrun guides expose source links without submitting a search", async () => {
  const index = await render("/cases/sunrun-court-records");
  const archive = await render("/cases/sunrun-court-records?page=2");
  const hub = await render("/companies/sunrun");
  const sitemap = await render("/sitemap.xml");
  const titles = new Set();
  for (const html of [index, archive]) titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
  for (const [slug, ids] of Object.entries({
    "new-jersey": ["case-new-jersey-1-24-cv-11462", "case-new-jersey-2-25-cv-03099", "case-new-jersey-1-24-cv-06651", "sf-c27", "sf-c28", "case-new-jersey-bur-l-000722-23"],
    vivint: ["arizona-v-sunrun", "vivint-v-sunrun", "case-maryland-1-24-cv-01668", "case-new-mexico-1-21-cv-00138", "sf-c27", "sf-c31", ...courtRecords.filter(r => r.historicalVivint || r.vivintOnly).map(r => r.id)],
    2026: ["case-california-3-26-cv-07036", "case-california-4-24-cv-07877", "case-california-4-23-cv-05034", "case-connecticut-hhb-cv25-6096501-s", "case-florida-8-25-cv-02459"],
  })) {
    const path = "/cases/sunrun/" + slug;
    for (const page of [index, archive, hub]) assert.ok(page.includes('href="' + path + '"'), path);
    const url = "https://solarcomplaint.com" + path;
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length, 2);
    const html = await render(path);
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
    assert.doesNotMatch(html, /name="robots"[^>]*noindex/);
    assert.ok(html.includes('href="/cases/sunrun-court-records"'));
    for (const id of ids) {
      const record = courtRecords.find(r => r.id === id);
      assert.ok(html.includes('id="' + id + '"'), id);
      if (record.dockets.length) assert.ok(html.includes(record.dockets[0]), id);
      else assert.ok(html.includes(record.court), id);
      assert.ok(record.sources.length > 0);
      for (const [, source] of record.sources) {
        assert.ok(html.includes('href="' + source.replaceAll("&", "&amp;") + '"'), source);
      }
    }
  }
  assert.equal(titles.size, 5);
  await render("/cases/sunrun/unknown-case", 404);
});
