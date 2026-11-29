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

test("Sunrun design-change investigation shows SEC exceptions without treating them as proof of unauthorized panel removal", async () => {
  const path = "/research/sunrun-solar-design-changes-change-orders";
  const html = await render(path);
  assert.match(html, /<title>Sunrun Solar Panel Changes: SEC Records/i);
  assert.match(html, /rel="canonical"[^>]*sunrun-solar-design-changes-change-orders|sunrun-solar-design-changes-change-orders[^>]*rel="canonical"/i);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /<h1[^>]*>Sunrun SEC Filings Detail Solar Change Orders/i);
  assert.match(html, /1\.84 kW/);
  assert.match(html, /2\.28 kW/);
  assert.match(html, /11\.13 kW/);
  assert.match(html, /10\.92 kW/);
  assert.match(html, /\$95\.72/);
  assert.match(html, /\$102\.41/);
  assert.match(html, /2\.90%/);
  assert.match(html, /3\.90%/);
  assert.match(html, /These figures describe differences in the records reviewed/i);
  assert.match(html, /no representation about whether the customer contracts had been validly executed/i);
  assert.match(html, /writing and agreed to by both parties/i);
  assert.match(html, /home improvement work and a solar lease or power purchase agreement can involve different agreements/i);
  assert.match(html, /000119312526318223\/d149204dex991\.htm/);
  assert.ok(html.includes('https://kpmg.com/us/en/capabilities-services/audit-services/structured-finance/securitization.html'));
  assert.match(html, /Sunrun as the company that paid KPMG for the work/);
  assert.match(html, /Chapter142A\/Section17/);
  assert.ok(html.includes('href="/companies/sunrun"'));
  assert.doesNotMatch(html, /<meta[^>]+noindex/i);
});

test("revised Sunrun report is linked from the research index and in the sitemap", async () => {
  const path = "/research/sunrun-solar-design-changes-change-orders";
  const index = await render("/research");
  assert.ok(index.includes(`href="${path}"`));
  const sitemap = await render("/sitemap.xml");
  assert.ok(sitemap.includes(`https://solarcomplaint.com${path}`));
});

test("Sunrun and Massachusetts hub sitemaps reflect the linked investigation date", async () => {
  const sitemap = await render("/sitemap.xml");
  for (const path of ["/companies/sunrun", "/states/massachusetts"]) {
    const url = `https://solarcomplaint.com${path}`;
    const start = sitemap.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `Sitemap includes ${path}`);
    const end = sitemap.indexOf("</url>", start);
    assert.ok(end > start, `Sitemap closes entry ${path}`);
    const expectedDate = path === "/companies/sunrun" ? "2026-11-02" : "2026-10-16";
    const lastModified = sitemap.slice(start, end).match(/<lastmod>(\d{4}-\d{2}-\d{2})/);
    assert.ok(lastModified && lastModified[1] >= expectedDate, `Fresh lastmod for ${path}`);
  }
});

test("expanded permit findings and contextual Sunrun hub links are rendered", async () => {
  const html = await render("/research/sunrun-solar-design-changes-change-orders");
  for (const term of ["26-00693", "100915", "102501", "93018", "93247", "$12,600", "$6,800", "$6,600", "19 squares", "17 squares", "not a representative sample"]) {
    assert.ok(html.includes(term), term);
  }
  assert.ok(html.includes('href="/companies/sunrun"'));
  for (const route of ["/guides/massachusetts-30-day-demand-letter", "/research/sunrun-q3-2026-earnings", "/research/sunrun-25-year-solar-contracts", "/research/sunrun-mishler-roofing-lawsuit", "/research/sunrun-complaints-what-to-check"]) {
    const page = await render(route);
    assert.ok(page.includes('href="/companies/sunrun"'), route);
    if (!route.startsWith("/guides/")) assert.ok(page.includes('href="/research/sunrun-solar-design-changes-change-orders"'), route);
  }
});
