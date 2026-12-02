import assert from "node:assert/strict";
import test from "node:test";
async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(new Request("http://localhost" + path, {headers:{accept:"text/html"}}),
    {ASSETS:{fetch:async()=>new Response("Not found",{status:404})}},
    {waitUntil(){},passThroughOnException(){}});
  assert.equal(response.status,200);
  return response.text();
}
test("editorial search finds new guides, state codes and company research without a database", async () => {
  for (const [query, href] of [
    ["leased solar panels","/guides/selling-house-leased-solar-panels"],
    ["UCC-1","/guides/selling-house-leased-solar-panels"],
    ["MA","/states/massachusetts"],
    ["GoodLeap Minnesota","/goodleap/states/minnesota"],
    ["CT Sunrun settlement","/cases/connecticut-attorney-general-sunrun-lawsuit"],
  ]) {
    const html = await render("/search?q=" + encodeURIComponent(query));
    assert.ok(html.includes('href="' + href + '"'), query);
  }
});
