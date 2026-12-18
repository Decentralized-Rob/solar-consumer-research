import assert from "node:assert/strict";
import test from "node:test";
import { applyLinkPolicy, classifyLink, NEW_TAB_HINT_ID } from "../lib/link-policy.mjs";

const page = "https://solarcomplaint.com/guides/example";

test("classifies existing navigation, source documents and downloads", () => {
  for (const href of ["/research", "#sources", "?page=2", "https://www.solarcomplaint.com/resources", "mailto:help@example.org", "tel:5550100"]) {
    assert.equal(classifyLink(href, page), "same-tab", href);
  }
  for (const href of ["https://www.mass.gov/complaints", "//www.ftc.gov/", "/source.PDF?view=1#page=2", "../records/exhibit.docx"]) {
    assert.equal(classifyLink(href, page), "new-tab", href);
  }
  assert.equal(classifyLink("/records/127", page, { source: true }), "new-tab");
  assert.equal(classifyLink("/source.pdf", page, { source: true, download: true }), "download");
});

test("adds the new-tab cue without replacing the accessible description or relationship tokens", () => {
  const attributes = new Map([
    ["href", "https://example.org/record"],
    ["rel", "nofollow opener"],
    ["aria-describedby", "original-detail"],
  ]);
  const link = {
    getAttribute: (key) => attributes.get(key) ?? null,
    hasAttribute: (key) => attributes.has(key),
    setAttribute: (key, value) => attributes.set(key, value),
    removeAttribute: (key) => attributes.delete(key),
  };
  applyLinkPolicy(link, page);
  assert.equal(attributes.get("target"), "_blank");
  assert.equal(attributes.get("rel"), "nofollow noopener");
  assert.equal(attributes.get("aria-describedby"), `original-detail ${NEW_TAB_HINT_ID}`);
  assert.ok(attributes.has("data-opens-new-tab"));

  // A routed result may reuse an anchor for a different kind of destination.
  attributes.set("href", "/source.pdf");
  attributes.set("download", "source.pdf");
  applyLinkPolicy(link, page);
  assert.equal(attributes.get("download"), "source.pdf");
  assert.equal(attributes.get("aria-describedby"), "original-detail");
  assert.ok(!attributes.has("target"));
  assert.ok(!attributes.has("data-opens-new-tab"));
});
