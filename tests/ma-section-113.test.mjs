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

const contract = "/research/massachusetts-solar-contract-protections";
const hearing = "/research/massachusetts-solar-bill-hearing";
test("Solar research pages have distinct URLs, search listings and working section references", async () => {
  const index = await render("/research");
  const sitemap = await render("/sitemap.xml");
  const pages = new Map();
  const titles = new Set();
  for (const route of [path, contract, hearing]) {
    const html = await render(route);
    pages.set(route, html);
    assert.ok(index.includes('href="' + route + '"'));
    assert.ok(
      sitemap.includes("<loc>https://solarcomplaint.com" + route + "</loc>"),
    );
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/g) || [];
    assert.equal(canonical.length, 1);
    assert.ok(
      canonical[0].includes('href="https://solarcomplaint.com' + route + '"'),
    );
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title?.includes("solar"));
    titles.add(title);
    assert.match(html, /name="description"[^>]+content="[^"]+"/);
    assert.ok(html.includes("2026-12-30"));
  }
  assert.equal(titles.size, 3);
  for (const [route, html] of pages) {
    for (const [, base, id] of html.matchAll(/href="([^"#]*)#([\w-]+)"/g)) {
      const target = pages.get(base || route);
      if (target)
        assert.ok(
          target.includes('id="' + id + '"'),
          route + " → " + base + "#" + id,
        );
    }
  }
  for (const id of ["questions", "downloads", "status", "submissions"]) {
    assert.ok(pages.get(path).includes('id="' + id + '"'));
  }
  assert.ok(pages.get(path).includes("2026-12-27"));
  assert.ok(pages.get(hearing).includes("H5320"));
  assert.ok(pages.get(hearing).includes("sj07012026_1100AM.pdf#page=41"));
});

test("All 95 solar comparisons and source pinpoints render before hydration", async () => {
  const groups = JSON.parse(
    await readFile(
      new URL("../content/solar-comparison.json", import.meta.url),
      "utf8",
    ),
  );
  const rows = groups.flatMap((group) => group.items);
  assert.equal(groups.length, 11);
  assert.equal(rows.length, 95);
  const html = await render(contract);
  for (const [i, row] of rows.entries()) {
    assert.equal(row.id, "item-" + String(i + 1).padStart(3, "0"));
    assert.equal(html.split('id="' + row.id + '"').length, 2);
    assert.ok(row.question.endsWith("?") && row.products.length && row.review);
    assert.ok(row.houseRefs.length);
    for (const [bill, refs] of [
      ["H450", row.filedRefs],
      ["H5175", row.houseRefs],
    ]) {
      for (const { page, lines } of refs) {
        assert.ok(html.includes(bill + ".pdf#page=" + page));
        assert.match(lines, /^\d+(?:–\d+)?$/);
      }
    }
  }
  const name = "MA-Solar-Contract-Comparison-2026-12-30.pdf";
  assert.ok(html.includes('download="' + name + '"'));
  const bytes = await readFile(
    new URL("../public/research-files/" + name, import.meta.url),
  );
  assert.equal(bytes.subarray(0, 4).toString(), "%PDF");
  assert.equal(
    (bytes.toString("latin1").match(/\/Subtype \/Link/g) || []).length,
    rows.reduce((n, row) => n + row.houseRefs.length + row.filedRefs.length, 0),
  );
});

test("Massachusetts series connects each story and presents the findings before the searchable comparison", async () => {
  const paths = [path, contract, hearing];
  for (const route of paths) {
    const html = await render(route);
    const nav = html.match(
      /<nav class="solar-series"[^>]*>([\s\S]+?)<\/nav>/,
    )?.[1];
    assert.ok(nav, route);
    assert.equal(nav.match(/aria-current="page"/g)?.length, 1);
    for (const other of paths.filter((item) => item !== route)) {
      assert.ok(nav.includes('href="' + other + '"'), route + " → " + other);
    }
    if (route === contract) {
      const positions = [
        "findings",
        "compare",
        "cancellation",
        "current",
        "price",
        "review",
      ].map((id) => html.indexOf('id="' + id + '"'));
      assert.ok(
        positions.every((p, i) => p >= 0 && (!i || p > positions[i - 1])),
      );
      assert.equal(html.match(/<details class="solar-group"/g)?.length, 11);
      assert.ok(html.includes("H5175.pdf#page=110"));
    }
  }
});
