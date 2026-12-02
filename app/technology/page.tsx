import type { Metadata } from "next";
import { InfoPage } from "../../components/info-page";

export const metadata: Metadata = {
  title: "How SolarComplaint Is Built | Solar Consumer Research",
  description: "How this independent solar research site uses AI, reviews original records, and tests changes before publishing.",
  alternates: { canonical: "/technology" },
  openGraph: { url: "/technology" },
};

export default function TechnologyPage() {
  return (
    <InfoPage
      eyebrow="Technology and participation"
      title="How SolarComplaint is built"
      lede="SolarComplaint is an independent research site built and maintained with AI assistance. It is designed to help readers find solar consumer research and follow it back to the original records."
    >
      <section className="info-section">
        <h2>Where AI helps</h2>
        <p>AI helps write and test the site’s code, organize records, and flag leads for review. The findings stand on the records we cite. A person reviews the original source before a listing is published or materially updated.</p>
      </section>
      <section className="info-section">
        <h2>How changes go live</h2>
        <p>Changes go through GitHub pull requests, where they can be reviewed and tested before publishing. Cloudflare Workers serves the site. The pages are built with React using Vinext’s Next.js compatibility layer.</p>
      </section>
      <section className="info-section">
        <h2>Suggest a source</h2>
        <p>Email a public link that would make the site more useful. Suggestions are reviewed for relevance, source quality, and what the source supports. Emails are not published automatically.</p>
        <p><a href="mailto:contact@solarcomplaint.com">Email a source suggestion</a></p>
      </section>
    </InfoPage>
  );
}
