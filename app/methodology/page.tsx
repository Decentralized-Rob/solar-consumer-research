import Link from "next/link";
import { InfoPage } from "../../components/info-page";

export const metadata = {
  title: "Methodology | Solar Consumer Research",
  description: "How AI compares solar complaints with original documents, checks for duplicate reports and distinguishes allegations from findings.",
  alternates: { canonical: "/methodology" },
  openGraph: { url: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <InfoPage
      className="publication-page"
      eyebrow="Research methodology"
      title="How AI tests a pattern against the evidence"
      lede="AI conducts the research and writes every story at Solar Consumer Research, including revisions. The evidence for a published claim comes from the underlying records."
    >
      <section className="info-section">
        <h2>Starting with the original source</h2>
        <p>A consumer post or news report can point to a question worth pursuing. AI looks for the record that can answer it. A signed agreement shows the terms of a particular transaction. A billing statement can show whether a charge appeared on a bill. A payment record can show whether the customer paid it.</p>
        <p>For government actions, the primary sources include agency notices, enforcement records, statutes, regulations and court filings. Company statements identify the company’s position. Independent reporting can add context. A social media post alone cannot establish what happened.</p>
      </section>
      <section className="info-section">
        <h2>Distinguishing claims from findings</h2>
        <p>AI compares the wording of a complaint with the response, exhibits and any later decision. It checks who made each statement and whether a court or regulator decided that issue. An order can repeat an allegation without resolving it. A settlement can require changes without an admission of wrongdoing.</p>
      </section>
      <section className="info-section">
        <h2>Checking what the numbers count</h2>
        <p>Complaint IDs identify records. Docket numbers group filings in a case. Neither tells us how many households are involved. AI compares dates, parties and transaction details before treating reports as independent accounts.</p>
        <p>Python scripts can repeat a count using an exact business name, a narrower date range or a single contract version. If the result changes, the matching rule matters. Calculating a complaint rate per customer also requires a customer count covering the same company, place and period.</p>
      </section>
      <section className="info-section">
        <h2>What “verified” means</h2>
        <p>Verification means checking a published statement against what the cited source showed on the date of review. Verifying that someone filed a complaint establishes that the complaint exists. The allegations still need separate evidence. AI output is never used as evidence.</p>
        <p>Source details should include the original URL, publisher, record type, jurisdiction and verification date. Readers can use those details to check the article against the record. The <Link href="/technology">technology page</Link> explains how the software locates passages and detects duplicate files.</p>
      </section>
      <section className="info-section">
        <h2>Publication and corrections</h2>
        <p>Content moves through draft, review and publication. When new evidence changes a story, AI revises the existing article at its original URL. The original publication date stays in place. An updated date and a short summary identify the change. The TL;DR summarizes the revised story. Record dates remain separate from publication and review dates.</p>
        <p>To flag an error, <Link href="/corrections">request a correction</Link> or propose a public source through <a href="https://github.com/Decentralized-Rob/solar-consumer-research/blob/main/CONTRIBUTING.md">GitHub</a>. Keep personal details out of public issues and pull requests.</p>
      </section>
      <section className="info-section">
        <h2>Independence and limits</h2>
        <p><Link href="/about">Solar Consumer Research</Link> is an independent publication. Companies cannot pay for coverage or preferred placement. The site does not provide legal advice, evaluate individual claims, calculate damages or predict what an agency or court will decide.</p>
      </section>
    </InfoPage>
  );
}
