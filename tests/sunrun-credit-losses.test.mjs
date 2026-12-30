import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";

const path = "/research/sunrun-credit-losses-motley-fool-review";
const canonical = "https://solarcomplaint.com" + path;

test("Sunrun credit review renders the filings, comparable periods and article metadata", async () => {
  const response = await worker.fetch(new Request(canonical), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 200);
  const html = await response.text();
  const main = html.split("<main")[1].split("</main>")[0];
  const text = main.replace(/<!--.*?-->/gs, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  assert.equal(main.match(/<h1\b/g)?.length, 1);
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
  const graph = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap((match) => JSON.parse(match[1])["@graph"] ?? []);
  const article = graph.find((item) => item["@type"] === "Article");
  assert.equal(article.mainEntityOfPage["@id"], canonical);
  assert.equal(article.author.name, "Solar Consumer Research");
  assert.equal(article.datePublished, "2026-12-30");
  for (let year = 2022; year <= 2026; year++) {
    const filing = article.citation.find((url) => url.includes("run-" + year + "0930.htm#"));
    assert.ok(filing && main.includes('href="' + filing + '"'));
  }
  assert.match(text, /2022 \$231\.289M \$12\.452M 5\.38%/);
  assert.match(text, /2026 \$325\.600M \$35\.667M 10\.95%/);
  assert.match(text, /Q2 2026 Up 17% Up nearly 20% Q3 2025 Up 9% Down 67%/);
  assert.match(text, /chart gives no average for either sales channel/);
  assert.ok(main.includes("pdf#page=52"));
  assert.ok(main.includes('href="#balances"') && main.includes('id="balances"'));
});
