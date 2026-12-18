import assert from "node:assert/strict";
import test from "node:test";

const productTitle = /<title>Sunrun Complaints, Lawsuits, and Court Records \| Solar Consumer Research<\/title>/i;
const productDescription =
  /<meta(?=[^>]*\bname=["']description["'])(?=[^>]*\bcontent=["']Sunrun court records, lawsuits, and settlements\. Find out where to file a complaint and which records to gather\.["'])[^>]*>/i;
const featuredResearchTitle = /Solar Sales, Financing and What Happens After a Complaint/i;

function latestResearchStoryLinks(html) {
  const start = html.indexOf('aria-label="Latest stories"');
  assert.ok(start >= 0, "latest research section should render");
  const end = html.indexOf('id="start"', start);
  assert.ok(end > start, "latest research section should end before the state finder");
  const section = html.slice(start, end);
  return [...new Set([...section.matchAll(/href=["'](\/research\/[^"'#?]+)["']/gi)].map((match) => match[1]))];
}

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const ctx = {
  waitUntil() {},
  passThroughOnException() {},
};

test("renders product metadata and the latest research homepage", async () => {
  const worker = await loadWorker();

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, productTitle);
  assert.match(html, productDescription);
  assert.match(html, /<meta property="og:title" content="Sunrun Complaints, Lawsuits, and Court Records \| Solar Consumer Research"/);
  assert.match(html, /<meta property="og:description" content="Sunrun court records, lawsuits, and settlements\. Find out where to file a complaint and which records to gather\."/);
  assert.match(html, /<meta property="og:type" content="website"/);
  assert.match(html, /Latest stories/i);
  assert.match(html, /href="\/cases\/sunrun-court-records"/i);
  assert.match(html, /href="\/lawsuits-settlements"/i);
  assert.match(html, /href="\/search"/i);
  const latestLinks = latestResearchStoryLinks(html);
  assert.ok(latestLinks.length >= 1, "homepage should link to recent research");
});

test("serves canonical robots and sitemap files", async () => {
  const worker = await loadWorker();
  const robotsResponse = await worker.fetch(new Request("http://localhost/robots.txt"), env, ctx);
  const sitemapResponse = await worker.fetch(new Request("http://localhost/sitemap.xml"), env, ctx);

  assert.equal(robotsResponse.status, 200);
  assert.equal(sitemapResponse.status, 200);

  const robots = await robotsResponse.text();
  const sitemap = await sitemapResponse.text();

  assert.match(robots, /Sitemap: https:\/\/solarcomplaint\.com\/sitemap\.xml/);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/research<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/research\/solar-sales-financing-after-complaint<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/companies\/sunrun<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/states\/massachusetts<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/federal-resources<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/states\/new-york<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/guides\/massachusetts-solar-complaint<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/guides\/massachusetts-30-day-demand-letter<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/guides\/solar-complaint-record-checklist<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/solarcomplaint\.com\/resources<\/loc>[\s\S]*?<lastmod>2026-09-07/i);
  assert.doesNotMatch(`${robots}\n${sitemap}`, /solar-resource-mvp\.rbeland21\.chatgpt\.site/);
});

test("indexes verified state complaint and litigation pages", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/states/new-york", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /File a New York goods or services complaint/i);
  assert.match(html, /New York sues Attyx and solar lenders/i);
  assert.match(html, /Source dated[\s\S]*Mar 17, 2026/i);
  assert.doesNotMatch(html, /Verified Aug 21, 2026/i);
  assert.match(html, /application\/ld\+json/i);
});

