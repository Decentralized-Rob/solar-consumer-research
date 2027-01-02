import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-sales-controls-2027",
  slug: "sunrun-sales-controls-2027",
  href: "/research/sunrun-sales-controls-2027",
  title: "Sunrun Promised Stronger Sales Safeguards in 2024. Now It’s Adding More in 2027.",
  deck: "New affiliate procedures address disclosure delivery and identity verification. Illinois records show why the contracts already signed deserve scrutiny.",
  summary: "Illinois confirmed 41 late solar disclosures in 2024. Sunrun described a corrective safeguard; a 2027 partner update announces further changes. What happened to the earlier contracts?",
  seoTitle: "Sunrun’s 2027 Solar Sales Controls and Contract Verification",
  seoDescription: "Sunrun’s 2024 Illinois warning and 2027 affiliate sales procedures raise questions about disclosure timing, disputed signatures and existing solar contracts.",
  keywords: ["Sunrun sales practices", "Sunrun contract verification", "Sunrun Illinois Shines complaints", "Sunrun disclosure forms", "Sunrun affiliate sales", "solar electronic signatures"],
  openGraphTitle: "Sunrun Promised Stronger Sales Safeguards in 2024. Now It’s Adding More.",
  socialDescription: "Illinois documented 41 late disclosures in 2024. New Sunrun affiliate sales safeguards raise questions about the agreements customers already signed.",
  twitterDescription: "Illinois warning, Sunrun’s response and January 2027 partner procedures: what do the records show about earlier solar contracts?",
  publishedAt: "January 2, 2027",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  tldr: "Illinois Shines confirmed 41 late solar disclosures in 2024. Sunrun reported a technical safeguard in response. Its January 2027 affiliate update adds disclosure automation and identity checks, but the public records do not show how effectively the earlier safeguards protected existing customers.",
  stateCodes: ["IL", "CT"],
  companies: ["Sunrun", "GoodPwr", "Bright Planet Solar"],
  topics: ["Solar disclosure forms", "Disputed electronic signatures", "Affiliate sales oversight", "Illinois Shines", "Connecticut Sunrun settlement", "Consumer protection"],
  author: "Solar Consumer Research",
  section: "Research",
  featured: false,
} satisfies ResearchStory;

const folder = "/research-files/sunrun-sales-controls-2027";
const warning = folder + "/illinois-shines-sunrun-warning-2024-09-26-redacted.pdf";
const response = folder + "/sunrun-illinois-shines-response-2024-10-03-redacted.pdf";
const warningReport = "https://illinoisshines.com/wp-content/uploads/2024/10/2024.10.18-Program-Violations-Report-for-publication.pdf#page=20";
const goodpwr = "https://sites.google.com/getgoodpwr.com/goodpwrpartners/programs/sunrun";
const designee = "https://energyequity.illinois.gov/content/dam/soi/en/web/energyequity/documents/Approved%20Designee.pdf#page=33";
const offer = "https://www.sunrun.com/tos/jan-2027-6-for-6-goodpwr-offer";
const resign = "https://illinoisshines.com/wp-content/uploads/2026/07/Circumstances-Requiring-New-DF-Issuance-and-Signature-v260701.pdf#page=2";
const reports = "https://illinoisshines.com/violations-report-cp-complaint-report/";
const workbook = "https://illinoisshines.com/wp-content/uploads/2026/12/Consumer-Complaint-Report_2025_12_14.xlsx";
const faq = "https://illinoisshines.com/vendor-faqs/";
const handbook = "https://illinoisshines.com/wp-content/uploads/2026/04/2026-27-CP-Handbook-Clean.pdf#page=49";
const q1 = "https://d1io3yog0oux5.cloudfront.net/_5069419c6c0a7a5b730d48e3b1411191/sunrun/db/418/4125/earnings_slides/Sunrun-1Q2026-EarningsPresentation.pdf#page=6";
const q2 = "https://d1io3yog0oux5.cloudfront.net/_0c343a8eaf66e9cbe9507482a63ea16d/sunrun/db/418/4137/conference_call_remarks/Sunrun-2Q2026-PreparedRemarks.pdf#page=4";
const ct = "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief";
const ctComplaint = "https://portal.ct.gov/-/media/ag/press_releases/2024/2024-07-01-sunrun-complaint.pdf#page=5";
const recheck = "https://recheck.co/news/announcing-recheck-certified";

