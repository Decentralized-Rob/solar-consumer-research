import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "everbright-sher-solar-lawsuit-arbitration",
  slug: "everbright-sher-solar-lawsuit-arbitration",
  href: "/research/everbright-sher-solar-lawsuit-arbitration",
  title: "EverBright Solar Lawsuit Update: Two Federal Judges Reject Arbitration Over Disputed Signatures",
  deck: "Two homeowners disputed signatures on 25-year solar agreements. In both cases, the judges examined who controlled the email account used for DocuSign.",
  summary: "Two California courts denied EverBright’s motions to compel arbitration. Compare the DocuSign records in Gill and Sher and follow the November appeal in Sher.",
  seoTitle: "EverBright Solar Lawsuit Update: Gill and Sher Rulings",
  seoDescription: "Two California judges denied EverBright’s arbitration requests. Compare the disputed signatures in Gill and Sher, read both orders and see what EverBright appealed.",
  socialDescription: "A federal judge reviewing an EverBright solar contract cited an earlier case involving another disputed signature. Here’s what the two courts found.",
  twitterDescription: "Read the Gill and Sher rulings and compare the email records behind two disputed EverBright solar agreements.",
  lede: "Gill and Sher each disputed a signature on an EverBright solar agreement. Both judges denied motions to compel arbitration. Neither ruling decided the remaining consumer claims.",
  publishedAt: "December 2, 2026",
  datePublished: "2026-12-02",
  dateModified: "2026-12-27",
  stateCodes: ["CA"],
  companies: ["EverBright"],
  topics: ["EverBright solar lawsuit", "Gill v EverBright", "Sher v EverBright", "DocuSign", "solar power purchase agreement", "disputed electronic signature", "arbitration", "California solar contracts"],
  section: "Research",
  featured: false,
} satisfies ResearchStory;

const gillOrder = "https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_26-cv-04545/pdf/USCOURTS-cand-3_26-cv-04545-3.pdf";
const order = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/20/";
const reconsideration = "https://law.justia.com/cases/federal/district-courts/california/caedce/1:2026cv04646/492533/34/";
const docketActivity = "https://ecf.caed.uscourts.gov/cgi-bin/DktRpt.pl?492533=";

export const articleConfig = {
  schemaHeadline: story.title,
  schemaDescription: story.summary,
  breadcrumbLabel: "EverBright solar lawsuits in Gill and Sher",
  imageAlt: "Solar Consumer Research",
  mentions: [
    { "@type": "Organization" as const, name: "EverBright, LLC" },
    { "@type": "AdministrativeArea" as const, name: "California" },
  ],
  sources: [
    {
      name: "Gill v. EverBright, LLC, order denying motion to compel arbitration, N.D. Cal., document 94",
      url: gillOrder,
      publisher: "U.S. District Court, Northern District of California",
      datePublished: "2026-12-21",
    },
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
  ],
};

export function EverbrightSherLawsuitBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb">
      <Link href="/">Home</Link><Link href="/research">Research</Link><span aria-current="page">EverBright solar lawsuit</span>
    </nav>

    <section className="info-section" id="gill">
      <h2>One minute, eight signatures and 36 initials</h2>
      <p>On December 21, 2026, U.S. District Judge Charles Breyer denied EverBright’s request to force Malkiat Gill into arbitration. After comparing Gill’s case with Sonja Sher’s, he wrote, “Nevertheless, the fact pattern is concerningly familiar.”</p>
      <p>In <em>Gill v. EverBright</em>, the <a href={gillOrder + "#page=5"}>DocuSign certificate described on page 5 of the order</a> recorded a first view of the 70-page power purchase agreement at 5:10:47 p.m. and a signing time of 5:11:47 p.m. It listed eight electronic signatures and 36 initials. The salesperson testified that a customer could review the agreement before opening it for signature. Breyer found the timing just as consistent with someone else signing as with Gill signing it himself.</p>
      <p>Who controlled the email account? On <a href={gillOrder + "#page=6"}>page 6</a>, Breyer noted that the salesperson confirmed that the phone number used to set up the Yahoo account was his. EverBright argued that he had helped Gill open the account. Gill testified that he never authorized the salesperson to create it and said he could not access it.</p>
      <p>After two evidentiary hearings, Breyer found that EverBright had failed to prove a valid agreement. On <a href={gillOrder + "#page=14"}>page 14 of the order</a>, he explained why the evidence in <em>Sher</em> was weaker still. At the time of the first ruling, EverBright had supplied neither a recording nor a declaration from anyone who had dealt directly with Sher about the agreement.</p>
    </section>

    <section className="info-section" aria-labelledby="compare-cases">
      <h2 id="compare-cases">How the two EverBright cases compare</h2>
      <table className="everbright-comparison" aria-labelledby="compare-cases">
        <thead>
          <tr>
            <th scope="col"><a href={gillOrder}>Gill v. EverBright</a></th>
            <th scope="col"><a href={order}>Sher v. EverBright</a></th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="rowgroup" colSpan={2}>Email records</th></tr>
          <tr>
            <td>The Yahoo account was created the day the agreement was dated. The phone number belonged to the salesperson.</td>
            <td>Google records showed a birth date and phone number that did not match Sher’s. The judge found no evidence she controlled the account.</td>
          </tr>
        </tbody>
        <tbody>
          <tr><th scope="rowgroup" colSpan={2}>Recorded calls</th></tr>
          <tr>
            <td>EverBright cited calls from Gill’s relatives at least 14 months after the date on the agreement. None had attended the sales meeting.</td>
            <td>EverBright submitted a recording on reconsideration. The judge said the company had not established who was speaking.</td>
          </tr>
        </tbody>
        <tbody>
          <tr><th scope="rowgroup" colSpan={2}>Arbitration rulings</th></tr>
          <tr>
            <td>December 21, 2026. Breyer found EverBright had not proved that the parties made a valid agreement.</td>
            <td>September 10, 2026. Judge Kirk E. Sherriff found Sher did not sign or enter the agreement. EverBright appealed.</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section className="info-section" id="docket-status">
      <h2>What did EverBright appeal?</h2>
      <p>On September 10, 2026, Judge Sherriff <a href={order}>denied arbitration in <em>Sher</em></a>. He found that Sonja Sher had not signed or entered the disputed power purchase agreement (PPA). He <a href={reconsideration}>denied reconsideration</a> on November 6.</p>
      <p>EverBright filed a notice of appeal on November 12, 2026, challenging both orders. The appeal was processed to the Ninth Circuit on November 13 (<a href={docketActivity}>docket entries 35 and 36</a>, PACER sign-in required).</p>
      <p>On November 24, Judge Sherriff denied the company&apos;s stay motion without prejudice and vacated the January 19, 2027 hearing. The minute order instructed the parties to review the court&apos;s Standing Order and meet and confer before filing motions (entry 39).</p>
      <p>This timeline covers the district court docket through November 24. It does not report an outcome of the appeal.</p>
    </section>

    <section className="info-section">
      <h2>How Sher’s daughter found the agreement</h2>
      <p>According to <a href={order}>the court&apos;s summary of her complaint</a>, a salesperson came to Sonja Sher&apos;s home in May 2023, solar panels were later installed, and she did not believe she had received contract paperwork. After her husband died, her daughter Teresa Fiss began helping with the finances and found EverBright bills. Sher sued EverBright in June 2026. The court later dismissed the slander-of-title claim with prejudice by agreement of the parties.</p>
      <p>The complaint, as described in the order, says Sher was 77 at the time of the transaction and had been diagnosed with mild cognitive impairment in 2019, progressing to dementia by 2023. In deciding arbitration, the court also considered her daughter&apos;s evidence about Sher&apos;s difficulty using electronic-signature services.</p>
      <p>The document EverBright later supplied was a purported <strong>25-year power purchase agreement</strong>. Sher&apos;s complaint alleged that monthly charges under its escalating payment terms would eventually reach <strong>$784.98</strong>.</p>
      <p>EverBright maintained that Sher had signed the PPA. It presented a copy bearing her computer-generated signature, a DocuSign certificate dated May 26, 2023, and about two years of automatic payment records. The purported agreement contained a clause requiring arbitration of disputes.</p>
    </section>

    <section className="info-section">
      <h2>Why the electronic signature did not convince the judge</h2>
      <p>The email account on the alleged PPA and DocuSign certificate was not Sher&apos;s. The court reviewed subscriber information obtained from Google. The account&apos;s birthday and phone number did not match hers. EverBright noted that the subscriber name was listed as &ldquo;S S,&rdquo; but the court found no evidence Sher had access to or control over the email account.</p>
      <p>The order also considered evidence that Sher would have needed assistance using an electronic-signature service. EverBright provided no declaration from a salesperson or anyone who said they had dealt directly with her about this agreement.</p>
      <p>EverBright said it had a recording of a conversation with someone purporting to be Sher. It acknowledged declining to provide that recording, maintaining that it was not obliged to submit every piece of evidence supporting arbitration. The court noted that it had not been produced.</p>
      <p>EverBright also argued that recurring withdrawals showed Sher accepted the contract. The judge rejected that argument. He found that <a href={order}>payments alone did not establish her consent</a> to the disputed agreement. The court denied the motion to compel arbitration and the related request to pause the lawsuit.</p>
    </section>

    <section className="info-section">
      <h2>Why the recording did not change the Sher ruling</h2>
      <p>EverBright later submitted the recording with a motion asking the judge to reconsider. The company argued that it showed Sher knew about the contract. In the <a href={reconsideration}>November 6, 2026 order</a>, Judge Kirk E. Sherriff rejected the attempt to treat that recording as new evidence. EverBright had possessed it when it filed the original motion and had deliberately chosen not to submit it.</p>
      <p>The court also found no basis for reconsideration to prevent manifest injustice. A declaration authenticated the recording as a company business record, but the judge noted that it did not establish the speakers&apos; identities.</p>
    </section>

    <section className="info-section">
      <h2>What homeowners can check in their own records</h2>
      <p>If a solar agreement is in dispute, keep the signed proposal and final contract, electronic-signature certificate, related email records, payment history and any messages from the salesperson or finance company. Compare the email address on the certificate with the account you used at the time. Check the timestamps for viewing and signing, and note who was present.</p>
      <p>For state-specific complaint resources, see <Link href="/states/california">California solar consumer resources</Link>. For help organizing documents, see the <Link href="/guides/solar-complaint-record-checklist">solar complaint record checklist</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Court records</h2>
      <p><strong>Gill v. EverBright, LLC</strong>, No. 3:26-cv-04545-CRB, Northern District of California. <a href={gillOrder}>December 21, 2026 arbitration order, document 94 (PDF)</a>.</p>
      <p><strong>Sher v. EverBright, LLC</strong>, No. 1:26-cv-04646-KES-FJS, Eastern District of California. The judge signed the first order on September 10. The public listing uses September 11.</p>
      <ul>
        <li><a href={order}>September 10, 2026 arbitration order, document 20</a></li>
        <li><a href={reconsideration}>November 6, 2026 reconsideration order, document 34</a></li>
        <li><a href={docketActivity}>Official district court docket, entries 35, 36 and 39</a> (PACER sign-in required)</li>
      </ul>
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
