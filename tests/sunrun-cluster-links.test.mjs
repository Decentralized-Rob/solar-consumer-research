import assert from "node:assert/strict";
import test from "node:test";

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const ctx = {
  waitUntil() {},
  passThroughOnException() {},
};

async function render(path) {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    env,
    ctx,
  );
  assert.equal(response.status, 200, path);
  return response.text();
}

function assertInternalLink(html, href) {
  const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(html, new RegExp(`href=["']${escapedHref}["']`, "i"), href);
}

test("cross-links the Connecticut Sunrun case and state hub", async () => {
  const caseHtml = await render("/cases/connecticut-attorney-general-sunrun-lawsuit");
  assertInternalLink(caseHtml, "/companies/sunrun");
  assertInternalLink(caseHtml, "/states/connecticut");

  const stateHtml = await render("/states/connecticut");
  assertInternalLink(stateHtml, "/companies/sunrun");
  assertInternalLink(stateHtml, "/cases/connecticut-attorney-general-sunrun-lawsuit");
});

test("connects Sunrun-relevant state hubs to the company research hub", async () => {
  for (const path of [
    "/states/massachusetts",
    "/states/florida",
    "/states/texas",
    "/states/arizona",
  ]) {
    const html = await render(path);
    assertInternalLink(html, "/companies/sunrun");
  }
});

test("uses the updates page as an internal research discovery surface", async () => {
  const html = await render("/updates");
  assertInternalLink(html, "/research/everbright-sher-solar-lawsuit-arbitration");
  assertInternalLink(html, "/cases/sunrun-court-records");
  assert.match(html, /<title>Solar Lawsuit Updates and State Settlements<\/title>/i);
  assertInternalLink(html, "/companies/sunrun");
  assertInternalLink(html, "/cases/connecticut-attorney-general-sunrun-lawsuit");
  assertInternalLink(html, "/cases/titan-solar-power");
  assertInternalLink(html, "/states/connecticut");
  assertInternalLink(html, "/states/massachusetts");
  assertInternalLink(html, "/states/florida");
  assertInternalLink(html, "/states/texas");
  assertInternalLink(html, "/states/arizona");
  assertInternalLink(html, "/research/solar-sales-financing-after-complaint");
  assertInternalLink(html, "/research");
});

test("Sunrun hub lists its own published research instead of a sitewide featured story", async () => {
  const html = await render("/companies/sunrun");
  const start = html.indexOf('id="sunrun-research-title"');
  const end = html.indexOf("</section>", start);
  assert.ok(start >= 0 && end > start, "Sunrun research section renders");
  const relatedSection = html.slice(start, end);
  for (const path of [
    "/research/sunrun-25-year-solar-contracts",
    "/research/sunrun-home-depot-sales-home-visit",
    "/research/sunrun-california-roof-arbitration",
    "/research/solar-sales-financing-after-complaint",
  ]) {
    assertInternalLink(relatedSection, path);
  }
  assert.ok(!relatedSection.includes('href="/research/titan-solar-power-loan-holder-rule"'));
});

test("state source cards give official records descriptive link text", async () => {
  const html = await render("/states/texas");
  assert.match(html, /Read (?:<!-- -->)?Texas Attorney General residential solar investigation involving Sunrun/i);
});

test("indexes the Connecticut Sunrun roofing case with source links and reciprocal context", async () => {
  const href = "/research/sunrun-connecticut-roofing-lawsuit";
  const article = await render(href);
  assertInternalLink(article, "/companies/sunrun");
  assertInternalLink(article, "/states/connecticut");
  assertInternalLink(article, "/research/sunrun-california-roof-arbitration");
  assert.match(article, /DocumentNo=30177512/, "original complaint linked");
  assert.match(article, /DocumentNo=31145839/, "Sunrun cross-complaint linked");
  assert.match(article, /DocumentNo=32417267/, "Sunrun memorandum linked");
  assert.match(article, /HHBCV256096501S/, "official court docket linked");
  assert.match(article, /rel="canonical"[^>]*sunrun-connecticut-roofing-lawsuit|sunrun-connecticut-roofing-lawsuit[^>]*rel="canonical"/i, "canonical metadata");

  const sunrunHub = await render("/companies/sunrun");
  assertInternalLink(sunrunHub, href);
  const connecticut = await render("/states/connecticut");
  assertInternalLink(connecticut, href);
  const parra = await render("/research/sunrun-california-roof-arbitration");
  assertInternalLink(parra, href);
});

test("research links to the matching Sunrun contract sections", async () => {
  const html = await render("/research");
  assert.match(html, /<title>Solar Contract Research and Customer Complaints<\/title>/i);
  assertInternalLink(html, "/research/sunrun-complaints-what-to-check");
  const path = "/research/sunrun-25-year-solar-contracts";
  const contract = await render(path);
  for (const id of ["guarantee", "transfer", "end"]) {
    assertInternalLink(html, path + "#" + id);
    assert.ok(contract.includes('id="' + id + '"'), id);
  }
});
