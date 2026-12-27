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
    "new-jersey": ["diaz-v-sunrun", "valerio-v-sunrun", "pereira-v-sunrun", "sf-c27", "sf-c28", "morales-v-sunrun-nj"],
    vivint: ["arizona-v-sunrun", "vivint-v-sunrun", "mayhew-v-vivint-sunrun", "griffin-v-vivint-sunrun-nmd", "sf-c27", "sf-c31", ...courtRecords.filter(r => r.historicalVivint).map(r => r.id)],
    2026: ["gol-v-sunrun", "banks-v-sunrun", "strickland-v-sunrun", "mishler-v-sunrun", "dow-v-sunrun"],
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
