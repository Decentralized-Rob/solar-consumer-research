import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";
import { states, stateSlug } from "../lib/content.ts";
import { consumerProtectionByState, getStateSolarCase } from "../lib/state-research.ts";
import { stateUtility } from "../lib/state-utility.ts";
import { courtRecords } from "../lib/sunrun-court-records.ts";

async function render(path) {
  const response = await worker.fetch(
    new Request("https://solarcomplaint.com" + path, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200, path);
  return response.text();
}

test("all state pages show local filing resources and consistent modification dates", async () => {
  const sitemap = await render("/sitemap.xml");
  assert.equal(states.length, 50);
  for (const state of states) {
    const path = "/states/" + stateSlug(state.name);
    const html = await render(path);
    const body = html.split("<main")[1].split("</main>")[0].replace(/<script[\s\S]*?<\/script>/g, "");
    const entry = sitemap.split("</url>").find(s => s.includes("<loc>https://solarcomplaint.com" + path + "</loc>"));
    const date = entry?.match(/<lastmod>([\d-]+)/)?.[1];
    assert.ok(date && html.includes('"dateModified":"' + date + '"'), path);
    const utility = stateUtility[state.code];
    assert.ok(utility?.url.startsWith("https://"), path);
    assert.ok(body.includes('href="' + utility.url.replaceAll("&", "&amp;") + '"'), path);
    assert.ok(body.includes(utility.guidance.slice(0, 18)), path);
    if (utility.resource) assert.ok(body.includes(utility.resource.url), path);
    if (!["AZ", "ME"].includes(state.code)) {
      assert.equal(body.split('id="utility-bill"').length, 2, path);
      assert.ok(body.includes("What to ask the utility"), path);
    }
    const solarCase = getStateSolarCase(state.code);
    if (solarCase) assert.equal(solarCase.location, state.name, path);
    if (courtRecords.some(record => record.state === state.name)) {
      assert.ok(body.includes('/cases/sunrun-court-records?state=' + encodeURIComponent(state.name)), path);
    }
    if (["AZ", "FL", "ME", "MI"].includes(state.code)) continue;
    const route = consumerProtectionByState[state.code];
    assert.equal(body.split('id="consumer-protection"').length, 2, path);
    assert.equal(body.split('href="' + route.url.replaceAll("&", "&amp;") + '"').length, 2, path);
    assert.equal(body.split(route.title.replaceAll("'", "&#x27;")).length, 2, path);
    assert.doesNotMatch(body, /Nearby |Regional .* lawsuit|one documented solar reference/, path);
    if (state.code === "IN") assert.match(body, /in.gov\/attorneygeneral\/consumers\/consumer-complaints\//);
    if (state.code === "IL") assert.match(body, /illinoisshines.com\/consumer-complaint-center\//);
    if (state.code === "CA") assert.match(body, /cslb.ca.gov\/Consumers\/Filing_A_Complaint/);
  }
});

test("article openings distinguish estimates and tentative rulings", async () => {
  const warranty = "/cases/titan-solar-power/warranty-after-bankruptcy";
  const sitemap = await render("/sitemap.xml");
  for (const path of [warranty, "/companies/sunrun", "/cases/freedom-forever", "/cases/connecticut-attorney-general-sunrun-lawsuit"]) {
    const entry = sitemap.split("</url>").find(s => s.includes("<loc>https://solarcomplaint.com" + path + "</loc>"));
    const date = entry?.match(/<lastmod>([\d-]+)/)?.[1];
    assert.ok(date && (await render(path)).includes('"dateModified":"' + date + '"'), path);
  }
  const parra = await render("/research/sunrun-california-roof-arbitration");
  assert.match(parra, /The judge proposed arbitration for the Tesla claims/);
  assert.doesNotMatch(parra, /Tesla gets arbitration|still pursuing his claims/);
  const price = await render("/research/massachusetts-solar-cost-2026");
  assert.match(price, /\$31,486 before incentives for an 11.01 kW solar system/);
  assert.match(price, /\$31,910 for 10.98 kW at \$2.91 per watt/);
  assert.doesNotMatch(price, /What Solar Costs in Massachusetts Right Now/);
});

test("New Jersey and Florida use the current state agency destinations", async () => {
  const nj = await render("/states/new-jersey");
  assert.ok(nj.includes('href="https://dca.njoag.gov/file-a-complaint/"'));
  assert.ok(!nj.includes("/Pages/Consumer-Complaints.aspx"));
  const fl = await render("/states/florida");
  assert.ok(fl.includes('href="https://www.myfloridalicense.com/portalsearches/VerifyLicensee"'));
  assert.ok(fl.includes('href="https://www2.myfloridalicense.com/online-services/"'));
  assert.ok(!fl.includes("/wl11.asp"));
});
