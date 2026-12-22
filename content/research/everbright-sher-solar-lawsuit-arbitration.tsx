import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "everbright-sher-solar-lawsuit-arbitration",
  slug: "everbright-sher-solar-lawsuit-arbitration",
  href: "/research/everbright-sher-solar-lawsuit-arbitration",
  title: "EverBright Solar Lawsuit: Judge Rejects Arbitration Over Disputed 25-Year Contract",
  deck: "EverBright appealed after a California judge denied arbitration over a disputed 25-year solar agreement. Read the orders and the November docket history.",
  summary: "Sher v. EverBright: disputed electronic signatures, automatic payments, a denied arbitration motion and denied reconsideration. Public docket activity lists a later appeal.",
  seoTitle: "EverBright Solar Lawsuit Update: California Ruling and Appeal",
  seoDescription: "A California judge denied arbitration in Sher v. EverBright. Read the orders and see what the November 2026 docket says about the Ninth Circuit appeal.",
  socialDescription: "EverBright presented a signed 25-year solar agreement. The judge found that the homeowner had not entered it and rejected arbitration.",
  twitterDescription: "Read the EverBright solar lawsuit orders on a disputed signature, denied arbitration and reconsideration, with a dated public docket update.",
  lede: "A California homeowner disputed a 25-year EverBright solar agreement that, according to her complaint, included rising monthly payments. EverBright presented an electronically signed contract. A federal judge found that she had not entered it and denied the company’s request for arbitration.",
  publishedAt: "December 2, 2026",
  datePublished: "2026-12-02",
  dateModified: "2026-12-22",
  stateCodes: ["CA"],
  companies: ["EverBright"],
  topics: ["EverBright solar lawsuit", "Sher v EverBright", "solar power purchase agreement", "disputed electronic signature", "arbitration", "California solar contracts"],
  section: "Short Read",
  featured: false,
} satisfies ResearchStory;

const order = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/20/";
const reconsideration = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/34/";
const docketActivity = "https://ecf.caed.uscourts.gov/cgi-bin/DktRpt.pl?492533=";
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
      name: "Sher v. EverBright, docket entries 35, 36 and 39: appeal and stay motion",
      url: docketActivity,
      publisher: "U.S. District Court, Eastern District of California",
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
      <p>On September 10, 2026, the U.S. District Court for the Eastern District of California <a href={order} target="_blank" rel="noreferrer">denied EverBright&apos;s motion to compel arbitration</a> in <em>Sher v. EverBright, LLC</em>. The judge found that Sonja Sher had not signed or entered the disputed power purchase agreement (PPA). The court denied reconsideration on November 6. These orders addressed arbitration; the remaining claims were not decided.</p>
    </section>

    <section className="info-section" id="docket-status">
      <h2>What did EverBright appeal?</h2>
      <p>EverBright filed a notice of appeal on November 12, 2026, challenging the arbitration and reconsideration orders. The appeal was processed to the Ninth Circuit on November 13 (<a href={docketActivity} target="_blank" rel="noreferrer">docket entries 35 and 36</a>).</p>
      <p>On November 24, Judge Sherriff denied the company&apos;s stay motion without prejudice and vacated the January 19, 2027 hearing. The minute order instructed the parties to review the court&apos;s Standing Order and meet and confer before filing motions (entry 39).</p>
      <p>The earlier arbitration order also notes that the slander-of-title claim had been dismissed with prejudice by agreement.</p>
    </section>

    <section className="info-section">
      <h2>A solar agreement her family says she never saw</h2>
      <p>According to <a href={order} target="_blank" rel="noreferrer">the court&apos;s summary of her complaint</a>, a salesperson came to Sonja Sher&apos;s home in May 2023, solar panels were later installed, and she did not believe she had received contract paperwork. After her husband died, her daughter Teresa Fiss began helping with the finances and found EverBright bills. Sher sued EverBright in June 2026.</p>
      <p>The complaint, as described in the order, says Sher was 77 at the time of the transaction and had been diagnosed with mild cognitive impairment in 2019, progressing to dementia by 2023. In deciding arbitration, the court also considered her daughter&apos;s evidence about Sher&apos;s difficulty using electronic-signature services.</p>
      <p>The document EverBright later supplied was a purported <strong>25-year power purchase agreement</strong>. Sher&apos;s complaint alleged that monthly charges under its escalating payment terms would eventually reach <strong>$784.98</strong>.</p>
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
      <p>The court also found no basis for reconsideration to prevent manifest injustice. A declaration authenticated the recording as a company business record, but the judge noted that it did not establish the speakers&apos; identities.</p>
    </section>

    <section className="info-section">
      <h2>What homeowners can check in their own records</h2>
      <p>If a solar agreement is in dispute, keep the signed proposal and final contract, electronic-signature certificate, related email records, payment history and any messages from the salesperson or finance company. These were among the types of records examined in the court&apos;s ruling.</p>
      <p>For state-specific complaint resources, see <Link href="/states/california">California solar consumer resources</Link>. For help organizing documents, see the <Link href="/guides/solar-complaint-record-checklist">solar complaint record checklist</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Court records</h2>
      <p><a href={order} target="_blank" rel="noreferrer">September 10, 2026 arbitration order, document 20</a> · <a href={reconsideration} target="_blank" rel="noreferrer">November 6, 2026 reconsideration order, document 34</a> · <a href={docketActivity} target="_blank" rel="noreferrer">Public docket activity</a> · <a href={pacer} target="_blank" rel="noreferrer">Official district-court docket</a></p>
      <p>Case: <em>Sher v. EverBright, LLC</em>, No. 1:26-cv-04646-KES-FJS, Eastern District of California. The first order was signed September 10; the public listing uses September 11. Official docket access requires PACER.</p>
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
