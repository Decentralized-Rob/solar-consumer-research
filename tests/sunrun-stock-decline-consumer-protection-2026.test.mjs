import assert from "node:assert/strict";
import test from "node:test";

const articlePath = "/research/sunrun-stock-decline-consumer-protection-2026";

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

test("Sunrun stock analysis renders the chart, enforcement timeline, attributed analysis and source links", async () => {
  const html = await render(articlePath);
  assert.match(html, /<title>Sunrun \(RUN\) Stock Collapse in 2026/);
  assert.match(html, /55\.8%/);
  assert.match(html, /21\.2%/);
  assert.match(html, /38\.9 billion/);
  assert.match(html, /<svg[^>]*viewBox="0 0 360 238"[^>]*>/);
  assert.match(html, /<desc id="mobile-desc">/);
  assert.match(html, /<table/);
  assert.match(html, /New Mexico/);
  assert.match(html, /New Jersey/);
  assert.match(html, /New York/);
  assert.match(html, /Illinois Shines/);
  assert.match(html, /Arizona/);
  assert.match(html, /California/);
  assert.match(html, /Texas/);
  assert.match(html, /Connecticut/);
  assert.match(html, /There is no cap on the restitution SunRun will be obligated to provide/);
  assert.match(html, /Gordon L\. Johnson II/);
  assert.match(html, /Julien Dumoulin-Smith/);
  assert.match(html, /event windows are descriptive comparisons/i);
  assert.match(html, /not investment advice/);
  assert.match(html, /href="https:\/\/www\.texasattorneygeneral\.gov\//);
  assert.match(html, /href="\/cases\/sunrun-court-records"/);
  assert.match(html, /href="\/research\/sunrun-38-billion-contract-validity"/);
  assert.doesNotMatch(html, /utm_source=chatgpt\.com/);
  assert.doesNotMatch(html, /<meta[^>]+noindex/i);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
});

test("Sunrun stock analysis is discoverable from the research index and sitemap", async () => {
  const index = await render("/research");
  assert.ok(index.includes(`href="${articlePath}"`));
  const sitemap = await render("/sitemap.xml");
  assert.ok(sitemap.includes(`https://solarcomplaint.com${articlePath}`));
});
