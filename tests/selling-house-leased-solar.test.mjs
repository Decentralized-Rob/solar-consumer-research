import assert from "node:assert/strict";
import test from "node:test";

const path = "/guides/selling-house-leased-solar-panels";
const title = "Selling a House With Leased Solar Panels: Buyout or Transfer?";
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

async function loadWorker() {
  const url = new URL("../dist/server/index.js", import.meta.url);
  url.searchParams.set("seller-guide-test", `${process.pid}-${Date.now()}-${Math.random()}`);
  return (await import(url.href)).default;
}

async function render(worker, href) {
  const response = await worker.fetch(new Request(`http://localhost${href}`, { headers: { accept: "text/html" } }), env, ctx);
  assert.equal(response.status, 200, href);
  return response.text();
}

test("seller guide renders reviewed content, canonical sharing and matching article schema", async () => {
  const worker = await loadWorker();
  const html = await render(worker, path);
  assert.ok(html.includes(`<title>${title}</title>`));
  assert.ok(html.includes(`<h1>${title}</h1>`));
  assert.ok(html.includes(`rel="canonical" href="https://solarcomplaint.com${path}"`));
  assert.match(html, /aria-label="TL;DR"/);
  assert.ok(html.includes("Prepaying service may leave the panels owned by the provider."));
  assert.ok(html.includes("$44,311.62") && html.includes("$298.43"));
  assert.equal([...html.matchAll(/<table\b/g)].length, 3);
  assert.equal([...html.matchAll(/<caption\b/g)].length, 3);
  assert.match(html, /role="region"[^>]*aria-label="[^"]+ table"[^>]*tabindex="0"/i);
  assert.doesNotMatch(html, /Editorial draft|Publication details|Semrush U\.S\.|FAQPage|noindex/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.ok(html.includes("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent("https://solarcomplaint.com" + path)));
  assert.ok(html.includes("https://x.com/intent/post?url=" + encodeURIComponent("https://solarcomplaint.com" + path)));
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const article = scripts.flatMap((item) => item["@graph"] ?? [item]).find((item) => item["@type"] === "Article");
  assert.equal(article.headline, title);
  assert.equal(article.url, "https://solarcomplaint.com" + path);
  assert.equal(article.dateModified, "2026-11-29");
  assert.equal(article.citation.length, 11);
  for (const source of article.citation) {
    assert.ok(html.includes(`href="${source.url}"`), `${source.name} must be a visible source link`);
  }
});

test("every internal link in the rendered seller guide resolves and its fragments exist", async () => {
  const worker = await loadWorker();
  const html = await render(worker, path);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const hrefs = [...new Set([...main.matchAll(/<a\b[^>]*href="(\/[^"?]*)"/g)].map((match) => match[1]))];
  assert.ok(hrefs.includes("/research/sunrun-25-year-solar-contracts"));
  assert.ok(hrefs.includes("/companies/sunrun"));
  for (const href of hrefs) {
    const [destination, fragment] = href.split("#");
    const target = await render(worker, destination);
    if (fragment) assert.ok(target.includes(`id="${fragment}"`), href);
  }
});

test("guide discovery pages link to the feature and sitemap emits its canonical once", async () => {
  const worker = await loadWorker();
  for (const source of ["/guides", "/companies/sunrun", "/research/sunrun-25-year-solar-contracts"]) {
    assert.ok((await render(worker, source)).includes(`href="${path}"`), source);
  }
  const sitemap = await render(worker, "/sitemap.xml");
  assert.equal(sitemap.split(`<loc>https://solarcomplaint.com${path}</loc>`).length - 1, 1);
});
