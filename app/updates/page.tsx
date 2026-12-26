import Link from "next/link";
import { InfoPage } from "../../components/info-page";
import { RecentlyUpdatedResearch } from "../../components/recently-updated-research";
import { updates as fallbackUpdates } from "../../lib/content";
import { getTrackerDiscoveryItems } from "../../lib/published-destinations";
import { featuredResearchStory } from "../../lib/research-stories";
import { getLatestEditorialStories } from "../../lib/editorial-directory";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import type { Update } from "../../lib/types";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Solar Lawsuit Updates and State Settlements",
  description: "Follow the EverBright arbitration appeal and Connecticut Sunrun settlement. Search Sunrun court filings and find state enforcement notices.",
  alternates: { canonical: "/updates" },
  openGraph: {
    title: "Solar Lawsuit Updates and State Settlements",
    description: "Follow the EverBright arbitration appeal and Connecticut Sunrun settlement. Search Sunrun court filings and find state enforcement notices.",
    url: "/updates",
    type: "website",
  },
};

async function loadUpdates(): Promise<Update[]> {
  try {
    const { data, error } = await createSupabaseServerClient()
      .from("updates")
      .select("id,state_code,title,summary,url,source_published_at,last_verified_at,published_at,source_domains!inner(publisher_name)")
      .eq("status", "published")
      .or("state_code.is.null,state_code.eq.MA")
      .order("published_at", { ascending: false });
    if (error || !data) return fallbackUpdates;
    return data.map((item) => ({
      id: item.id,
      stateCode: item.state_code,
      title: item.title,
      summary: item.summary,
      publisher: item.source_domains.publisher_name,
      publishedAt: item.source_published_at
        ? `Published ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${item.source_published_at}T00:00:00Z`))}`
        : `Verified ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${item.last_verified_at}T00:00:00Z`))}`,
      url: item.url,
    }));
  } catch {
    return fallbackUpdates;
  }
}

export default async function UpdatesPage() {
  const items = await loadUpdates();
  const companyCaseTrackers = getTrackerDiscoveryItems();

  return (
    <InfoPage
      eyebrow="News and updates"
      title="Solar Lawsuit Updates and State Settlements"
      lede="Find court decisions and settlement terms by company. The latest reporting and official notices appear below."
    >
      <section className="info-section" aria-labelledby="case-updates">
        <h2 id="case-updates">Cases to follow</h2>
        <p><Link href="/research/everbright-sher-solar-lawsuit-arbitration">Sher v. EverBright</Link> · Read the California arbitration rulings and <Link href="/research/everbright-sher-solar-lawsuit-arbitration#docket-status">follow the November appeal</Link>.</p>
        <p><Link href="/companies/sunrun">Sunrun lawsuits and settlements</Link> · Check the <Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">Connecticut settlement terms</Link> or <Link href="/cases/sunrun-court-records">search court filings by case or state</Link>.</p>
      </section>
      <RecentlyUpdatedResearch />
      <section className="info-section" aria-labelledby="latest-reporting-title">
        <h2 id="latest-reporting-title">Latest SolarComplaint reporting</h2>
        <p>New investigations and case reporting appear here independently of the official-source updates below. <Link href="/stories">See all latest stories</Link>.</p>
        {getLatestEditorialStories(6).map(story => (
          <p key={story.href}><time dateTime={story.date}>{story.date}</time> · <Link href={story.href}>{story.title}</Link></p>
        ))}
      </section>
      <section className="info-section" aria-labelledby="company-case-trackers-title">
        <h2 id="company-case-trackers-title">Company and case trackers</h2>
        {companyCaseTrackers.map((item) => (
          <p key={item.href}><Link href={item.href}>{item.label} →</Link></p>
        ))}
      </section>

      <section className="info-section" aria-labelledby="state-research-hubs-title">
        <h2 id="state-research-hubs-title">State research hubs</h2>
        <p><Link href="/states/connecticut">Connecticut solar complaint and consumer resources →</Link></p>
        <p><Link href="/states/massachusetts">Massachusetts solar complaint, litigation and consumer resources →</Link></p>
        <p><Link href="/states/florida">Florida Sunrun roof dispute and consumer resources →</Link></p>
        <p><Link href="/states/texas">Texas residential-solar investigation and consumer resources →</Link></p>
        <p><Link href="/states/arizona">Arizona Sunrun settlement and consumer resources →</Link></p>
      </section>

      <section className="info-section" aria-labelledby="featured-research-title">
        <h2 id="featured-research-title">Featured research</h2>
        <p><Link href={featuredResearchStory.href}>{featuredResearchStory.title} →</Link></p>
        <p>{featuredResearchStory.deck}</p>
        <p><Link href="/cases/freedom-forever/what-happened">What happened to Freedom Forever? 2026 bankruptcy timeline →</Link></p>
        <p><Link href="/research/solar-sales-financing-after-complaint">Solar Sales, Financing and What Happens After a Complaint →</Link></p>
        <p><Link href="/research">Browse all source-backed solar consumer research →</Link></p>
      </section>

      <section className="info-section" aria-labelledby="latest-updates-title">
        <h2 id="latest-updates-title">Official-source updates archive</h2>
        <div className="updates-page-list">
          {items.map((item) => (
            <a className="updates-page-row" href={item.url} target="_blank" rel="noreferrer" key={item.id}>
              <span>{item.publishedAt}</span>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
              <small>{item.publisher}</small>
            </a>
          ))}
        </div>
      </section>
    </InfoPage>
  );
}
