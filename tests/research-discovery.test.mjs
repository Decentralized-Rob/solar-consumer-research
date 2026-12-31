import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";

const guide = "/research/sunrun-complaints-what-to-check";
const report = "/research/everbright-sher-solar-lawsuit-arbitration";

async function render(path) {
  const response = await worker.fetch(new Request("https://solarcomplaint.com" + path), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("Consumer Help links to national filing routes alongside the Massachusetts guide", async () => {
  const guides = await render("/guides");
  assert.ok(guides.includes('href="' + guide + '"'));
  assert.ok(guides.includes('href="/guides/massachusetts-sunrun-complaint"'));
  const article = await render(guide);
  assert.ok(article.includes('href="#how-to-file"'));
  const filing = article.split('id="how-to-file"')[1].split("</section>")[0];
  for (const href of ["https://www.sunrun.com/contact-us", "https://www.bbb.org/file-a-complaint", "https://www.usa.gov/state-consumer"]) {
    assert.ok(filing.includes('href="' + href + '"'), href);
  }
});

test("the appeal link leads to the docket history before the case background", async () => {
  assert.ok((await render("/updates")).includes('href="' + report + '#docket-status"'));
  const html = await render(report);
  const status = html.indexOf('id="docket-status"');
  assert.ok(status > 0 && status < html.indexOf("How Sher’s daughter found the agreement"));
  assert.match(html.slice(status).split("</section>")[0], /docket entries 35 and 36/);
});

test("site search puts matching reports and case guides first", async () => {
  for (const [query, href] of [
    ["how to file a complaint against sunrun", guide],
    ["sunrun customer service complaints", guide],
    ["everbright solar lawsuit update", report],
    ["gill everbright", report],
    ["sher v everbright", report],
    ["everbright solar lawsuit california", report],
    ["sunrun lawsuit 2026", "/cases/sunrun/2026"],
    ["vivint sunrun lawsuit", "/cases/sunrun/vivint"],
    ["sunrun new jersey signature disputes", "/cases/sunrun/new-jersey"],
  ]) {
    const html = await render("/search?q=" + encodeURIComponent(query));
    const first = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0] ?? "";
    assert.ok(first.includes('href="' + href + '"'), query);
  }
});

test("sitemap dates reflect the latest reporting and dated page edits", async () => {
  const xml = await render("/sitemap.xml");
  const home = await render("/");
  const newest = home.match(/<time dateTime="(\d{4}-\d{2}-\d{2})"/i)?.[1];
  assert.ok(newest);
  for (const path of ["", "/updates", "/guides", guide, report]) {
    const entries = xml.split("</url>").filter(entry => entry.includes("<loc>https://solarcomplaint.com" + path + "</loc>"));
    assert.equal(entries.length, 1, path);
    const date = entries[0].match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1];
    assert.ok(date >= (path ? "2026-12-22" : newest), path);
    if (path === "/updates") assert.ok(date >= newest);
  }
});
