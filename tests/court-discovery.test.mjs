import test from "node:test";
import assert from "node:assert/strict";
import worker from "../dist/server/index.js";
import { courtRecords } from "../lib/sunrun-court-records.ts";

const base = "https://solarcomplaint.com";
const index = "/cases/sunrun-court-records";
const topics = {
  arbitration: r => r.findings.includes("Sunrun arbitration request in individual suit"),
  collections: r => r.group === "Contract suits filed by Sunrun",
  "disputed-signatures": r => r.findings.includes("Signature or consent"),
};

async function render(path, status = 200) {
  const response = await worker.fetch(new Request(base + path), {
    ASSETS: { fetch: async () => new Response(null, { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, status, path);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!-- -->/g, "");
}

function indexable(html, path, sitemap) {
  assert.ok(html.includes('rel="canonical" href="' + base + path + '"'), path);
  assert.ok(!/<meta[^>]*noindex/i.test(html), path);
  assert.equal(sitemap.split("<loc>" + base + path + "</loc>").length, 2, path);
}

function checkLinks(html, expected, pages) {
  const refs = [...html.matchAll(/<a [^>]*href="(\/cases\/sunrun-court-records(?:\?page=2)?)#([^"]+)"[^>]*>(.*?)<\/a>/g)]
    .filter(([, , id]) => id !== "methodology");
  assert.equal(refs.length, expected.length);
  assert.equal(new Set(refs.map(m => m[2])).size, expected.length);
  for (const [, page, id, label] of refs) {
    const record = expected.find(r => r.id === id);
    assert.ok(record && pages[page].includes('id="' + id + '"'), "Missing archive target");
    const ref = record.dockets[0]?.split(/[ ;]/)[0] ?? record.caseReference?.match(/TCN-\d+/)?.[0] ?? record.evidence;
    assert.ok(/^(?=.*\d)[A-Za-z0-9:-]+$|^(Official agency record|Regulatory archive summary)$/.test(ref));
    assert.ok(label === record.state + " · " + ref, "Only a jurisdiction and neutral reference may appear");
  }
}

test("directory and court topics link directly to the correct archive page without captions", async () => {
  const sitemap = await render("/sitemap.xml");
  const pages = { [index]: await render(index), [index + "?page=2"]: await render(index + "?page=2") };
  for (const [path, html] of Object.entries(pages)) indexable(html, path, sitemap);
  const directory = pages[index].split('id="docket-directory"')[1].split("</details>")[0];
  checkLinks(directory, courtRecords.filter(r => [
    "Residential suits against Sunrun", "Contract suits filed by Sunrun",
    "Individual suits with uncertain residential link", "Vivint-only customer cases",
  ].includes(r.group)), pages);
  const hubs = [...Object.values(pages), await render("/companies/sunrun"), await render("/lawsuits-settlements")];
  for (const [slug, matches] of Object.entries(topics)) {
    const path = index + "/" + slug;
    const html = await render(path);
    indexable(html, path, sitemap);
    for (const hub of hubs) assert.ok(hub.includes('href="' + path + '"'), path);
    checkLinks(html, courtRecords.filter(matches), pages);
  }
  await render(index + "/unknown-topic", 404);
});

test("ten discovery targets have a stable inbound link, one sitemap entry and a self canonical", async () => {
  const sitemap = await render("/sitemap.xml");
  const routes = {
    "/resources": [
      "/states/arizona", "/states/minnesota", "/states/new-york",
      "/guides/selling-house-leased-solar-panels",
      "/research/sunrun-stock-decline-consumer-protection-2026",
      "/research/sunrun-sales-controls-investor-reporting",
    ],
    "/guides/massachusetts-solar-complaint": [
      "/research/massachusetts-solar-bill-hearing", "/research/massachusetts-solar-contract-protections",
      "/research/massachusetts-solar-bill-section-113", "/research/solar-sales-financing-after-complaint",
    ],
  };
  for (const [hub, paths] of Object.entries(routes)) {
    const html = await render(hub);
    for (const path of paths) {
      assert.ok(html.includes('href="' + path + '"'), path);
      indexable(await render(path), path, sitemap);
    }
  }
});
