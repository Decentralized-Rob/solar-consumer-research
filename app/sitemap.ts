import type { MetadataRoute } from "next";
import { stateSlug, states } from "../lib/content";
import { getPublicationSitemapEntries } from "../lib/published-destinations";
import { getLatestResearchModifiedDate, getResearchStoriesForState, researchStories } from "../lib/research-stories";
import { caseGuides, guidePath } from "../lib/sunrun-case-guides";
import { getLatestEditorialStories } from "../lib/editorial-directory";
import { titanStateBankruptcyByCode } from "../lib/titan-state-research";

const baseUrl = "https://solarcomplaint.com";
const stateLastModifiedByCode: Record<string, string> = {
  CT: "2026-10-12",
  MI: "2026-09-05",
  ME: "2026-08-29",
  ...Object.fromEntries(Object.keys(titanStateBankruptcyByCode).map((code) => [code, "2026-08-28"])),
  MA: "2026-09-18",
  TX: "2026-09-07",
  AZ: "2026-08-29",
  FL: "2026-09-06",
};

const goodLeapPages = [
  { path: "/goodleap", changeFrequency: "weekly" as const, priority: 0.95 },
  { path: "/goodleap/states", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/goodleap/states/minnesota", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/goodleap/states/virginia", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/goodleap/resources", changeFrequency: "monthly" as const, priority: 0.85 },
].map((item) => ({
  url: `${baseUrl}${item.path}`,
  lastModified: new Date("2026-09-16"),
  changeFrequency: item.changeFrequency,
  priority: item.priority,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  // Both feeds display stories in publication order, independent of court data edits.
  const latestPublication = getLatestEditorialStories(1)[0].date;
  const updatesPageEdited = getLatestResearchModifiedDate() > "2026-12-26" ? getLatestResearchModifiedDate() : "2026-12-26";
  const statePages = states.filter((state) => state.available).map((state) => {
    const reviewedDate = stateLastModifiedByCode[state.code] ?? "2026-08-21";
    const newestRelatedStoryDate = getResearchStoriesForState(state.code).reduce(
      (latest, story) => story.dateModified > latest ? story.dateModified : latest,
      reviewedDate,
    );
    return {
      url: `${baseUrl}/states/${stateSlug(state.name)}`,
      lastModified: new Date(newestRelatedStoryDate),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    };
  });

  const researchPages = researchStories.map((story) => ({
    url: `${baseUrl}${story.href}`,
    lastModified: new Date(story.dateModified),
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const publicationPages = getPublicationSitemapEntries().map((item) => ({
    url: `${baseUrl}${item.href}`,
    lastModified: new Date(item.lastModified),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  return [
    ...caseGuides.map(({ slug }) => ({ url: baseUrl + guidePath(slug), ...(slug === "new-jersey" || slug === "2026" ? { lastModified: new Date("2026-12-26") } : {}) })),
    { url: baseUrl, lastModified: new Date(latestPublication), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/research`, lastModified: new Date(getLatestResearchModifiedDate()), changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/stories`, lastModified: new Date(getLatestResearchModifiedDate()), changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/lawsuits-settlements`, lastModified: new Date(getLatestResearchModifiedDate()), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/search`, lastModified: new Date("2026-11-19"), changeFrequency: "monthly", priority: 0.5 },
    ...researchPages,
    ...publicationPages,
    ...goodLeapPages,
    { url: `${baseUrl}/resources`, lastModified: new Date("2026-09-07"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/federal-resources`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/guides`, lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/guides/massachusetts-solar-complaint`, lastModified: new Date("2026-11-24"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/guides/massachusetts-sunrun-complaint`, lastModified: new Date("2026-11-24"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/guides/massachusetts-30-day-demand-letter`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/guides/selling-house-leased-solar-panels`, lastModified: new Date("2026-11-29"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/guides/solar-complaint-record-checklist`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/updates`, lastModified: new Date(latestPublication > updatesPageEdited ? latestPublication : updatesPageEdited), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date("2026-08-21"), changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/authors/jules-young`, lastModified: new Date(getLatestResearchModifiedDate()), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methodology`, lastModified: new Date("2026-12-26"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/technology`, lastModified: new Date("2026-08-23"), changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/corrections`, lastModified: new Date("2026-08-16"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: new Date("2026-08-16"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/disclaimer`, lastModified: new Date("2026-08-16"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/cases/titan-solar-power/customer-help`, lastModified: new Date("2026-08-28"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/cases/titan-solar-power/warranty-after-bankruptcy`, lastModified: new Date("2026-08-28"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/cases/freedom-forever/what-happened`, lastModified: new Date("2026-09-09"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/cases/freedom-forever/warning-signs`, lastModified: new Date("2026-09-13"), changeFrequency: "weekly", priority: 0.95 },
    ...statePages,
  ];
}