const articleConfig = {
  breadcrumbLabel: "Sunrun sales safeguards in 2027",
  imageAlt: "Sunrun solar contract disclosures and sales safeguards research",
  sources: [
    { name: "Illinois Shines September 26, 2024 warning (FOIA, redacted)", url: "https://solarcomplaint.com" + warning, datePublished: "2024-09-26" },
    { name: "Sunrun October 3, 2024 response (FOIA, redacted)", url: "https://solarcomplaint.com" + response, datePublished: "2024-10-03" },
    { name: "Illinois Shines public violations report, page 20", url: warningReport, datePublished: "2024-10-18" },
    { name: "GoodPwr January 2027 partner update", url: goodpwr },
    { name: "Illinois Shines designee registry, page 33", url: designee, datePublished: "2026-03-03" },
    { name: "Sunrun January 2027 GoodPwr offer", url: offer },
    { name: "Recheck Certified credential launch", url: recheck, datePublished: "2026-05-19" },
    { name: "Illinois Shines December 2026 disclosure revision guidance", url: resign, datePublished: "2026-12-10" },
    { name: "Illinois Shines complaint workbook, December 2026 snapshot", url: workbook },
    { name: "Illinois Shines complaint and violation reports", url: reports },
    { name: "Illinois Shines vendor FAQ, confirmed violations", url: faq },
    { name: "Illinois Shines consumer protection handbook, pages 49–50", url: handbook },
    { name: "Sunrun first-quarter 2026 investor presentation, slide 6", url: q1, datePublished: "2026-05-06" },
    { name: "Sunrun second-quarter 2026 prepared earnings remarks, page 4", url: q2, datePublished: "2026-08-05" },
    { name: "Connecticut original complaint", url: ctComplaint },
    { name: "Connecticut attorney general settlement announcement", url: ct, datePublished: "2026-10-23", publisher: "Connecticut Attorney General" },
  ],
};

function SunrunSalesSafeguardsBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb">
      <Link href="/">Home</Link><Link href="/research">Research</Link><Link href="/companies/sunrun">Sunrun</Link><span aria-current="page">Sales safeguards in 2027</span>
    </nav>
    <section className="info-section">
      <p>In September 2024, <a href={warning + "#page=9"} data-source-document>Illinois Shines documented 41 occasions</a> when Sunrun solar contracts were signed before the required consumer disclosures. The program administrator also found instances of unauthorized signatures, altered disclosures and misleading sales representations.</p>
      <p>Sunrun responded with a <a href={response} data-source-document>six-page letter</a> describing technology it said would prevent improper signing sequences. More than two years later, <a href={goodpwr}>new partner instructions</a> reveal another round of changes to how Sunrun affiliates sell solar.</p>
      <p>The January 2027 changes raise an unresolved question: What happened to the customers whose contracts were signed before these protections were introduced?</p>
    </section>

    <section className="info-section">
      <h2>What Sunrun told Illinois in 2024</h2>
      <p>The <a href={warningReport}>September 26, 2024 warning</a> followed 13 notices of potential violation, each involving at least one violation confirmed by the Illinois Shines Program Administrator.</p>
      <p>The administrator found that a Sunrun salesperson had used his own email address on six disclosure forms and signed two disclosures and an associated solar contract without customer authorization. It also found that Bright Planet Solar, a Sunrun designee, had altered a disclosure outside the state program&apos;s portal, including information about system size.</p>
      <p>These findings appear on pages 2–9 of the <a href={warning + "#page=2"} data-source-document>original warning obtained by Solar Consumer Research through a public records request</a>. Customer-identifying information has been redacted.</p>
      <p>In its <a href={response + "#page=4"} data-source-document>October 3 response, page 4</a>, Sunrun described its electronic safeguard as:</p>
      <blockquote>“effectively blocking any salesperson representative’s ability to send or sign a solar system agreement until the disclosure is signed and submitted.”</blockquote>
      <p>Sunrun also committed to auditing employees and channel partners, reviewing signature timestamps and preventing changes to customer contact information on disclosures.</p>
    </section>

    <section className="info-section">
      <h2>What changed in 2027?</h2>
      <p>An <a href={goodpwr}>update dated January 1 from GoodPwr</a>, a registered Sunrun sales and installation partner, outlines mandatory automated generation and delivery of Illinois disclosures beginning January 4. It also lists January 15 for <a href={recheck}>Recheck Certified salesperson credential requirements</a> and the planned introduction of Persona, a customer identity verification tool using government-issued identification.</p>
      <p>These are announced procedures described in the affiliate&apos;s training materials, not independently verified deployments. GoodPwr&apos;s relationship with Sunrun is confirmed by <a href={designee}>Illinois Shines&apos; designee registry</a> and <a href={offer}>Sunrun&apos;s own January 2027 promotional terms</a>.</p>
      <p>But the update specifically instructs affiliates to continue handling amended disclosures and re-signatures manually. Automating the initial disclosure does not automate subsequent consent. If a project <a href={resign}>changes in size, price or other material terms</a> that require a new disclosure, the updated disclosure and customer signature still depend on a manual process under the announced procedures. That is another point at which the accuracy and timing of customer consent must be verified.</p>
    </section>

    <section className="info-section">
      <h2>The records that would tell us whether the 2024 safeguards worked</h2>
      <p>Solar Consumer Research analyzed the original <a href={workbook} data-source-document>December 2026 Illinois Shines complaint workbook</a>, filtering the Complaints worksheet for Sunrun Installation Services, Approved Vendor ID 101.</p>
      <div className="gl-table-wrap">
        <table>
          <caption>Sunrun Installation Services complaint entries by year in the December 2026 reporting snapshot</caption>
          <thead><tr><th scope="col">Year</th><th scope="col">Complaint entries</th></tr></thead>
          <tbody><tr><th scope="row">2024</th><td>64</td></tr><tr><th scope="row">2025</th><td>83</td></tr><tr><th scope="row">2026, through December 14</th><td>189</td></tr></tbody>
        </table>
      </div>
      <p>These are raw complaint entries across all subjects, not confirmed violations or complaint rates adjusted for customer growth. Of the 189 entries recorded in 2026, 84 were still under investigation.</p>
      <p>One August 7, 2026 complaint concerned disclosure or brochure timing and remained under investigation in the December report. That entry does not establish a new violation, and it does not identify when the underlying agreement was signed.</p>
      <p>There is a reason the public complaint report cannot answer whether the earlier safeguards worked. Illinois Shines <a href={faq}>maintains an internal record of confirmed violations</a> but generally publishes them only when a warning or suspension is issued. A complaint marked resolved does not necessarily establish that no program violation occurred. The <a href={reports}>complaint report explanation</a> also states that subjects reflect what complainants reported, which may differ from actual circumstances.</p>
      <p>The administrator&apos;s <a href={handbook}>Consumer Protection Handbook, pages 49–50</a>, also requires approved vendors using designees to maintain an oversight plan covering disclosure signing and contract execution.</p>
      <p>Those records are what would allow regulators and researchers to evaluate Sunrun&apos;s earlier commitments.</p>
      <p>For independent verification, <a href={folder + "/sunrun-il-complaint-extract.csv"} download>download the 409 matching complaint entries</a>, <a href={folder + "/sunrun-il-complaint-summary.csv"} download>annual and status totals</a>, or <a href={folder + "/reproduce-complaint-counts.py"} download>reproduction script</a>. The <a href={folder + "/METHODOLOGY.txt"} data-source-document>source and methodology notes</a> identify the exact workbook snapshot, filters and SHA-256 fingerprints. See also <Link href="/states/illinois">SCR&apos;s Illinois consumer records</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Sunrun has already explained why this matters financially</h2>
      <p>In May 2026, <a href={q1}>Sunrun told investors</a> that its direct sales operation produced higher customer satisfaction, lower net default rates and greater compliance oversight than its affiliate channel.</p>
      <p>By August, <a href={q2}>Sunrun reported second-quarter affiliate volume had fallen more than 70% year over year</a>, reflecting deliberate reductions in partnerships and dealer-market difficulties, including Freedom Forever&apos;s bankruptcy. Separately, the company forecast a full-year affiliate volume decline exceeding 60%.</p>
      <p>Sunrun has identified a relationship between the quality of the sales process and the financial performance of its contracts. Its cited investor presentations, however, do not provide a corresponding breakdown of historical contracts with defective disclosures, disputed consent or corrective action. SCR previously examined <Link href="/research/sunrun-sales-controls-investor-reporting">Sunrun&apos;s sales oversight and investor reporting</Link>.</p>
    </section>

    <section className="info-section">
      <h2>What about the contracts already signed?</h2>
      <p>Bright Planet Solar, the same company identified in Illinois&apos; disclosure manipulation records, was also named in <a href={ctComplaint}>Connecticut&apos;s July 2024 lawsuit</a> alleging unauthorized solar contracts, impersonation and forged signatures.</p>
      <p><a href={ct}>Connecticut&apos;s October 2026 settlement</a> demonstrates why historical consent matters. Sunrun agreed to pay $300,000 to the state, investigate covered fraud complaints, respond within 60 days and provide qualifying consumer relief, with no cap on restitution. The settlement provides for remedies including credits, cash payments, cancellation or system removal. It applies to covered Connecticut consumers and was reached without an admission of liability. Read <Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">SCR&apos;s Connecticut settlement research</Link>.</p>
      <p>New safeguards may improve future sales. They do not establish whether an existing contract was properly executed. The question for 2027 is whether Sunrun can account for the agreements that preceded them, identify the defective ones and disclose what it has done to remedy them.</p>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunSalesSafeguardsBody });
