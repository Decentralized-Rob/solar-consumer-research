import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-solar-design-changes-change-orders",
  slug: "sunrun-solar-design-changes-change-orders",
  href: "/research/sunrun-solar-design-changes-change-orders",
  title: "Sunrun SEC Filings Detail Solar Change Orders and Data Discrepancies",
  deck: "Sunrun described a formal process for revising solar designs in 2015. A 2026 KPMG report documented discrepancies in system sizes and contract-payment data.",
  summary: "Sunrun’s SEC filings describe plan reviews and asset-data discrepancies. Massachusetts permit records reveal conflicting panel counts, roofing scope and payment terms, and changes in PPA language.",
  seoTitle: "Sunrun Solar Panel Changes: SEC Records & Change Orders",
  seoDescription: "Sunrun changed your solar design or panel count? Compare Massachusetts permit records, SEC filings and written change-order and homeowner approval requirements.",
  keywords: ["Sunrun change order", "Sunrun solar design changes", "Sunrun panel count reduced", "Sunrun fewer solar panels", "Sunrun homeowner approval", "Massachusetts solar change order", "solar panel contract changes"],
  openGraphTitle: "Sunrun Solar Design Changes: SEC Records and Change Orders",
  socialDescription: "Sunrun described final-plan reviews in 2015. A 2026 SEC-filed KPMG report records discrepancies in system capacity, payments and escalators.",
  twitterDescription: "What Sunrun’s 2015 design-change process and 2026 KPMG asset-data report show about solar contracts and approvals.",
  lede: "Sunrun told investors it checked final solar designs against signed contracts and processed change orders when needed. Eleven years later, an SEC-filed KPMG report documented discrepancies in the system sizes and payment terms of sampled solar assets. The records show why a homeowner’s approved design and final contract details matter.",
  publishedAt: "October 16, 2026",
  datePublished: "2026-10-16",
  tldr: "KPMG found two sizes for the same system, 1.84 kW and 2.28 kW. Another file listed a monthly payment of $95.72 where the comparison record showed $102.41. The discrepancies alone do not tell us what the customers approved or paid.",
  dateModified: "2026-12-27",
  stateCodes: ["MA"],
  companies: ["Sunrun"],
  topics: ["Sunrun change orders", "solar design changes", "solar panel count", "homeowner approval", "written contract amendments", "home improvement contractor laws"],
  articleSection: "Investigation",
  section: "Research",
  featured: false,
} satisfies ResearchStory;

const sunrunInstallation = "https://www.sunrun.com/solar-panels";
const sec2015 = "https://www.sec.gov/Archives/edgar/data/1469367/000119312515234545/d880891ds1.htm";
const sunrunFaq = "https://www.sunrun.com/go-solar-center/solar-faq";
const secReview2026 = "https://www.sec.gov/Archives/edgar/data/1469367/000119312526318223/d149204dex991.htm";
const kpmgSecuritization = "https://kpmg.com/us/en/capabilities-services/audit-services/structured-finance/securitization.html";
const secGuarantees2026 = "https://www.sec.gov/Archives/edgar/data/1469367/000119312526318237/d129330dex991.htm";
const sunrun10q2026 = "https://www.sec.gov/Archives/edgar/data/1469367/000162828026053366/run-20260630.htm";
const maHicGuidance = "https://www.mass.gov/info-details/home-improvement-contract-sample-language";
const ma142a2 = "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2";
const ma142a17 = "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17";
const lancasterSolar = "https://lancaster.patriotpermitpro.com/index.php?act=process&id=5119";
const lancasterElectrical = "https://lancaster.patriotpermitpro.com/index.php?act=process&id=5120";
const lancasterRoof = "https://lancaster.patriotpermitpro.com/index.php?act=process&id=5235";
const bellinghamPermits = "https://permiteyes.us/bellingham/publicview.php";
const ftc = "https://consumer.ftc.gov/articles/solar-power-your-home";

