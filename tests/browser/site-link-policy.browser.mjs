import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";

const { chromium } = await import(process.env.SOLAR_BROWSER_PLAYWRIGHT || "playwright");
const base = process.env.SOLAR_BROWSER_URL || "http://127.0.0.1:4173";
let browser;

before(async () => {
  browser = await chromium.launch({ channel: "chromium" });
});
after(async () => {
  await browser?.close();
});

async function open(page, path) {
  await page.goto(base + path, { waitUntil: "domcontentloaded" });
  // Wait for the actual layout policy, not just server-rendered markup.
  await page.locator('.home-footer a[data-opens-new-tab]').first().waitFor({ state: "attached" });
}

async function withPage(viewport, run) {
  const context = await browser.newContext({ viewport, acceptDownloads: true });
  try {
    const page = await context.newPage();
    await run(page, context);
  } finally {
    await context.close();
  }
}

function luminance(rgb) {
  const values = rgb.map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}

async function assertHeaderFocus(page, locator) {
  const style = await locator.evaluate((element) => {
    const rgb = (color) => color.match(/[\d.]+/g).map(Number);
    const foreground = rgb(getComputedStyle(element).outlineColor).slice(0, 3);
    const header = rgb(getComputedStyle(document.querySelector(".site-header")).backgroundColor);
    const body = rgb(getComputedStyle(document.body).backgroundColor);
    const alpha = header[3] ?? 1;
    return {
      foreground,
      background: header.slice(0, 3).map((value, i) => value * alpha + body[i] * (1 - alpha)),
      width: parseFloat(getComputedStyle(element).outlineWidth),
      hasFocus: element.matches(":focus-visible"),
    };
  });
  assert.ok(style.hasFocus, "keyboard focus should be visible");
  assert.ok(style.width >= 2, "focus indicator should have visible thickness");
  const [low, high] = [luminance(style.foreground), luminance(style.background)].sort((a, b) => a - b);
  assert.ok((high + 0.05) / (low + 0.05) >= 3, "focus contrast must be at least 3:1");
}

async function assertNewTab(link) {
  assert.equal(await link.getAttribute("target"), "_blank");
  assert.ok((await link.getAttribute("rel")).split(/\s+/).includes("noopener"));
  assert.ok((await link.getAttribute("aria-describedby")).split(/\s+/).includes("sc-link-new-tab-hint"));
  assert.equal(await link.getAttribute("data-opens-new-tab"), "");
}

test("representative external labels have one generated cue and header focus passes contrast", async () => {
  await withPage({ width: 1363, height: 936 }, async (page) => {
    for (const path of ["/states/massachusetts", "/states/arizona", "/states/florida", "/states/michigan", "/states/maine", "/guides", "/federal-resources", "/updates", "/companies/sunrun/ethics-compliance", "/cases/titan-solar-power", "/cases/freedom-forever", "/research/sunrun-25-year-solar-contracts"]) {
      await open(page, path);
      const links = await page.locator("main a[data-opens-new-tab]").evaluateAll((anchors) => anchors.map((a) => ({
        label: a.textContent.trim(),
        icon: getComputedStyle(a, "::after").maskImage,
        target: a.target,
      })));
      assert.ok(links.length > 0, path + " should contain sources");
      for (const link of links) {
        assert.ok(!link.label.includes("↗"), path + " duplicate external arrow: " + link.label);
        assert.notEqual(link.icon, "none", path + " missing generated icon");
        assert.equal(link.target, "_blank");
      }
    }
    await page.locator(".site-header-desktop a").first().press("Shift+Tab");
    await assertHeaderFocus(page, page.locator(".site-header-brand"));
  });
});

test("mobile disclosure opens, restores focus, closes on outside interaction and navigates in the same tab", async () => {
  for (const width of [320, 390, 950]) {
    await withPage({ width, height: 844 }, async (page, context) => {
      await open(page, "/");
      const menu = page.locator(".site-header-mobile");
      const summary = menu.locator("summary");
      const nav = menu.locator("nav");
      assert.equal(await summary.isVisible(), true, "mobile menu missing at " + width);
      assert.equal(await page.locator(".site-header-desktop").isVisible(), false);
      await summary.click();
      assert.equal(await menu.evaluate((el) => el.open), true);
      const box = await nav.boundingBox();
      assert.ok(box && box.x >= 0 && box.x + box.width <= width + 1, "menu clipped at " + width);
      const states = nav.getByRole("link", { name: "States", exact: true });
      assert.ok((await states.boundingBox()).height >= 44, "mobile link too small");
      await states.press("Escape");
      assert.equal(await menu.evaluate((el) => el.open), false);
      assert.ok(await summary.evaluate((el) => document.activeElement === el), "Escape must return focus");
      await assertHeaderFocus(page, summary);
      await summary.click();
      // The open menu overlaps the hero heading on narrow screens. Select an
      // actual non-interactive point outside the disclosure, not a covered target.
      const outside = await page.evaluate(() => {
        const nav = document.querySelector(".site-header-mobile nav").getBoundingClientRect();
        for (let y = Math.ceil(nav.bottom) + 8; y < innerHeight; y += 12) {
          for (let x = 12; x < innerWidth; x += 16) {
            const element = document.elementFromPoint(x, y);
            if (element?.closest("main") && !element.closest("a, button, input, select, textarea, label, summary")) return { x, y };
          }
        }
        return null;
      });
      assert.ok(outside, "a visible outside-click target is required at " + width);
      await page.mouse.click(outside.x, outside.y);
      assert.equal(await menu.evaluate((el) => el.open), false, "outside click should dismiss");
      await summary.click();
      await nav.getByRole("link", { name: "Search reporting" }).click();
      await page.waitForURL(base + "/search");
      assert.equal(context.pages().length, 1);
      assert.equal(await menu.evaluate((el) => el.open), false);
    });
  }
});

