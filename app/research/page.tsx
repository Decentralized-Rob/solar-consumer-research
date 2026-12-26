import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../../components/info-page";
import { RecentlyUpdatedResearch } from "../../components/recently-updated-research";
import { SunrunEthicsSpotlight } from "../../components/sunrun-ethics-spotlight";
import { getTrackerDiscoveryItems } from "../../lib/published-destinations";
import { getResearchStory, researchStories } from "../../lib/research-stories";

const canonicalUrl = "https://solarcomplaint.com/research";

export const metadata: Metadata = {
  title: "Solar Contract Research and Customer Complaints",
  description:
    "Compare Sunrun contract terms with customer complaints. Find production guarantees, transfer options and the court records behind disputed solar agreements.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Solar Contract Research and Customer Complaints",
    description: "Compare Sunrun contract terms with customer complaints. Find production guarantees, transfer options and the court records behind disputed solar agreements.",
    url: "/research",
    type: "website",
    images: [{ url: "https://solarcomplaint.com/og.png", width: 1200, height: 630, alt: "Solar Consumer Research" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Contract Research and Customer Complaints",
    description: "Compare Sunrun contract terms with customer complaints. Find production guarantees, transfer options and the court records behind disputed solar agreements.",
    images: ["https://solarcomplaint.com/og.png"],
  },
};

export default function ResearchPage() {
  const trackerItems = getTrackerDiscoveryItems();
  const spotlight = getResearchStory("everbright-sher-solar-lawsuit-arbitration");
  const otherStories = researchStories.filter(story => story !== spotlight);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#page`,
        name: "Solar Contract Research and Customer Complaints",
        description: "Compare Sunrun contract terms with customer complaints. Find production guarantees, transfer options and the court records behind disputed solar agreements.",
        url: canonicalUrl,
        isPartOf: { "@id": "https://solarcomplaint.com/#website" },
        publisher: { "@id": "https://solarcomplaint.com/#publisher" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: researchStories.map((story, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Article",
              headline: story.title,
              description: story.deck,
              datePublished: story.datePublished,
              dateModified: story.dateModified,
              url: `https://solarcomplaint.com${story.href}`,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://solarcomplaint.com/" },
          { "@type": "ListItem", position: 2, name: "Research", item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <InfoPage
        eyebrow="Solar Consumer Research"
        title="Solar Contract Research and Customer Complaints"
        lede="See what homeowners reported and compare their accounts with the contracts, court filings and agency records linked in each story."
      >
        <nav className="case-question-links" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">Research</span>
        </nav>

      <RecentlyUpdatedResearch />
        <section className="info-section" aria-labelledby="sunrun-contract-questions">
          <h2 id="sunrun-contract-questions">Questions about a Sunrun contract</h2>
          <p>If your panels produce less than expected, check <Link href="/research/sunrun-25-year-solar-contracts#guarantee">how the production guarantee works</Link> and <Link href="/research/sunrun-complaints-what-to-check">which bills and records to gather for a complaint</Link>.</p>
          <p>Selling your home? Compare <Link href="/research/sunrun-25-year-solar-contracts#transfer">transfer and purchase options</Link> with <Link href="/research/sunrun-25-year-solar-contracts#end">what happens when the lease ends</Link>.</p>
        </section>

        <section className="info-section case-notice">
          <strong>How this section works</strong>
          <p>
            Research stories connect the original government record to the relevant state and company pages. Lawsuits,
            investigations, settlements, and allegations are labeled separately. Source links remain available on the
            story itself and on the related resource pages.
          </p>
        </section>

        <section className="editorial-pinned" aria-label="Latest enforcement reporting">
          <p className="editorial-meta">Connecticut · Sunrun settlement</p>
          <h2><Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">Connecticut Sunrun Settlement: Verification Call, Disputed Lease and Consumer Relief</Link></h2>
          <p><Link href="/stories">Browse the latest reporting</Link></p>
        </section>
        {spotlight && (
          <section className="info-section" aria-labelledby="everbright-case-title">
            <h2 id="everbright-case-title"><Link href={spotlight.href}>{spotlight.title}</Link></h2>
            <p>{spotlight.deck}</p>
          </section>
        )}

        <SunrunEthicsSpotlight variant="feature" context="New company research" />

        <section className="info-section">
          <h2>GoodLeap solar financing research</h2>
          <p>
            Follow GoodLeap-specific court records, Attorney General actions, arbitration disputes, state research, and
            official consumer resources. The hub connects lender records to the broader state and installer research where
            the public record overlaps.
          </p>
          <p><Link href="/goodleap">Open the GoodLeap research hub →</Link></p>
        </section>

        <section className="state-source-section" aria-labelledby="featured-research-title">
          <div className="state-source-section-heading">
            <span>{String(otherStories.length).padStart(2, "0")} featured stor{otherStories.length === 1 ? "y" : "ies"}</span>
            <h2 id="featured-research-title">Featured research</h2>
          </div>
          <div className="state-source-grid">
            {otherStories.map((story) => (
              <article key={story.id}>
                <span>Source-backed analysis</span>
                <h3><Link href={story.href}>{story.title}</Link></h3>
                <p>{story.deck}</p>
                <small>Published <time dateTime={story.datePublished}>{story.publishedAt}</time>{story.dateModified > story.datePublished && <> · Updated <time dateTime={story.dateModified}>{story.dateModified}</time></>}{story.companies.length ? ` · ${story.companies.join(" · ")}` : ""}</small>
                <Link href={story.href}>Read the source-backed breakdown →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="info-section">
          <h2>Company and case trackers</h2>
          {trackerItems.map((item) => (
            <p key={item.href}><Link href={item.href}>{item.label} →</Link></p>
          ))}
        </section>

        <section className="info-section">
          <h2>Research standards</h2>
          <p>
            Solar Consumer Research prioritizes government records and primary documents, keeps procedural status clear,
            and separates source facts from analysis. Read the full <Link href="/methodology">research methodology</Link>{" "}
            or <Link href="/corrections">submit a correction</Link>.
          </p>
        </section>
      </InfoPage>
    </>
  );
}
