import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../dist/server/index.js";

const path = "/research/massachusetts-solar-bill-section-113";
const files = new Map([
  [
    "MA-Solar-Executive-Summary.pdf",
    "b1f2f8e45fc95b3076ba3ecedf3d61063b3743c7f3cfe868cea99ab90bdd13cc",
  ],
  [
    "MA-Solar-Consumer-Protection-Research.pdf",
    "0af4c12f387da78a21ed803a80da5e00ec346abef4264015de4675fee0f46c02",
  ],
  [
    "MA-Solar-Supporting-Research-Data.xlsx",
    "a6eda16ab83ea4bdc3525159644f7a2d7cf0da8f0831907353630aa8290663de",
  ],
]);
async function render(route) {
  const response = await worker.fetch(
    new Request("https://solarcomplaint.com" + route),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200, route);
  return response.text();
}

test("Section 113 renders nine addressable topics with sources and the matched complaints table", async () => {
  const html = await render(path);
  const sections = [
    ...html.matchAll(
      /<details\b[^>]*id="area-(\d+)"[^>]*>[\s\S]*?<\/details>/g,
    ),
  ];
  assert.deepEqual(
    sections.map((m) => Number(m[1])),
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  );
  for (const [section, id] of sections) {
    assert.match(section, /<summary>/);
    assert.match(section, /Sunrun/);
    assert.match(section, /class="references"/);
    assert.ok(section.includes('href="#area-' + id + '"'));
  }
  assert.match(sections[1][0], /11\.7%/);
  assert.match(sections[1][0], /34\.1%/);
  assert.ok(html.includes('href="https://solarcomplaint.com' + path + '"'));
  assert.ok((await render("/research")).includes('href="' + path + '"'));
  assert.ok(
    (await render("/sitemap.xml")).includes(
      "<loc>https://solarcomplaint.com" + path + "</loc>",
    ),
  );
});

test("Section 113 serves the reviewed files and all local source excerpts", async () => {
  const html = await render(path);
  const docs = new Set(
    [...html.matchAll(/href="\/research-files\/([\w.-]+)/g)].map((m) => m[1]),
  );
  assert.equal(docs.size, 6);
  for (const name of docs) {
    const bytes = await readFile(
      new URL("../public/research-files/" + name, import.meta.url),
    );
    assert.equal(
      bytes.subarray(0, 2).toString(),
      name.endsWith(".pdf") ? "%P" : "PK",
    );
  }
  for (const [name, digest] of files) {
    assert.ok(html.includes('download="' + name + '"'));
    const bytes = await readFile(
      new URL("../public/research-files/" + name, import.meta.url),
    );
    assert.equal(createHash("sha256").update(bytes).digest("hex"), digest);
  }
});
