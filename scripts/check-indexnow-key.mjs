import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const key = "3911d462936643f4b03eca2ed30af46a";
const path = `/${key}.txt`;
const file = await readFile(new URL(`../public${path}`, import.meta.url), "utf8");
assert.equal(file, key, "IndexNow filename and file contents must match");

// Read only the verification file. No IndexNow or search engine calls.
const url = new URL(path, process.argv[2] ?? "https://solarcomplaint.com");
const response = await fetch(url, {
  redirect: "manual",
  signal: AbortSignal.timeout(10000),
});
assert.equal(response.status, 200, `Expected a direct 200 from ${url}`);
assert.match(response.headers.get("content-type") ?? "", /^text\/plain(?:;|$)/i);
assert.equal(await response.text(), file, "Served IndexNow key differs from the public file");
console.log(`Verified ${url}`);
