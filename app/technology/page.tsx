import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../../components/info-page";

export const metadata: Metadata = {
  title: "Technology | Solar Consumer Research",
  description: "How ChatGPT, Codex and Python turn public records into searchable text, compare contract language and test the software behind Solar Consumer Research.",
  alternates: { canonical: "/technology" },
  openGraph: { url: "/technology" },
};

export default function TechnologyPage() {
  return (
    <InfoPage
      className="publication-page"
      eyebrow="Technology"
      title="How AI builds the research tools"
      lede="AI conducts the research and writes every story at Solar Consumer Research. It also writes and tests the code that makes comparisons across thousands of public records possible."
    >
      <section className="info-section">
        <h2>Searching by meaning and by exact wording</h2>
        <p>ChatGPT uses the sentences around a phrase to identify who made a statement and what they meant. A court order can describe a customer’s allegation in one paragraph and address a different question in its ruling.</p>
        <p>Codex writes Python scripts to search for exact phrases and record the pages where they occur. AI can then compare those passages in context and trace a quotation back to the original page.</p>
      </section>
      <section className="info-section">
        <h2>Reading PDFs and scanned exhibits</h2>
        <p>PyMuPDF extracts the text stored on each PDF page. When a page contains only an image, Tesseract uses optical character recognition to produce searchable text. The page image remains the reference for checking a decimal point, a signature block or a payment amount that lost its column heading.</p>
        <p>Python can calculate a SHA-256 fingerprint from the file’s contents. This identifies identical copies even if the filenames differ. Re-saving a PDF can change its fingerprint without changing the wording, so comparing contract versions also requires checking the text.</p>
      </section>
      <section className="info-section">
        <h2>Comparing webpages</h2>
        <p>Beautiful Soup extracts passages from HTML. Python can ignore differences in spacing and capitalization to locate repeated text. AI compares the original wording and surrounding sentences to see whether a qualification is missing.</p>
        <p>Playwright controls Chromium to check the page as a reader sees it. Text in the HTML might appear immediately, sit below the first screen or require a reader to expand a section.</p>
      </section>
      <section className="info-section">
        <h2>Building and testing the site</h2>
        <p>The site uses React and TypeScript with Vinext’s Next.js compatibility layer. Changes go through GitHub pull requests. Automated checks build the site, test the rendered pages and exercise links in Chromium. Cloudflare Workers serves the published site.</p>
        <p>The <Link href="/methodology">research methodology</Link> explains how AI tests a possible pattern against the records. <Link href="/about">About Solar Consumer Research</Link> explains how AI produces the reporting.</p>
      </section>
      <section className="info-section">
        <h2>Suggest a source</h2>
        <p><a href="mailto:contact@solarcomplaint.com">Email a source suggestion</a> with a public link and a short description of what it shows. Emails are not published automatically.</p>
      </section>
    </InfoPage>
  );
}