test("cross-links the Texas source directory to related research", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/states/texas", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  const complaintIndex = html.indexOf('id="consumer-protection"');
  const enforcementIndex = html.indexOf('id="current-enforcement-sources"');
  const relatedResearchIndex = html.indexOf('id="related-research"');
  const lawsuitIndex = html.indexOf('id="solar-case"');

  assert.ok(complaintIndex >= 0);
  assert.ok(enforcementIndex > complaintIndex);
  assert.ok(relatedResearchIndex > enforcementIndex);
  assert.ok(lawsuitIndex > relatedResearchIndex);
  assert.doesNotMatch(html, /DSIRE/i);
  assert.match(html, /File a Texas consumer complaint/i);
  assert.match(html, /Texas Attorney General residential solar investigation involving Sunrun/i);
  assert.match(html, featuredResearchTitle);
  assert.match(html, /href=["']\/research\/solar-sales-financing-after-complaint["']/i);
});

test("renders the featured research article with canonical metadata, article schema, and primary sources", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/research/solar-sales-financing-after-complaint", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, featuredResearchTitle);
  assert.match(html, /rel=["']canonical["'][^>]*href=["']https:\/\/solarcomplaint\.com\/research\/solar-sales-financing-after-complaint["']/i);
  assert.match(html, /"@type":"Article"/i);
  assert.match(html, /"@type":"BreadcrumbList"/i);
  assert.match(html, /Michigan Attorney General complaint against Climax Solar/i);
  assert.match(html, /Texas Attorney General residential solar investigation involving Sunrun/i);
  assert.match(html, /Arizona stipulated consent agreement with Sunrun and Vivint Solar/i);
  assert.match(html, /1,689 Climax-originated/i);
  assert.match(html, /\$81\.26 million/i);
  assert.match(html, /\$600,000 to civil penalties/i);
  assert.match(html, /response within two business days/i);
  assert.match(html, /href=["']\/states\/michigan["']/i);
  assert.match(html, /href=["']\/states\/texas["']/i);
  assert.match(html, /href=["']\/states\/arizona["']/i);
  assert.match(html, /href=["']\/companies\/sunrun["']/i);
  assert.doesNotMatch(html, /noindex/i);
});

test("renders the research hub as an indexable collection", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/research", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1[^>]*>Solar Contract Research and Customer Complaints<\/h1>/i);
  assert.match(html, featuredResearchTitle);
  assert.match(html, /"@type":"CollectionPage"/i);
  assert.match(html, /href=["']\/companies\/sunrun["']/i);
  assert.doesNotMatch(html, /noindex/i);
});

test("renders a Sunrun company hub that keeps enforcement statuses distinct", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/companies/sunrun", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Sunrun Lawsuits, Class Actions and Settlements/i);
  assert.match(html, /Texas residential solar investigation involving Sunrun/i);
  assert.match(html, /Arizona settlement with Sunrun and Vivint Solar/i);
  assert.match(html, /Connecticut Sunrun settlement: contract-fraud claims and consumer relief/i);
  assert.match(html, /Attorney general investigation/i);
  assert.match(html, /Is there a Sunrun class action I can join/i);
  assert.match(html, /rel="canonical" href="https:\/\/solarcomplaint\.com\/companies\/sunrun"/i);
  assert.ok(html.indexOf('id="sunrun-settlements-title"') < html.indexOf('id="sunrun-research-title"'));
  assert.match(html, /id="sunrun-contract"/i);
  assert.match(html, /id="sunrun-complaint-help"/i);
  assert.match(html, featuredResearchTitle);
  assert.match(html, /href=["']\/states\/arizona["']/i);
  assert.match(html, /"@type":"CollectionPage"/i);
  assert.doesNotMatch(html, /noindex/i);
});

test("renders Arizona as a source-backed hub with legal boundary and internal links", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/states/arizona", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Arizona Solar Complaints: Sunrun Settlement/i);
  assert.match(html, /What is happening in Arizona/i);
  assert.match(html, /What the Arizona Sunrun settlement actually requires/i);
  assert.match(html, /creates no private right of action/i);
  assert.match(html, /does not limit private parties[^<]*other remedies under applicable law/i);
  assert.match(html, /href=["']\/companies\/sunrun["']/i);
  assert.match(html, /href=["']\/research\/solar-sales-financing-after-complaint["']/i);
  assert.match(html, /href=["']\/cases\/titan-solar-power["']/i);
  assert.match(html, /href=["']\/cases\/titan-solar-power\/warranty-after-bankruptcy["']/i);
  assert.match(html, /href=["']\/guides["']/i);
  assert.match(html, /href=["']\/resources["']/i);
  assert.match(html, /href=["']\/research["']/i);
  assert.doesNotMatch(html, /noindex/i);
});

test("cross-links the Titan tracker back to Arizona resources", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/cases/titan-solar-power", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href=["']\/states\/arizona["']/i);
  assert.match(html, /Arizona solar complaint and consumer resources/i);
});

test("renders standalone consumer guides with canonical metadata and structured data", async () => {
  const worker = await loadWorker();
  const guidePaths = [
    "/guides/massachusetts-solar-complaint",
    "/guides/massachusetts-30-day-demand-letter",
    "/guides/solar-complaint-record-checklist",
  ];

  for (const path of guidePaths) {
    const response = await worker.fetch(
      new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
      env,
      ctx,
    );
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const escapedPath = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(html, new RegExp(`rel=["']canonical["'][^>]*href=["']https:\\/\\/solarcomplaint\\.com${escapedPath}["']`, "i"));
    assert.match(html, /"@type":"Article"/i);
    assert.match(html, /"@type":"BreadcrumbList"/i);
    assert.doesNotMatch(html, /noindex/i);
  }
});

test("links the guide index to the new standalone pages", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(
    new Request("http://localhost/guides", { headers: { accept: "text/html" } }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href=["']\/guides\/massachusetts-solar-complaint["']/i);
  assert.match(html, /href=["']\/guides\/massachusetts-30-day-demand-letter["']/i);
  assert.match(html, /href=["']\/guides\/solar-complaint-record-checklist["']/i);
});

test("serves the federal resource page", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(new Request("http://localhost/federal-resources", { headers: { accept: "text/html" } }), env, ctx);

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Federal Solar Complaint and Consumer Resources<\/title>/i);
  assert.match(html, /Consumer Financial Protection Bureau/i);
  assert.match(html, /Federal Trade Commission/i);
});
