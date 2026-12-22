import Link from "next/link";
import { InfoPage } from "../../components/info-page";
import { guides as fallbackGuides } from "../../lib/content";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import type { Guide } from "../../lib/types";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Guides | Solar Consumer Research",
  description: "Source-based guides for organizing solar records and using published consumer complaint procedures.",
  alternates: { canonical: "/guides" },
  openGraph: { url: "/guides" },
};

const standaloneGuideHrefById: Record<string, string> = {
  "organize-record": "/guides/solar-complaint-record-checklist",
  "ma-ago-complaint-guide": "/guides/massachusetts-solar-complaint",
  "ma-30-day-information": "/guides/massachusetts-30-day-demand-letter",
};

async function loadGuides(): Promise<Guide[]> {
  try {
    const { data, error } = await createSupabaseServerClient()
      .from("guides")
      .select("slug,state_code,title,summary,time_label,source_title,source_url,last_verified_at,sort_order,guide_steps(id,step_order,title,detail)")
      .eq("status", "published")
      .or("state_code.is.null,state_code.eq.MA")
      .order("sort_order", { ascending: true })
      .order("step_order", { referencedTable: "guide_steps", ascending: true });
    if (error || !data) return fallbackGuides;
    return data.map((item) => ({
      id: item.slug,
      stateCode: item.state_code,
      title: item.title,
      summary: item.summary,
      timeLabel: item.time_label,
      steps: item.guide_steps.map((step) => ({ title: step.title, detail: step.detail })),
      sourceTitle: item.source_title,
      sourceUrl: item.source_url,
      lastVerified: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${item.last_verified_at}T00:00:00Z`)),
    }));
  } catch {
    return fallbackGuides;
  }
}

export default async function GuidesPage() {
  const items = await loadGuides();
  return (
    <InfoPage
      eyebrow="Step-by-step guides"
      title="Plain instructions, tied to sources."
      lede="These guides summarize published procedures. They do not assess individual situations, recommend claims, or predict outcomes."
    >
      <div className="guide-page-list">
        <section className="guide-page-item">
          <h2><Link href="/research/sunrun-complaints-what-to-check">How to file a complaint against Sunrun</Link></h2>
          <p>Find Sunrun customer service, the BBB complaint form and your state consumer office. See a sample billing complaint.</p>
        </section>
        <section className="guide-page-item">
          <h2>Selling a house with leased solar panels</h2>
          <p>Compare transfer, system purchase and service prepayment. Check buyer objections, roof costs, title filings and closing paperwork.</p>
          <p><Link href="/guides/selling-house-leased-solar-panels">Selling with leased solar: buyout or transfer? →</Link></p>
        </section>
        <section className="guide-page-item">
          <h2>Massachusetts Sunrun complaints</h2>
          <p>Find official complaint routes and the contract, production and permit records to gather for a Sunrun dispute.</p>
          <p><Link href="/guides/massachusetts-sunrun-complaint">Open the Massachusetts Sunrun complaint center →</Link></p>
        </section>
        {items.map((guide, index) => {
          const standaloneHref = standaloneGuideHrefById[guide.id];
          return (
            <section className="guide-page-item" id={`guide-${guide.id}`} key={guide.id}>
              <div className="library-meta"><span>{String(index + 1).padStart(2, "0")}</span><span>{guide.timeLabel}</span></div>
              <h2>{guide.title}</h2>
              <p>{guide.summary}</p>
              {standaloneHref ? <p><Link href={standaloneHref}>Read the full source-backed guide →</Link></p> : null}
              <ol>
                {guide.steps.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}
              </ol>
              <div className="guide-page-source"><span>Verified {guide.lastVerified}</span><a href={guide.sourceUrl} target="_blank" rel="noreferrer">{guide.sourceTitle}</a></div>
            </section>
          );
        })}
      </div>
    </InfoPage>
  );
}
