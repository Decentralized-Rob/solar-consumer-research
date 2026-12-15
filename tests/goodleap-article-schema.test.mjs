import assert from "node:assert/strict";
import test from "node:test";

for (const [state, headline] of [
  ["minnesota", "GoodLeap Minnesota Solar Loan Lawsuit: What the State Alleges"],
  ["virginia", "Virginia’s 2026 case ties GoodLeap financing to the Power Home Solar record"],
]) {
  test(`GoodLeap ${state} lawsuit explainer renders Article structured data`, async () => {
    const { default: worker } = await import("../dist/server/index.js");
    const path = `/goodleap/states/${state}`;
    const response = await worker.fetch(
      new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
      { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
      { waitUntil() {}, passThroughOnException() {} },
    );
    assert.equal(response.status, 200);

    const html = await response.text();
    const article = Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g))
      .map((match) => JSON.parse(match[1]))
      .find((item) => item["@type"] === "Article");
    assert.ok(article, "Article JSON-LD is present in the response HTML");
    assert.equal(article.headline, headline);
    assert.equal(article.mainEntityOfPage, `https://solarcomplaint.com${path}`);
    assert.equal(article["@id"], `https://solarcomplaint.com${path}#article`);
    assert.equal(article.publisher["@id"], "https://solarcomplaint.com/#publisher");
    assert.equal(article.datePublished, undefined, "Do not present a reviewed date as publication");
  });
}
