import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../dist/server/index.js";

const path = "/research/massachusetts-solar-bill-section-113";
const files = new Map([
  [
    "MA-Solar-Executive-Summary.pdf",
    "740a967337861cd2b5abcf4a4ba64fda19d14e04739e18471d40531f1f0f0e57",
  ],
  [
    "MA-Solar-Consumer-Protection-Research.pdf",
    "9f833643bb910a2b1f1bf4b25d3ac24534e43e8b7e490a104bb1d9c5c87f4662",
  ],
  [
    "MA-Solar-Supporting-Research-Data.xlsx",
    "68427522fa8d3b3d7cf31800cf289684ad146e23a23000681fbfc3576ac50ae4",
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