export const articleConfig = {
  schemaDescription: story.summary,
  breadcrumbLabel: "Sunrun solar design changes",
  imageAlt: "SolarComplaint.com research on Sunrun solar design changes and state written change-order requirements",
  mentions: [
    { "@type": "Organization" as const, name: "Sunrun Inc." },
    { "@type": "AdministrativeArea" as const, name: "Massachusetts" },
  ],
  sources: [
    { name: "Sunrun initial registration statement, June 25, 2015, customer service and operations", url: sec2015, datePublished: "2015-06-25" },
    { name: "Sunrun solar installation and design approval guidance", url: sunrunInstallation, publisher: "Sunrun" },
    { name: "Sunrun FAQ: final design in Contracts & Docs and performance guarantee", url: sunrunFaq, publisher: "Sunrun" },
    { name: "KPMG agreed-upon procedures report dated July 24, 2026, filed with the SEC", url: secReview2026, publisher: "KPMG LLP", datePublished: "2026-07-24" },
    { name: "KPMG U.S. securitization services and agreed-upon procedures", url: kpmgSecuritization, publisher: "KPMG LLP" },
    { name: "Leidos Engineering report on Sunrun agreement performance guarantees, filed July 2026", url: secGuarantees2026, datePublished: "2026-07-24" },
    { name: "Sunrun Form 10-Q for quarter ended June 30, 2026", url: sunrun10q2026, datePublished: "2026-08-05" },
    { name: "Massachusetts OCABR home improvement contract sample language", url: maHicGuidance, publisher: "Massachusetts OCABR" },
    { name: "Massachusetts General Laws chapter 142A, section 2", url: ma142a2, publisher: "Massachusetts Legislature" },
    { name: "Massachusetts General Laws chapter 142A, section 17", url: ma142a17, publisher: "Massachusetts Legislature" },
    { name: "Lancaster, Massachusetts solar permit application 26-00577, original attachments indexed November 18, 2026", url: lancasterSolar },
    { name: "Lancaster electrical permit application 26-00578", url: lancasterElectrical },
    { name: "Lancaster roofing application 26-00693, original contract and permit history", url: lancasterRoof },
    { name: "Bellingham public permit records: solar applications 93018 and 100915, roofing applications 93247 and 102501, and 2025–2026 PPA attachments", url: bellinghamPermits },
    { name: "FTC: Solar Power for Your Home", url: ftc, publisher: "Federal Trade Commission" },
  ],
};

export function SunrunSolarDesignChangesBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/research">Research</Link><Link href="/companies/sunrun">Sunrun</Link><span aria-current="page">Design changes</span></nav>

    <section className="info-section">
      <p><a href={secReview2026} target="_blank" rel="noreferrer">See Exhibit D in KPMG’s report filed with the SEC</a> for the side-by-side values.</p>
      <h2>Sunrun described a formal change-order process</h2>
      <p>In a <a href={sec2015} target="_blank" rel="noreferrer">June 2015 registration statement filed with the SEC</a>, Sunrun described what happened after a homeowner signed a solar agreement. An installer inspected the roof and measured shading, then prepared a final system design. Sunrun said it reviewed those plans against the executed contract and processed a change order when required. It also prepared a second production estimate and modified the homeowner agreement when the expected output changed beyond specified thresholds.</p>
      <p>Sunrun still describes a final-design approval step on its <a href={sunrunInstallation} target="_blank" rel="noreferrer">solar installation page</a>. The company says designers account for conditions identified at the property, make necessary adjustments and obtain the customer&apos;s final approval before plans go to permitting. The 2015 filing and current guidance both describe how revisions are supposed to enter the project record.</p>
    </section>

    <section className="info-section">
      <h2>A 2026 review found discrepancies in solar-asset data</h2>
      <p>In July 2026, <a href={kpmgSecuritization} target="_blank" rel="noreferrer">KPMG LLP</a>, an accounting firm whose structured-finance services include agreed-upon procedures, prepared a <a href={secReview2026} target="_blank" rel="noreferrer">report filed with the SEC</a> for Sunrun Quintus Issuer 2026-2, a solar-asset financing transaction. The SEC filing identifies Sunrun as the company that paid KPMG for the work. KPMG selected 300 assets from a file containing 37,599 systems. Sunrun subsequently supplied a final portfolio file containing 37,595 assets. For the selected systems, KPMG compared specified data fields with material Sunrun provided, including contracts, design plans, amendments and change-order documents where available.</p>
      <p>The report&apos;s Exhibit D lists discrepancies remaining after Sunrun revised the data. One selected system was recorded at <strong>1.84 kW</strong> in the final file, compared with <strong>2.28 kW</strong> in the supplied comparison information. Another was recorded at <strong>11.13 kW</strong> against <strong>10.92 kW</strong>. These figures describe differences in the records reviewed, rather than a count of panels on a homeowner&apos;s roof.</p>
      <p>Other differences concerned payment terms. For one sampled agreement, the first-year monthly payment was <strong>$95.72</strong> in the data file and <strong>$102.41</strong> in the supplied information. For another, an annual escalator appeared as <strong>2.90%</strong> in the data and <strong>3.90%</strong> in the comparison material. The original review also recorded 108 inverter-manufacturer exceptions that Sunrun attributed to an Excel formula error; those entries were absent from the final exception table.</p>
      <p>KPMG was hired to compare specified information used in the financing transaction. Its report says it made no representation about whether the customer contracts had been validly executed. It also did not inspect installed systems or determine whether individual homeowners had approved revised designs. The reported discrepancies establish differences between a financial data file and the material used to check it.</p>
    </section>

    <section className="info-section">
      <h2>Massachusetts permit investigation: 20 panels or 14?</h2>
      <p>SolarComplaint.com&apos;s November 18 review of original municipal permit attachments in Lancaster, Massachusetts identified conflicting equipment specifications in a Sunrun project. The customer approval and work-assignment package generated August 25, 2026 lists 20 panels and 8.2 kW. The submitted solar plan set lists the same capacity and panel count on its cover and electrical diagram, but its site-plan table on page 2 lists 14 modules. The battery illustration on page 3 identifies Franklin equipment, while the cover and electrical diagram specify a Tesla Powerwall 3.</p>
      <p>The town issued solar permit S-2026-0030 and wiring permit E-2026-147 on September 14. The source records are the <a href={lancasterSolar} target="_blank" rel="noreferrer">solar application 26-00577 and its attachments</a> and the <a href={lancasterElectrical} target="_blank" rel="noreferrer">electrical application 26-00578</a>. The relevant downloaded attachments are the customer approval/work assignment (PDF page 2) and solar plans (PDF pages 1, 2, 3 and 5). The conflicting entries establish a discrepancy within the submitted paperwork; they do not establish the equipment actually installed or whether a later revision was approved.</p>
      <p>For this project, the records that would resolve the discrepancy are the controlling dated plan revision, the corresponding customer approval or written change order, any amended permit and the final equipment or inspection record. Unlike the KPMG asset-data exceptions, these are discrepancies within a municipal project file. Both illustrate why a single field in a permit or portfolio cannot establish which design a customer agreed to.</p>
    </section>


    <section className="info-section">
      <h2>When the solar design requires roof work: three Massachusetts permit files</h2>
      <p>The Lancaster project also has a separate roofing agreement. Comparing that agreement with the Sunrun customer approval package (CAP) raises a second question: who approved the scope of the roof work and its cost? Two Bellingham projects provide additional examples of why those documents need to be read together.</p>
      <h3>Lancaster: $12,600 roofing agreement after solar approval</h3>
      <p>The August 25, 2026 CAP requires an entire-home reroof, states that plywood is not needed and assigns responsibility for permits, payment, coordination and inspections to the customer or their contractor (page 4). A later roofing agreement dated October 22, filed with <a href={lancasterRoof} target="_blank" rel="noreferrer">roof application 26-00693</a>, assigns the $12,600 completion payment to a named Sunrun representative acting as authorized agent, with no homeowner payment at completion (pages 2–3). It also makes the homeowner responsible for the full roof cost within seven calendar days if the solar project is canceled. The roofing agreement calls for a deck inspection after tear-off and provides for additional approved decking work at $75 per unit (page 1).</p>
      <p>The homeowner signature line is blank, while a DocuSign signature displaying the homeowner&apos;s name appears on the authorized agent line (page 4). The recovered packet does not include the completion certificate. The documents leave open who authorized the later roofing terms and whether any revised roofing scope was approved.</p>
      <h3>Bellingham: 19 roofing squares in the CAP, 17 in the contract</h3>
      <p>A CAP generated July 29, 2026 specifies an entire-home roof replacement of 19 squares across four roof planes (page 4). The later roofing contract dated October 26 specifies 17 squares (page 1) and a $6,800 price (page 2). Its payment clause reads, &ldquo;Sunrun rep is solely responsible for payment.&rdquo; The CAP assigns payment and coordination responsibility to the homeowner or their contractor. The roof agreement&apos;s Adobe audit report (page 4) records delivery to the Sunrun sales consultant&apos;s email account and the homeowner&apos;s name being entered during signing. It does not independently identify who operated the device or establish whether that person had permission.</p>
      <p>Source: <a href={bellinghamPermits} target="_blank" rel="noreferrer">Bellingham PermitEyes public records</a>, solar application 100915 (permit S-26-0074) and roofing application 102501, attachments recovered November 26, 2026. The documents do not explain the two-square difference or establish the roof area actually replaced.</p>
      <h3>Bellingham: $6,600 solar subsidy and customer-managed roofing</h3>
      <p>In a separate 2025 project, a Sunrun CAP dated June 25 identifies customer-managed roof work (page 3). A July 14 roofing agreement lists a $0 homeowner price and a $6,600 Sunrun subsidy (page 2), with repayment due within seven calendar days if the subsidizing solar project is canceled (page 3). The agreement&apos;s apparent homeowner signature is an embedded cursive font text object, with a misspelling of the printed name; the recovered five-page agreement contains no electronic signing certificate (page 5). The font alone does not establish who entered or adopted the signature.</p>
      <p>Source: <a href={bellinghamPermits} target="_blank" rel="noreferrer">Bellingham PermitEyes public records</a>, solar application 93018 (S-25-0071) and roof application 93247 (R-25-0410), attachments recovered November 21, 2026.</p>
      <p>These three project files were selected because the records connect roof work to Sunrun solar projects. They are not a representative sample. The paperwork establishes discrepancies in scope, payment terms and signing records, not proof of unauthorized changes, actual payment or the identity of the person signing. A later arrangement could explain some differences. The question is whether a dated record explains the change and shows the applicable parties&apos; approval.</p>
      <p>For other disputes involving roof work and solar agreements, see the <Link href="/research/sunrun-mishler-roofing-lawsuit">Mishler roofing lawsuit</Link> and the <Link href="/companies/sunrun">Sunrun lawsuits, settlements and enforcement record</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Sunrun changed its own change-order language between 2025 and 2026</h2>
      <p>Massachusetts permit attachments also contain different versions of Sunrun power purchase agreements. A Bellingham agreement signed August 7, 2025 (TPO_1.17, PDF page 8) begins its change-order procedure with &ldquo;If Sunrun requests a modification to the terms of the Agreement&rdquo;. A Bellingham agreement signed May 13, 2026 (TPO_V1_1.0, PDF page 8) adds two limitations: &ldquo;certain terms&rdquo; and &ldquo;prior to installation&rdquo;. Both versions retain written notice, a request for execution, an example involving a greater-than-3% production change and a five-business-day assumed-acceptance provision.</p>
      <p>The August 2025 agreement also says all parties will sign updated documentation if the customer proceeds with required home upgrades. No equivalent sentence appears in the corresponding rewritten May 2026 home-upgrade section. Another Bellingham agreement signed November 10, 2025 (TPO_1.22, PDF page 10) expressly requires consent for upgrades requiring additional payment. The corresponding May 2026 paragraph (PDF page 7) instead specifies when payment for completed work is due.</p>
      <p>Source: <a href={bellinghamPermits} target="_blank" rel="noreferrer">Bellingham public permit attachments</a>, identified by the signing dates and template versions above. These are observed differences between recovered documents. Some intervening permit attachments are incomplete, so the records do not establish a companywide rollout date or why the language changed. A contract&apos;s three-percent example is not the Massachusetts statutory test for a material change, and a revised contract form does not itself remove applicable statutory requirements.</p>
      <p>Compare these clauses with the payment and guarantee provisions in <Link href="/research/sunrun-25-year-solar-contracts">Sunrun&apos;s long-term solar agreements</Link> and the <Link href="/companies/sunrun">Sunrun lawsuits and settlements research center</Link> for the wider record of contract disputes.</p>
    </section>

    <section className="info-section">
      <h2>Why the final design matters to homeowners</h2>
      <p>Panel count is only one part of a solar design. Panel wattage, roof placement and the production model determine the system&apos;s capacity and expected annual generation. The final agreement also sets the payment terms and any production guarantee. In a <a href={secGuarantees2026} target="_blank" rel="noreferrer">separate 2026 engineering review filed with the SEC</a>, sampled newer Sunrun agreements carried guarantee percentages of 90%, 85% or 0%, depending on the contract.</p>
      <p>That makes the approved layout, system capacity, projected production, guarantee and price important records to compare whenever a design changes. Sunrun&apos;s 2015 filing described an internal process for revising those documents. KPMG&apos;s 2026 report shows that some system and payment information supplied for financing still differed across records after revisions.</p>
    </section>

    <section className="info-section">
      <h2>Massachusetts law requires written modifications for covered work</h2>
      <p><a href={ma142a2} target="_blank" rel="noreferrer">Massachusetts General Laws Chapter 142A, Section 2</a> requires written, signed contracts for covered residential contracting work over $1,000. The state&apos;s <a href={maHicGuidance} target="_blank" rel="noreferrer">home improvement contract guidance</a> says modifications must be in writing and agreed to by both parties. For changes covered by that requirement, a phone conversation alone does not provide the written modification. <a href={ma142a17} target="_blank" rel="noreferrer">Section 17(2)</a> separately prohibits material departures from agreed plans or specifications without the homeowner&apos;s consent.</p>
      <p>A written modification and the homeowner&apos;s consent address related requirements. The relevant contracts must first be identified: home improvement work and a solar lease or power purchase agreement can involve different agreements and parties. A document titled &ldquo;change order&rdquo; is one way of recording a modification, but the title of the document does not replace the need to show what was changed and what both parties agreed to.</p>
    </section>

    <section className="info-section">
      <h2>Following the paper trail</h2>
      <p>Homeowners can compare the original sales proposal and executed contract with the final layout, building permits, utility interconnection records and installed equipment list. Sunrun&apos;s <a href={sunrunFaq} target="_blank" rel="noreferrer">customer FAQ</a> directs customers to agreement and design documents in the app or online account. The comparison should cover panel models and quantities, total capacity in kilowatts, projected annual generation, production guarantees and payment terms.</p>
      <p>For projects involving roofing, also compare the work-assignment package with the roofer&apos;s contract, including the scope, price, named payer, signature fields and electronic audit trail. Request any separate change order and proof of acceptance; a permit record is not a substitute for those documents.</p>
      <p>When those details changed, the next record to locate is the dated modification or other written approval of the revised specifications. That document connects the proposed system to the design ultimately submitted and installed. It is the practical question raised by Sunrun&apos;s own process and the differences documented in the SEC-filed asset review.</p>
    </section>

    <section className="info-section">
      <h2>What to request when Sunrun changes your design or required roof work</h2>
      <ul>
        <li>The signed original agreement, customer approval package and each dated amendment or change order.</li>
        <li>Every design revision, with panel count, equipment models, system capacity, production estimate and revised payment terms.</li>
        <li>The related roofing permit and contract, including original scope, additional-work authorization and any revised price or subsidy agreement.</li>
        <li>Electronic signing completion certificates and audit reports, rather than signature appearances alone.</li>
        <li>Final invoices, proof of payment, inspection records and the installed equipment list.</li>
      </ul>
      <p>Ask for a written explanation of which version controls and when the homeowner approved each material change. For Massachusetts-specific complaint and document requests, use the <Link href="/guides/massachusetts-sunrun-complaint">Massachusetts Sunrun complaint center</Link>.</p>
    </section>

    <section className="info-section">
      <h2>Primary sources</h2>
      <p><a href={sec2015} target="_blank" rel="noreferrer">Sunrun&apos;s 2015 registration statement</a> describes plan reviews and change orders. The <a href={secReview2026} target="_blank" rel="noreferrer">July 2026 KPMG report</a> identifies records and financial attributes checked for sampled solar assets, and the <a href={secGuarantees2026} target="_blank" rel="noreferrer">July 2026 engineering report</a> describes performance guarantees. See also <a href={sunrun10q2026} target="_blank" rel="noreferrer">Sunrun&apos;s August 2026 Form 10-Q</a>, its <a href={sunrunFaq} target="_blank" rel="noreferrer">current FAQ</a> and the <a href={ftc} target="_blank" rel="noreferrer">FTC&apos;s solar consumer guidance</a>.</p>
      <p>Massachusetts sources: <a href={ma142a2} target="_blank" rel="noreferrer">Chapter 142A, Section 2</a>, <a href={ma142a17} target="_blank" rel="noreferrer">Section 17</a> and <a href={maHicGuidance} target="_blank" rel="noreferrer">state home improvement contract guidance</a>.</p>
    </section>

    <section className="info-section">
      <h2>Related SolarComplaint.com research</h2>
      <p>Read <Link href="/companies/sunrun">SolarComplaint.com&apos;s Sunrun research</Link>, the investigation of <Link href="/research/sunrun-25-year-solar-contracts">Sunrun&apos;s long-term solar contracts</Link> and <Link href="/states/massachusetts">Massachusetts solar consumer resources</Link>. If your system was changed, use the <Link href="/guides/massachusetts-sunrun-complaint">Massachusetts Sunrun complaint center</Link> and <Link href="/guides/massachusetts-solar-complaint">Massachusetts complaint filing guide</Link> to organize the documents and contact the Attorney General.</p>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunSolarDesignChangesBody });
