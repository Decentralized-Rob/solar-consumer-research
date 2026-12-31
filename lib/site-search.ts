import { courtTopics, topicPath } from "./court-topics";
import { stateSlug, states } from "./content";
import { editorialStories } from "./editorial-directory";
import { publishedDestinations } from "./published-destinations";
import { researchStories } from "./research-stories";
import { caseGuides, guidePath } from "./sunrun-case-guides";

export type SiteSearchResult = {
  href: string;
  title: string;
  summary: string;
  section: string;
  date?: string;
  keywords?: string[];
};

const directoryPages: SiteSearchResult[] = [
  ...courtTopics.map(t => ({ href: topicPath(t.slug), title: t.title, section: "Lawsuits & settlements", summary: t.description, keywords: [t.label] })),
  { href: "/cases/sunrun-court-records", title: "Sunrun Legal Record: Search Court Cases", section: "Lawsuits & settlements", summary: "Search Sunrun court cases, docket numbers, rulings and settlements by state, issue and source type. Find filings on telemarketing texts, consent and discovery." },
  { href: "/companies/sunrun", title: "Sunrun lawsuits, settlements and research", section: "Company hub", summary: "Find Sunrun complaints, litigation, court filings and consumer research." },
  { href: "/goodleap", title: "GoodLeap solar financing investigations", section: "Company hub", summary: "GoodLeap loan cases, arbitration, attorney general actions and research." },
  { href: "/goodleap/states", title: "GoodLeap financing by state", section: "State research", summary: "GoodLeap lawsuits, solar loans and enforcement records by state." },
  { href: "/goodleap/resources", title: "GoodLeap consumer resources", section: "Consumer help", summary: "Official GoodLeap financing consumer protection resources." },
  { href: "/cases/titan-solar-power", title: "Titan Solar Power bankruptcy and customer tracker", section: "Bankruptcy tracker", summary: "Titan Solar Power closure, bankruptcy, acquisition, loans and warranties." },
  { href: "/cases/titan-solar-power/customer-help", title: "Titan Solar Power customer help", section: "Consumer help", summary: "Service, warranty, solar financing, home sales and unfinished installations." },
  { href: "/cases/titan-solar-power/warranty-after-bankruptcy", title: "Titan Solar Power warranty after bankruptcy", section: "Consumer help", summary: "Warranty coverage, manufacturer support and help after Titan closed." },
  { href: "/cases/freedom-forever", title: "Freedom Forever Chapter 7 bankruptcy", section: "Bankruptcy tracker", summary: "Freedom Forever Chapter 7, liquidation, customer help and updates." },
  { href: "/cases/freedom-forever/what-happened", title: "What happened to Freedom Forever?", section: "Bankruptcy reporting", summary: "Freedom Forever bankruptcy timeline and court record." },
  { href: "/cases/freedom-forever/warning-signs", title: "Freedom Forever bankruptcy warning signs", section: "Bankruptcy reporting", summary: "The public record preceding Freedom Forever's bankruptcy." },
  { href: "/guides", title: "Solar consumer help and guides", section: "Consumer help", summary: "Contracts, complaints, home improvement issues and official complaint resources." },
  { href: "/guides/massachusetts-solar-complaint", title: "How to file a solar complaint in Massachusetts", section: "Consumer help", summary: "Massachusetts Attorney General complaint process for Sunrun and other solar companies." },
  { href: "/guides/massachusetts-sunrun-complaint", title: "Massachusetts Sunrun complaint center", section: "Consumer help", summary: "Sunrun complaint filing routes in Massachusetts and the contract, production and permit records to gather." },
  { href: "/guides/massachusetts-30-day-demand-letter", title: "Massachusetts Chapter 93A 30-day demand letter", section: "Consumer help", summary: "Massachusetts consumer protection demand letters and solar disputes." },
  { href: "/guides/selling-house-leased-solar-panels", title: "Selling a House With Leased Solar Panels: Buyout or Transfer?", section: "Consumer help", summary: "Selling a home with a solar lease or PPA, buyer transfer, buyout, title filings, open permits and closing paperwork.", keywords: ["Sunrun", "UCC-1", "mortgage", "home sale"] },
  { href: "/goodleap/states/minnesota", title: "GoodLeap Minnesota Solar Loan Lawsuit", section: "State research", summary: "Minnesota Attorney General allegations involving solar loans and financing." },
  { href: "/goodleap/states/virginia", title: "GoodLeap Virginia Solar Financing Lawsuit", section: "State research", summary: "Virginia solar financing litigation and consumer research." },
  { href: "/guides/solar-complaint-record-checklist", title: "Solar complaint records checklist", section: "Consumer help", summary: "Documents and evidence to collect for a solar complaint." },
  { href: "/resources", title: "Solar consumer resources by state", section: "State resources", summary: "Browse solar consumer protection resources and complaint channels by state." },
  { href: "/federal-resources", title: "Federal solar consumer complaint resources", section: "Consumer help", summary: "Federal complaint channels, financing disputes and consumer fraud reporting." },
  { href: "/research", title: "SolarComplaint research archive", section: "Research", summary: "Browse original SolarComplaint investigative reporting and source documents." },
  { href: "/stories", title: "Latest SolarComplaint stories", section: "Latest stories", summary: "Chronological reporting, new investigations and settlement coverage." },
  { href: "/lawsuits-settlements", title: "Solar lawsuits and settlements", section: "Lawsuits & settlements", summary: "Sunrun settlement, state enforcement, court cases and consumer relief." },
  { href: "/updates", title: "Solar public record and news updates", section: "Updates", summary: "Recent SolarComplaint reporting and official-source updates." },
  ...states.filter(state => state.available).map(state => ({
    href: `/states/${stateSlug(state.name)}`,
    title: `${state.name} solar complaints and consumer resources`,
    section: "State resources",
    keywords: [state.code],
    summary: `Find ${state.name} Attorney General, solar consumer complaints, utility, contractor and public records resources.`,
  })),
];

