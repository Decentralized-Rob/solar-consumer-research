import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../dist/server/index.js";

const origin = "https://solarcomplaint.com";
const path = "/research/sunrun-research-archive";
const comparison = "/research-files/SCR-Connecticut-16-cases.csv";
const noticeList = "/cases/sunrun-court-records?finding=Itemized+deactivation+notice";

async function render(url) {
  const response = await worker.fetch(new Request(origin + url),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 200, url);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!-- -->/g, "");
}

test("research archive is discoverable and its record links reach the right pages", async () => {
  const html = await render(path);
  assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'));
  assert.equal((await render("/sitemap.xml")).split("<loc>" + origin + path + "</loc>").length, 2);
  assert.ok((await render("/research")).includes('href="' + path + '"'));
  const body = html.split("<main")[1].split("<aside")[0];
  assert.ok(body.includes('href="' + comparison + '"'));
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    if (href === comparison) continue;
    const [route, id] = href.replaceAll("&amp;", "&").split("#");
    const target = await render(route);
    if (id) assert.ok(target.includes('id="' + id + '"'), href);
  }
});

test("the 16 docket references and charge figures reconcile to the article", async () => {
  const csv = await readFile(new URL("../public" + comparison, import.meta.url), "utf8");
  const [, ...rows] = csv.trim().split(/\r?\n/);
  const seen = new Set();
  const html = await render(noticeList);
  const totals = [0, 0, 0, 0, 0];
  let both = 0;
  for (const row of rows) {
    const fields = row.split(",");
    assert.equal(fields.length, 11);
    const [docket, number, claimPage, noticePage] = fields;
    assert.match(docket, /^[A-Z]{3}-CV\d\d-\d{7}-S$/);
    seen.add(docket);
    for (const value of [number, claimPage, noticePage]) assert.match(value, /^\d+$/);
    const values = fields.slice(4, 9).map(value => {
      assert.match(value, /^\d+\.\d{2}$/);
      return Number(value.replace(".", ""));
    });
    const [energy, fee, total, claim, gap] = values;
    assert.equal(energy + fee, total);
    assert.equal(total - claim, gap);
    assert.ok(claim === total || claim === fee);
    if (claim === total) both++;
    assert.equal(fields[9], claim === total ? "Both charges" : "Make-whole alone");
    const id = "ct-" + docket.toLowerCase().replace("-cv", "-").replace(/-s$/, "");
    assert.equal(fields[10], origin + noticeList + "#" + id);
    const record = html.split('id="' + id + '"')[1]?.split("</article>")[0];
    assert.ok(record?.includes("DocumentNo=" + number + "#page=" + noticePage), docket);
    values.forEach((value, i) => { totals[i] += value; });
  }
  assert.equal(rows.length, 16);
  assert.equal(seen.size, 16);
  assert.equal(both, 11);
  assert.deepEqual(totals, [1254117, 44822100, 46076217, 45740636, 335581]);
  const article = await render(path);
  for (const cents of totals) {
    const dollars = (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
    assert.ok(article.includes(dollars), dollars);
  }
  assert.ok(article.includes((100 * totals[1] / totals[2]).toFixed(1) + "%"));
});
