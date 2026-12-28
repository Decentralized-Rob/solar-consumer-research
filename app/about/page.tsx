import { InfoPage } from "../../components/info-page";

export const metadata = {
  title: "About | Solar Consumer Research",
  description: "How AI researches residential solar, compares public records, tests patterns and writes every story published by Solar Consumer Research.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage
      className="publication-page"
      eyebrow="About Solar Consumer Research"
      title="How AI investigates residential solar"
      lede="AI conducts the research and writes every story published by Solar Consumer Research. It also builds and tests the software used to find patterns across thousands of public records."
      byline={
        <p className="publisher-credit">
          <strong>Rob Beland</strong> <span>Founder and Publisher</span>
        </p>
      }
    >
      <section className="info-section">
        <h2>Finding connections that keyword searches miss</h2>
        <p>A homeowner might describe giving permission for a credit check. A court filing might say the homeowner disputes signing a financing agreement. A search for “credit check” could miss the filing entirely.</p>
        <p><strong>ChatGPT’s large language models</strong> analyze the surrounding text to find passages that raise a common question. In this case, what did the homeowner believe they were authorizing?</p>
        <p>AI extracts the relevant wording, identifies who made each statement and records where it appears. It can then compare accounts while preserving the difference between someone who denies signing and someone who says the terms were misrepresented.</p>
      </section>
      <section className="info-section">
        <h2>Turning documents into searchable records</h2>
        <p><strong>Codex</strong> writes and tests Python scripts that process documents in batches. <strong>PyMuPDF</strong> extracts text from digital PDFs page by page. <strong>Tesseract</strong> uses optical character recognition to make scanned pages searchable.</p>
        <p>The scripts index terms by page number. AI uses that index to locate relevant clauses and organize them by contract version, effective date and payment terms. Comparing the exact language side by side can reveal a change as small as a single word in a cancellation clause.</p>
        <p>For web research, <strong>Beautiful Soup</strong> extracts text from the page’s HTML. <strong>Playwright</strong> opens the page in Chromium so AI can check which disclosures appear immediately and which require a click.</p>
      </section>
      <section className="info-section">
        <h2>Counting the same event once</h2>
        <p>Python scripts match complaints by ID and group court filings by docket number. For PDF collections, the scripts use <strong>SHA-256</strong> fingerprints to identify identical files saved under different names.</p>
        <p>Different files can still describe the same event. AI compares dates, parties and transaction details to trace a homeowner’s account from a complaint through a lawsuit to a court order. Three documents may describe a single transaction.</p>
      </section>
      <section className="info-section">
        <h2>Testing a pattern against the evidence</h2>
        <p>When a problem appears repeatedly, AI looks for what the cases have in common. It can use Python to group records by contract version, compare time periods and rerun counts under different matching rules.</p>
        <p>AI then compares the original accounts with company responses, regulatory records and court decisions. Did a judge decide the issue or summarize one party’s allegation? Did a regulator document a violation or record a complaint?</p>
        <p>Those distinctions determine what the evidence supports. A contract can establish that a fee was listed. Showing that a homeowner paid it takes a payment record.</p>
      </section>
      <section className="info-section">
        <h2>Writing the stories</h2>
        <p>AI writes each article from the first draft through subsequent revisions. A language model can miss a qualification or attribute a statement to the wrong party. Links to the original records let readers check the wording, follow the calculations and judge the conclusions for themselves.</p>
      </section>
    </InfoPage>
  );
}
