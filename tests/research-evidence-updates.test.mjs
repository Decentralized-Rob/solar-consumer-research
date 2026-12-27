import assert from "node:assert/strict";
import test from "node:test";
import { getRecentlyUpdatedResearchStories, researchStories } from "../lib/research-stories.ts";
import worker from "../dist/server/index.js";

const ctx = { waitUntil() {}, passThroughOnException() {} };
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const slugs = [
  "sunrun-sales-controls-investor-reporting",
  "sunrun-38-billion-contract-validity",
  "sunrun-new-jersey-complaints-lawsuits",
  "sunrun-q3-2026-earnings",
  "sunrun-stock-decline-consumer-protection-2026",
];
async function render(path) {
  const r = await worker.fetch(new Request("https://solarcomplaint.com" + path), env, ctx);
  assert.equal(r.status, 200, path);
  return r.text();
}
test("historical evidence updates keep original URLs, original dates and one explicit summary", async () => {
  const recent = getRecentlyUpdatedResearchStories(5);
  assert.deepEqual(new Set(recent.map(s => s.slug)), new Set(slugs));
  const sitemap = await render("/sitemap.xml");
  for (const slug of slugs) {
    const story = researchStories.find(s => s.slug === slug);
    assert.equal(story.dateModified, "2026-12-27");
    assert.ok(story.datePublished < story.dateModified);
    const html = await render(story.href);
    assert.equal((html.match(/<strong>TL;DR:<\/strong>/g) ?? []).length, 1, slug);
    assert.match(html, /What’s new/);
    assert.ok(html.includes('dateTime="' + story.datePublished + '"'));
    assert.ok(html.includes('"datePublished":"' + story.datePublished + '"'));
    assert.ok(html.includes('"dateModified":"2026-12-27"'));
    assert.ok(html.includes('href="https://solarcomplaint.com'+story.href+'"'));
    assert.ok(sitemap.split("</url>").some(x=>x.includes("<loc>https://solarcomplaint.com"+story.href+"</loc>") && x.includes("<lastmod>2026-12-27")));
  }
});
test("recently updated research is separate from publication order and searchable", async () => {
  for (const path of ["/stories","/research","/updates"]) {
    const html = await render(path);
    const section = html.split('id="recently-updated-title"')[1]?.split("</section>")[0] ?? "";
    for (const slug of slugs) assert.ok(section.includes('href="/research/'+slug+'"'), path + " " + slug);
  }
  const result = await render("/search?q=sunrun%20fbi%20investigation");
  assert.ok(result.includes('href="/research/sunrun-sales-controls-investor-reporting"'));
});
test("primary records and different legal postures are linked in the revised articles", async () => {
  const history = await render("/research/sunrun-sales-controls-investor-reporting");
  for (const fact of ["273.8 MW", "229 MW", "five years", "39.64%", "23.4 points"]) {
    assert.ok(history.includes(fact), fact);
  }
  for (const raw of ["id=3dd607#page=7","id=3dd607#page=15","313640.37.0.pdf#page=11","313640.46.0_1.pdf#page=2","run-20250429_g51.jpg"]) assert.ok(history.includes(raw), raw);
  assert.match(history,/not an FBI finding/);
  assert.match(history,/does not establish whether the board received required reports/);
  const nj = await render("/research/sunrun-new-jersey-complaints-lawsuits");
  assert.match(nj,/3:27 p.m./);
  assert.match(nj,/not one of the five cases identified by Judge Bumb/);
  assert.ok(nj.includes("trellis.law/doc/175099951"));
});

test("each research page uses a single introduction and puts revision notes after the reporting", async () => {
  for (const story of researchStories) {
    const html = (await render(story.href)).split("<main")[1].split("</main>")[0];
    const lead = story.lede || story.deck;
    assert.ok(lead.trim().length, story.href);
    assert.equal((html.match(/aria-label="Article summary"/g) || []).length, story.tldr ? 1 : 0, story.href);
    if (story.tldr) {
      assert.notEqual(story.tldr, lead, story.href);
      assert.ok(html.indexOf('aria-label="Article summary"') < html.indexOf("<h2"), story.href);
    }
    if (story.updateSummary && story.dateModified > story.datePublished) {
      assert.ok(html.indexOf('aria-label="What’s new"') > html.indexOf("<h2"), story.href);
    }
  }
});
