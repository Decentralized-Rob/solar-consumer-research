import { researchStories } from "./research-stories";
import { courtRecordsPath, courtRecordsTitle, courtRecordsUpdated } from "./sunrun-court-records";

export type PublicationKind = "research" | "company" | "bankruptcy" | "case";
export type SitemapChangeFrequency = "daily" | "weekly" | "monthly" | "yearly";
export type PreferredSourceMode = "shared" | "embedded";

export type PublishedDestination = {
  id: string;
  href: string;
  title: string;
  kind: PublicationKind;
  published: boolean;
  preferredSource?: PreferredSourceMode;
  menuLabel?: string;
  researchMenuOrder?: number;
  trackerLabel?: string;
  showInTrackerDiscovery?: boolean;
  sitemap?: {
    lastModified: string;
    changeFrequency: SitemapChangeFrequency;
    priority: number;
  };
};

const solarSalesFinancingStory = researchStories.find(
  (story) => story.id === "solar-sales-financing-after-complaint",
);

if (!solarSalesFinancingStory) {
  throw new Error("Missing solar-sales-financing-after-complaint research story");
}

export const sunrunHub = {
  href: "/companies/sunrun",
  title: "Sunrun Lawsuits, Class Actions and Settlements",
  dateModified: "2026-12-26",
};

export const latestSunrunResearchDate = researchStories
  .filter((story) => story.companies.some((name) => name.toLowerCase() === "sunrun"))
  .reduce(
    (latest, story) => story.dateModified > latest ? story.dateModified : latest,
    sunrunHub.dateModified,
  );

export const publishedDestinations: PublishedDestination[] = [
  { id: "sunrun-court-records", href: courtRecordsPath, title: courtRecordsTitle, kind: "case", published: true, sitemap: { lastModified: courtRecordsUpdated, changeFrequency: "weekly", priority: 0.85 } },
  {
    id: solarSalesFinancingStory.id,
    href: solarSalesFinancingStory.href,
    title: solarSalesFinancingStory.title,
    kind: "research",
    published: true,
    preferredSource: "shared",
    menuLabel: "Solar Sales & Financing",
    researchMenuOrder: 10,
  },
  {
    id: "sunrun",
    href: sunrunHub.href,
    title: sunrunHub.title,
    kind: "company",
    published: true,
    preferredSource: "shared",
    menuLabel: "Sunrun Research",
    researchMenuOrder: 5,
    trackerLabel: sunrunHub.title,
    showInTrackerDiscovery: true,
    sitemap: {
      lastModified: latestSunrunResearchDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  {
    id: "sunrun-ethics-compliance",
    href: "/companies/sunrun/ethics-compliance",
    title: "Sunrun ethics and compliance research",
    kind: "research",
    published: true,
    preferredSource: "shared",
    trackerLabel: "Sunrun ethics & compliance: AllVoices, policies, leadership and reporting guide",
    showInTrackerDiscovery: true,
    sitemap: {
      lastModified: "2026-12-26",
      changeFrequency: "weekly",
      priority: 0.95,
    },
  },
  {
    id: "freedom-forever",
    href: "/cases/freedom-forever",
    title: "Freedom Forever bankruptcy and customer help",
    kind: "bankruptcy",
    published: true,
    preferredSource: "embedded",
    menuLabel: "Freedom Forever Bankruptcy",
    researchMenuOrder: 30,
    trackerLabel: "Freedom Forever bankruptcy, Chapter 7 and customer-help tracker",
    showInTrackerDiscovery: true,
    sitemap: {
      lastModified: "2026-12-27",
      changeFrequency: "daily",
      priority: 0.95,
    },
  },
  {
    id: "titan-solar-power",
    href: "/cases/titan-solar-power",
    title: "Titan Solar Power bankruptcy, closure and customer help",
    kind: "bankruptcy",
    published: true,
    preferredSource: "shared",
    menuLabel: "Titan Solar Power Bankruptcy",
    researchMenuOrder: 40,
    trackerLabel: "Titan Solar Power bankruptcy, closure and customer-help tracker",
    showInTrackerDiscovery: true,
    sitemap: {
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  {
    id: "connecticut-ag-sunrun",
    href: "/cases/connecticut-attorney-general-sunrun-lawsuit",
    title: "Connecticut Sunrun settlement and continuing Bright Planet case",
    kind: "case",
    published: true,
    preferredSource: "shared",
    trackerLabel: "Connecticut Sunrun settlement, contract-fraud relief and continuing Bright Planet case",
    showInTrackerDiscovery: true,
    sitemap: {
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
];

function validatePublishedDestinations() {
  const ids = new Set<string>();
  const hrefs = new Set<string>();
  const menuOrders = new Set<number>();

  for (const item of publishedDestinations) {
    if (ids.has(item.id)) throw new Error(`Duplicate published destination id: ${item.id}`);
    if (hrefs.has(item.href)) throw new Error(`Duplicate published destination href: ${item.href}`);
    if (!item.href.startsWith("/")) throw new Error(`Published destination must use an internal path: ${item.href}`);

    ids.add(item.id);
    hrefs.add(item.href);

    const hasMenuLabel = Boolean(item.menuLabel);
    const hasMenuOrder = item.researchMenuOrder !== undefined;
    if (hasMenuLabel !== hasMenuOrder) {
      throw new Error(`Research menu destination needs both label and order: ${item.id}`);
    }
    if (item.researchMenuOrder !== undefined) {
      if (menuOrders.has(item.researchMenuOrder)) {
        throw new Error(`Duplicate Research menu order: ${item.researchMenuOrder}`);
      }
      menuOrders.add(item.researchMenuOrder);
    }

    if (item.showInTrackerDiscovery && !item.trackerLabel) {
      throw new Error(`Tracker discovery destination needs a label: ${item.id}`);
    }
    if (item.sitemap && (item.sitemap.priority < 0 || item.sitemap.priority > 1)) {
      throw new Error(`Invalid sitemap priority for ${item.id}`);
    }
  }
}

validatePublishedDestinations();

export function getResearchMenuItems() {
  return publishedDestinations
    .filter(
      (item) =>
        item.published && item.menuLabel && item.researchMenuOrder !== undefined,
    )
    .sort((a, b) => a.researchMenuOrder! - b.researchMenuOrder!)
    .map((item) => ({ href: item.href, label: item.menuLabel! }));
}

export function getTrackerDiscoveryItems() {
  return publishedDestinations
    .filter(
      (item) =>
        item.published && item.showInTrackerDiscovery && item.trackerLabel,
    )
    .map((item) => ({ href: item.href, label: item.trackerLabel! }));
}

export function getSharedPreferredSourcePaths() {
  return publishedDestinations
    .filter((item) => item.published && item.preferredSource === "shared")
    .map((item) => item.href);
}

export function getPublicationSitemapEntries() {
  return publishedDestinations
    .filter((item) => item.published && item.sitemap)
    .map((item) => ({ href: item.href, ...item.sitemap! }));
}