// A small, valid inline PDF, generated only inside this test.
function pdfFixture() {
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Contents 4 0 R >>",
    "<< /Length 0 >>\nstream\nendstream",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const [index, object] of objects.entries()) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += (index + 1) + " 0 obj\n" + object + "\nendobj\n";
  }
  const xref = Buffer.byteLength(pdf);
  pdf += "xref\n0 " + offsets.length + "\n0000000000 65535 f \n";
  for (const offset of offsets.slice(1)) pdf += String(offset).padStart(10, "0") + " 00000 n \n";
  pdf += "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
  return Buffer.from(pdf);
}

test("search results, reused state links, runtime document and native download links follow the policy", async () => {
  await withPage({ width: 1363, height: 936 }, async (page, context) => {
    await open(page, "/");
    await page.locator("#home-state-select").selectOption("MA");
    const stateLink = page.locator('.home-state-page-link[href="/states/massachusetts"]');
    await stateLink.waitFor();
    assert.equal(await stateLink.getAttribute("href"), "/states/massachusetts");
    assert.equal(await stateLink.getAttribute("target"), null);
    await stateLink.click();
    await page.waitForURL(base + "/states/massachusetts");
    assert.equal(context.pages().length, 1);

    await open(page, "/search");
    await page.locator("#story-query").fill("CT Sunrun settlement");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await page.waitForURL((url) => url.pathname === "/search" && url.searchParams.get("q") === "CT Sunrun settlement");
    const story = page.locator('main a[href="/cases/connecticut-attorney-general-sunrun-lawsuit"]').first();
    await story.waitFor();
    assert.equal(await story.getAttribute("target"), null);
    await story.click();
    await page.waitForURL(base + "/cases/connecticut-attorney-general-sunrun-lawsuit");
    assert.equal(context.pages().length, 1);

    await open(page, "/cases/sunrun-court-records");
    assert.equal(await page.locator("#court-sort").inputValue(), "newest");
    await page.locator("#court-sort").selectOption("az");
    await page.getByRole("button", { name: "Apply sort" }).click();
    await page.waitForURL(url => url.searchParams.get("sort") === "az");
    await page.locator("#court-query").fill("forged signature");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await page.waitForURL((url) => url.pathname === "/cases/sunrun-court-records" && url.searchParams.get("q") === "forged signature");
    assert.equal(await page.locator("#court-sort").inputValue(), "az");
    const source = page.locator('main a[href^="https://portal.ct.gov/"][data-opens-new-tab]').first();
    await source.waitFor({ state: "visible" });
    await assertNewTab(source);
    const externalUrl = await source.getAttribute("href");
    // Source availability is independent of our link policy. Use a controlled response
    // to verify new-tab navigation without depending on a government site's uptime.
    await context.route(externalUrl, (route) => route.fulfill({ contentType: "text/html", body: "<h1>External source fixture</h1>" }));
    const [external] = await Promise.all([context.waitForEvent("page"), source.click()]);
    await external.waitForURL(externalUrl);
    assert.equal(new URL(page.url()).searchParams.get("q"), "forged signature");
    await external.close();

    const pdfUrl = base + "/__browser_test__/sample.pdf";
    const fileUrl = base + "/llms.txt";
    await context.route(pdfUrl, (route) => route.fulfill({ contentType: "application/pdf", body: pdfFixture() }));
    // Insert real DOM anchors into the running application to exercise the observer
    // without shipping public test endpoints or test documents.
    await page.evaluate(() => {
      const container = document.createElement("section");
      container.id = "browser-test-links";
      const pdf = document.createElement("a");
      pdf.href = "/__browser_test__/sample.pdf#page=1";
      pdf.textContent = "Local PDF fixture";
      const download = document.createElement("a");
      download.href = "/llms.txt";
      download.download = "llms.txt";
      download.textContent = "Native download fixture";
      container.append(pdf, document.createTextNode(" "), download);
      document.querySelector("main").prepend(container);
    });
    const pdf = page.getByRole("link", { name: "Local PDF fixture" });
    await page.locator('#browser-test-links a[data-opens-new-tab]').waitFor();
    await assertNewTab(pdf);
    const [pdfTab] = await Promise.all([context.waitForEvent("page"), pdf.click()]);
    await pdfTab.waitForURL(pdfUrl + "#page=1");
    await pdfTab.close();
    // Downloads must use the real HTTP response, not a fulfilled route (which
    // can cancel a native Chromium download). Compare bytes to the public file.
    await context.unroute(externalUrl);
    await context.unroute(pdfUrl);
    const response = await page.request.get(fileUrl);
    assert.equal(response.status(), 200);
    const payload = await response.body();
    assert.ok(payload.length > 0, "expected a nonempty public file");
    const downloadLink = page.getByRole("link", { name: "Native download fixture" });
    assert.equal(await downloadLink.getAttribute("target"), null);
    assert.equal(await downloadLink.getAttribute("data-opens-new-tab"), null);
    const [download] = await Promise.all([page.waitForEvent("download"), downloadLink.click()]);
    assert.equal(download.suggestedFilename(), "llms.txt");
    assert.deepEqual(await readFile(await download.path()), payload);
    assert.equal(context.pages().length, 1, "download must not create an extra tab");
  });
});