const searchPages: SiteSearchResult[] = [
  ...editorialStories.map(story => ({
    href: story.href,
    title: story.title,
    summary: story.summary,
    section: story.section,
    date: story.date,
    keywords: [...story.companies, ...story.topics, ...story.stateCodes, ...states.filter(state => story.stateCodes.includes(state.code)).map(state => state.name), ...researchStories.filter(article => article.href === story.href).flatMap(article => [article.summary, article.seoTitle ?? "", article.seoDescription ?? ""])],
  })),
  ...caseGuides.map(guide => ({
    href: guidePath(guide.slug),
    title: guide.heading,
    summary: guide.description,
    section: "Lawsuits & settlements",
    keywords: [guide.title, guide.label, guide.question],
  })),
  ...directoryPages,
  ...publishedDestinations.filter(page => page.published).map(page => ({
    href: page.href, title: page.title, section: "Published research", summary: page.trackerLabel ?? page.title,
  })),
];

function normalize(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function searchSiteContent(query: string): SiteSearchResult[] {
  const phrase = normalize(query.slice(0, 120));
  const terms = [...new Set(phrase.split(/\s+/).filter(Boolean))];
  if (!terms.length || phrase.length < 2) return [];
  const matches = new Map<string, { page: SiteSearchResult; score: number }>();
  for (const page of searchPages) {
    const title = normalize(page.title);
    const summary = normalize(page.summary);
    const keywords = normalize((page.keywords ?? []).join(" "));
    const section = normalize(page.section);
    const includes = (field: string, term: string) => term.length <= 2
      ? field.split(" ").includes(term) : field.includes(term);
    if (!terms.every(term => [title, summary, keywords, section].some(field => includes(field, term)))) continue;
    const score = (title === phrase ? 100 : title.includes(phrase) ? 40 : 0)
      + terms.reduce((total, term) => total + (includes(title, term) ? 12 : 0)
        + (includes(keywords, term) ? 6 : 0) + (includes(summary, term) ? 3 : 0)
        + (includes(section, term) ? 1 : 0), 0);
    const existing = matches.get(page.href);
    if (!existing || score > existing.score) matches.set(page.href, { page, score });
  }
  return [...matches.values()].sort((a, b) => b.score - a.score
    || (b.page.date ?? "").localeCompare(a.page.date ?? "")
    || a.page.title.localeCompare(b.page.title)).map(match => match.page);
}
