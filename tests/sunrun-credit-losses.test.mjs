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
  assert.equal(article.datePublished, "2027-01-05");
  assert.equal(article.dateModified, article.datePublished);
  assert.match(text, /January 5, 2027/);
  assert.match(text, /December 31, 2026, SCR asked The Motley Fool for comment/);
  assert.ok(main.includes("/2026/11/05/sunrun-run-q3-2026-earnings-call-transcript/"));
  for (const url of article.citation) assert.ok(main.includes('href="' + url + '"'), url);
  for (let year = 2022; year <= 2026; year++) {
    const filing = article.citation.find((url) => url.includes("run-" + year + "0930.htm#"));
    assert.ok(filing && main.includes('href="' + filing + '"'));
  }
  assert.match(text, /2022 \$231\.289M \$12\.452M 5\.38%/);
  assert.match(text, /2026 \$325\.600M \$35\.667M 10\.95%/);
  assert.match(text, /Q2 2026 Up 17% Up nearly 20% Q3 2025 Up 9% Down 67%/);
  assert.match(text, /chart gives no average for either sales channel/);
  assert.match(text, /With storage 22,822 15,531 18,081 Storage share 70% 74% 75%/);
  assert.ok(text.includes((22822 - 18081).toLocaleString("en-US") + " fewer"));
  const total = 3718 * 22957;
  const annualDecline = 100 * (1 - total / (3522 * 30104));
  assert.ok(text.includes("$" + (total / 1e6).toFixed(1) + " million, down " + annualDecline.toFixed(1) + "%"));
  assert.match(text, /Q3 2026 total is SCR’s estimate/);
  assert.match(text, /\$6 million in Cash Generation/);
  assert.ok(main.includes("pdf#page=52") && main.includes("pdf#page=31"));
  assert.ok(main.includes('href="#balances"') && main.includes('id="balances"'));
});