test("court, agency and advertising records expose accessible source links", async () => {
  await withPage({ width: 390, height: 844 }, async (page) => {
    for (const [query,id] of [["TCN-964622","case-california-tcn-964622"],["2-2017-2803","ca-cslb-historical-citations"],["NAD","sunrun-nad-savings-claims"],["25VECV02844","case-california-25vecv02844"]]) {
      await open(page, "/cases/sunrun-court-records?q="+encodeURIComponent(query));
      const card=page.locator("#"+id);
      await card.waitFor();
      assert.equal(await card.locator("h3 a").getAttribute("target"),null);
      const sources=card.locator('a[href^="https://"]');
      assert.ok(await sources.count()>0);
      for (const link of await sources.all()) {
        await link.waitFor({state:"attached"});
        await assertNewTab(link);
        assert.notEqual(await link.evaluate(a=>getComputedStyle(a,"::after").maskImage),"none");
      }
    }
  });
});

test("EverBright report keeps the appeal anchor, source links and comparison usable", async () => {
  const report = "/research/everbright-sher-solar-lawsuit-arbitration";
  await withPage({ width: 390, height: 844 }, async (page, context) => {
    await open(page, "/updates");
    const appeal = page.locator(`main a[href="${report}#docket-status"]`);
    assert.equal(await appeal.getAttribute("target"), null);
    await appeal.click();
    await page.waitForURL(base + report + "#docket-status");
    await page.locator("#docket-status a[data-opens-new-tab]").first().waitFor();
    assert.equal(context.pages().length, 1);
    assert.match(await page.locator("#docket-status").innerText(), /Ninth Circuit/);

    const sources = page.locator('main a[href^="https://www.govinfo.gov/"], main a[href^="https://law.justia.com/"], main a[href^="https://ecf.caed.uscourts.gov/"]');
    const links = await sources.evaluateAll(nodes => nodes.map(node => node.href));
    assert.equal(new Set(links).size, 7, "four records and three PDF page references");
    for (const link of await sources.all()) await assertNewTab(link);
    for (const link of await page.locator('main a[href^="/"]').all()) {
      assert.equal(await link.getAttribute("target"), null);
    }

    const table = page.getByRole("table", { name: "How the two EverBright cases compare" });
    await table.waitFor();
    assert.equal(await table.getByRole("columnheader").count(), 2);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      const section = page.locator("#docket-status");
      await section.evaluate(el => el.scrollIntoView({ block: "start", behavior: "instant" }));
      const heading = await section.locator("h2").boundingBox();
      const header = await page.locator(".site-header").boundingBox();
      assert.ok(heading && header && heading.y >= header.y + header.height && heading.y < 844, "appeal heading hidden at " + width);
      const bounds = await table.boundingBox();
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width + 1, "comparison clipped at " + width);
      assert.ok(await table.evaluate(el => [...el.querySelectorAll("th,td")].every(cell => cell.scrollWidth <= cell.clientWidth + 1)));
    }
  });
});

test("Massachusetts solar links open the right topic even after filtering", async () => {
  await withPage({ width: 390, height: 844 }, async (page) => {
    const route = "/research/massachusetts-solar-contract-protections";
    await open(page, route + "#item-083");
    await page.locator("#item-083").waitFor({ state: "visible" });
    const filters = page.locator(".solar-filters");
    await filters.getByRole("searchbox").fill("059");
    await page.locator("#item-059").waitFor({ state: "visible" });
    assert.equal(await page.locator(".solar-item:visible").count(), 1);
    await page.locator('#findings a[href="#item-083"]').click();
    await page.locator("#item-083").waitFor({ state: "visible" });
    assert.equal(await filters.getByRole("searchbox").inputValue(), "");
    await assertNewTab(page.locator("#item-083 .solar-refs a").first());
    assert.equal(await page.locator(".solar-item").count(), 95);
  });
});
