import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "everbright-sher-solar-lawsuit-arbitration",
  slug: "everbright-sher-solar-lawsuit-arbitration",
  href: "/research/everbright-sher-solar-lawsuit-arbitration",
  title: "EverBright Solar Lawsuit: Judge Rejects Arbitration Over Disputed 25-Year Contract",
  deck: "A judge rejected arbitration over a disputed 25-year EverBright PPA, then denied reconsideration. Public docket activity lists a later appeal.",
  summary: "Sher v. EverBright: disputed electronic signatures, automatic payments, a denied arbitration motion and denied reconsideration. Public docket activity lists a later appeal.",
  seoTitle: "EverBright Solar Lawsuit: Arbitration Ruling and Appeal",
  seoDescription: "Read the Sher v. EverBright solar lawsuit rulings on a disputed signature and 25-year PPA, the denied reconsideration and reported appeal activity.",
  socialDescription: "EverBright presented a signed 25-year solar agreement. The judge found that the homeowner had not entered it and rejected arbitration.",
  twitterDescription: "Read the EverBright solar lawsuit orders on a disputed signature, denied arbitration and reconsideration, with a dated public docket update.",
  lede: "A California homeowner disputed a 25-year EverBright solar agreement that, according to her complaint, included rising monthly payments. EverBright presented an electronically signed contract. A federal judge found that she had not entered it and denied the company’s request for arbitration.",
  publishedAt: "December 2, 2026",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  stateCodes: ["CA"],
  companies: ["EverBright"],
  topics: ["EverBright solar lawsuit", "Sher v EverBright", "solar power purchase agreement", "disputed electronic signature", "arbitration", "California solar contracts"],
  section: "Short Read",
  featured: false,
} satisfies ResearchStory;

const order = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/20/";
const reconsideration = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/34/";
const docketActivity = "https://casemagic.ai/case/caed/1-26-cv-04646";
const pacer = "https://ecf.caed.uscourts.gov/cgi-bin/DktRpt.pl?492533=";

export const articleConfig = {
  schemaHeadline: story.seoTitle,
  schemaDescription: story.summary,
  breadcrumbLabel: "EverBright solar lawsuit: Sher arbitration order",
  imageAlt: "SolarComplaint.com research on the Sher v. EverBright solar lawsuit",
  mentions: [
    { "@type": "Organization" as const, name: "EverBright, LLC" },
    { "@type": "AdministrativeArea" as const, name: "California" },
  ],
  sources: [
    {
      name: "Sher v. EverBright, LLC, order denying motion to compel arbitration, E.D. Cal., docket 20",
      url: order,
      publisher: "U.S. District Court, Eastern District of California",
      datePublished: "2026-09-10",
    },
    {
      name: "Sher v. EverBright, LLC, order denying reconsideration, docket 34",
      url: reconsideration,
      publisher: "U.S. District Court, Eastern District of California",
      datePublished: "2026-11-06",
    },
    {
      name: "Partial public docket-activity feed for Sher v. EverBright, reviewed December 2, 2026",
      url: docketActivity,
      publisher: "CaseMagic",
    },
    {
      name: "Official federal court records access for docket 1:26-cv-04646-KES-FJS",
      url: pacer,
      publisher: "Administrative Office of the U.S. Courts",
    },
  ],
};

export function EverbrightSherLawsuitBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb">
      <Link href="/">Home</Link><Link href="/research">Research</Link><span aria-current="page">EverBright solar lawsuit</span>
    </nav>

    <section className="info-section case-notice">
      <strong>What the judge decided</strong>
      <p>On September 10, 2026, the U.S. District Court for the Eastern District of California <a href={order} target="_blank" rel="noreferrer">denied EverBright&apos;s motion to compel arbitration</a> in <em>Sher v. EverBright, LLC</em>. The judge found that Sonja Sher had not signed or entered the disputed power purchase agreement (PPA). The signed order is dated September 10; the public listing and later reconsideration order refer to September 11. The order did not award damages or resolve the remaining claims. The court denied reconsideration on November 6; later public docket activity lists an appeal.</p>
    </section>

    <section className="info-section">
      <h2>A solar agreement her family says she never saw</h2>
      <p>According to <a href={order} target="_blank" rel="noreferrer">the court&apos;s summary of her complaint</a>, a salesperson came to Sonja Sher&apos;s home in May 2023, solar panels were later installed, and she did not believe she had received contract paperwork. After her husband died, her daughter Teresa Fiss began helping with the finances and found EverBright bills. Sher sued EverBright in June 2026.</p>
      <p>The complaint, as described in the order, says Sher was 77 at the time of the transaction and had been diagnosed with mild cognitive impairment in 2019, progressing to dementia by 2023. Those are the complaint&apos;s allegations. In deciding arbitration, the court also considered her daughter&apos;s evidence about Sher&apos;s difficulty using electronic-signature services.</p>
      <p>The document EverBright later supplied was a purported <strong>25-year power purchase agreement</strong>. Sher&apos;s complaint alleged that monthly charges under its escalating payment terms would eventually reach <strong>$784.98</strong>. That amount is from the complaint as summarized in the order, not a court finding about payments actually made.</p>
      <p>EverBright maintained that Sher had signed the PPA. It presented a copy bearing her computer-generated signature, a DocuSign certificate dated May 26, 2023, and about two years of automatic payment records. The purported agreement contained a clause requiring arbitration of disputes.</p>
    </section>

    <section className="info-section">
      <h2>Why the electronic signature did not convince the judge</h2>
      <p>The email account on the alleged PPA and DocuSign certificate was not Sher&apos;s. The court reviewed subscriber information obtained from Google: the account&apos;s birthday and phone number did not match hers. EverBright noted that the subscriber name was listed as &ldquo;S S,&rdquo; but the court found no evidence Sher had access to or control over the email account.</p>
      <p>The order also considered evidence that Sher would have needed assistance using an electronic-signature service. EverBright provided no declaration from a salesperson or anyone who said they had dealt directly with her about this agreement.</p>
      <p>EverBright said it had a recording of a conversation with someone purporting to be Sher. It acknowledged declining to provide that recording, maintaining that it was not obliged to submit every piece of evidence supporting arbitration. The court noted that it had not been produced.</p>
      <p>EverBright also argued that recurring withdrawals showed Sher accepted the contract. The judge rejected that argument: <a href={order} target="_blank" rel="noreferrer">payments alone did not establish her consent</a> to a PPA she had not signed or received. The court denied the motion to compel arbitration and the related request to pause the lawsuit.</p>
    </section>

    <section className="info-section">
      <h2>November 6: the judge also denied reconsideration</h2>
      <p>EverBright later submitted the recording with a motion asking the judge to reconsider. The company argued that it showed Sher knew about the contract. In the <a href={reconsideration} target="_blank" rel="noreferrer">November 6, 2026 order</a>, Judge Kirk E. Sherriff rejected the attempt to treat that recording as new evidence: EverBright had possessed it when it filed the original motion and had deliberately chosen not to submit it.</p>
      <p>The court also found no basis for reconsideration to prevent manifest injustice. A declaration authenticated the recording as a company business record, but the judge noted that it did not establish the speakers&apos; identities. The judge denied reconsideration.</p>
    </section>

    <section className="info-section" id="docket-status">
      <h2>Latest public docket activity: appeal and stay entries</h2>
      <p>Reviewed December 2, 2026: the <a href={docketActivity} target="_blank" rel="noreferrer">CaseMagic reproduction of the court&apos;s partial public activity feed</a> lists a November 13 notice of appeal (document 35) and processing of the appeal (document 36), a November 19 appellate-case-number entry (document 37), and November 24 entries labeled &ldquo;Stay&rdquo; (document 38), &ldquo;Order on Motion to Stay&rdquo; and &ldquo;Minute Order.&rdquo; These are docket labels, not the text of the filings or a ruling on the appeal.</p>
      <p>We verified the September and November signed orders, but did not obtain the full current district-court or appellate docket, the notice of appeal, or the November 24 order. We therefore cannot confirm the appeal&apos;s scope or outcome, the terms of any stay, or a final disposition of the remaining claims. The <a href={pacer} target="_blank" rel="noreferrer">official district-court docket</a> is the place to check later filings; PACER access may require registration and fees.</p>
    </section>

    <section className="info-section">
      <h2>What this EverBright ruling does and does not mean</h2>
      <p>This is a ruling about whether EverBright could require arbitration in <em>this case</em>. The court concluded Sher had not entered the PPA based on the record before it. The order does not establish that other EverBright agreements are invalid or that every allegation in Sher&apos;s complaint has been proven.</p>
      <p>The order notes that the slander-of-title claim had already been dismissed with prejudice by agreement. The court did not resolve the other claims in its arbitration ruling. The later reconsideration order and public appeal entries should be read alongside that original decision; neither supports treating the lawsuit as a final damages victory.</p>
    </section>

    <section className="info-section">
      <h2>What homeowners can check in their own records</h2>
      <p>If a solar agreement is in dispute, keep the signed proposal and final contract, electronic-signature certificate, related email records, payment history and any messages from the salesperson or finance company. These were among the types of records examined in the court&apos;s ruling. The facts and law of an individual dispute may differ.</p>
      <p>For state-specific complaint resources, see <Link href="/states/california">California solar consumer resources</Link>. For help organizing documents, see the <Link href="/guides/solar-complaint-record-checklist">solar complaint record checklist</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Court record and sources</h2>
      <p><strong>September 10, 2026 court order:</strong> <a href={order} target="_blank" rel="noreferrer">Sher v. EverBright, LLC, No. 1:26-cv-04646-KES-FJS, docket 20</a>. This is a publicly accessible reproduction of the federal district court&apos;s signed order, hosted by Justia.</p>
      <p><strong>November 6, 2026 reconsideration order:</strong> <a href={reconsideration} target="_blank" rel="noreferrer">Sher v. EverBright, LLC, docket 34</a>. Read the court&apos;s reasons for declining to reopen its arbitration decision.</p>
      <p><strong>Docket activity:</strong> <a href={docketActivity} target="_blank" rel="noreferrer">CaseMagic&apos;s partial activity feed</a>, checked December 2, 2026. It reproduces entry dates and labels and does not replace the complete official docket.</p>
      <p><strong>Official docket access:</strong> <a href={pacer} target="_blank" rel="noreferrer">PACER federal court record search</a>. Search the Eastern District of California using case number 1:26-cv-04646-KES-FJS. PACER registration or fees may apply.</p>
    </section>

    <section className="info-section">
      <h2>Related SolarComplaint.com research</h2>
      <p><Link href="/research/sunrun-new-jersey-complaints-lawsuits">Sunrun&apos;s New Jersey signature disputes and the different rulings in those cases</Link></p>
      <p><Link href="/lawsuits-settlements">More residential solar lawsuits, settlements and court records</Link></p>
    </section>
  </>;
}

export const article = defineResearchArticle({
  story,
  config: articleConfig,
  Body: EverbrightSherLawsuitBody,
});
