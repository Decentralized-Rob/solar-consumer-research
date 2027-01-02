import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const path = "/research/sunrun-sales-controls-2027";
const evidence = new URL("../public/research-files/sunrun-sales-controls-2027/", import.meta.url);

async function render(urlPath) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const result = await worker.fetch(
    new Request(`http://localhost${urlPath}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(result.status, 200, urlPath);
  return result.text();
}

test("2027 sales controls article has verified scope, clean source links and research metadata", async () => {
  const html = await render(path);
  assert.match(html, /41 occasions/);
  assert.match(html, /13 notices of potential violation/);
  assert.match(html, /more than 70% year over year/);
  assert.match(html, /full-year affiliate volume decline exceeding 60%/);
  assert.match(html, /does not establish a new violation/);
  assert.match(html, /TL;DR/);
  assert.match(html, /January 2, 2027/);
  assert.match(html, /rel="canonical"[^>]*sunrun-sales-controls-2027|sunrun-sales-controls-2027[^>]*rel="canonical"/i);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /href="\/research-files\/sunrun-sales-controls-2027\/illinois-shines-sunrun-warning-2024-09-26-redacted\.pdf#page=9"/);
  assert.match(html, /href="\/research-files\/sunrun-sales-controls-2027\/sunrun-illinois-shines-response-2024-10-03-redacted\.pdf#page=4"/);
  assert.match(html, /href="\/research-files\/sunrun-sales-controls-2027\/sunrun-il-complaint-extract\.csv"[^>]*download/);
  assert.doesNotMatch(html, /(?:drive\.google\.com|utm_source=chatgpt|<meta[^>]+noindex)/i);
});

test("source fingerprints and complaint totals reconcile", async () => {
  const checks = (await readFile(new URL("SHA256SUMS.txt", evidence), "utf8")).trim().split("\n");
  for (const line of checks) {
    const [digest, name] = line.split(/\s+/);
    assert.equal(createHash("sha256").update(await readFile(new URL(name, evidence))).digest("hex"), digest);
  }
  const summary = (await readFile(new URL("sunrun-il-complaint-summary.csv", evidence), "utf8")).trim().split(/\r?\n/);
  assert.ok(summary.includes("2026,189,84,66,36,3"));
  assert.ok(summary.some(row => row.startsWith("2025,83,")));
  assert.ok(summary.some(row => row.startsWith("2024,64,")));
  const detail = (await readFile(new URL("sunrun-il-complaint-extract.csv", evidence), "utf8")).trim().split(/\r?\n/);
  assert.equal(detail.length - 1, 409);
  assert.ok(detail.some(row => row.includes("2026-08-07") && row.includes("Disclosure Form and/or Brochure") && row.includes("Under Investigation")));
});

test("new article appears in research index and sitemap", async () => {
  assert.ok((await render("/research")).includes(`href="${path}"`));
  assert.ok((await render("/sitemap.xml")).includes(`https://solarcomplaint.com${path}`));
});
