import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";
import styles from "./archive-report.module.css";

export const story = {
  id: "sunrun-research-archive",
  slug: "sunrun-research-archive",
  href: "/research/sunrun-research-archive",
  title: "Inside Solar Consumer Research’s 22,000-page archive",
  deck: "SCR traced a $26,451 Sunrun claim through a Connecticut judgment and a later foreclosure filing. Compare the charges in 16 cases.",
  summary: "A year-end inventory of SCR’s solar research and a comparison of 16 Sunrun collection lawsuits in Connecticut.",
  seoTitle: "Inside SCR’s 22,000-page solar archive | Sunrun court records",
  seoDescription: "Explore SCR’s research archive and compare Sunrun’s electricity balances, make-whole charges and court claims in 16 Connecticut collection cases.",
  lede: "Solar Consumer Research cataloged 22,044 pages in its year-end inventory. In one Connecticut case, Sunrun sued for $26,451. Its own notice listed $163.58 in unpaid electricity.",
  publishedAt: "December 31, 2026",
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  stateCodes: ["CT"],
  companies: ["Sunrun"],
  topics: ["Solar research archive", "Sunrun collection lawsuits", "Connecticut court records", "Make-whole charges", "Arbitration"],
  author: "Jules Young",
  authorSlug: "jules-young",
  section: "Research",
  featured: true,
} satisfies ResearchStory;

const index = "/cases/sunrun-court-records";
const notices = index + "?finding=Itemized+deactivation+notice";
const collections = index + "?state=Connecticut&topic=Collections+by+Sunrun#ct-collections";
const comparison = "/research-files/SCR-Connecticut-16-cases.csv";

const config = {
  breadcrumbLabel: "Research archive",
  imageAlt: "Solar Consumer Research",
  sources: [
    { name: "Sunrun Legal Record", url: index },
    { name: "Connecticut notices and court filings", url: notices },
    { name: "Notice and complaint comparison", url: comparison },
    { name: "Connecticut judgments and reported liens", url: collections },
    { name: "Arbitration requests", url: index + "/arbitration" },
    { name: "Contract suits filed by Sunrun", url: index + "/collections" },
    { name: "Research methodology", url: "/methodology" },
    { name: "Research technology", url: "/technology" },
  ].map(source => ({ ...source, url: "https://solarcomplaint.com" + source.url })),
};

function ArchiveReport() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb">
      <Link href="/">Home</Link><Link href="/research">Research</Link><span aria-current="page">Research archive</span>
    </nav>

    <section className="info-section">
      <p>Sunrun asked for $26,451 on page 3 of the complaint. Five pages later, a deactivation notice shows where that figure came from. Sunrun listed it as a separate “make-whole” charge, in addition to the electricity balance.</p>
      <p>Sunrun filed the complaint in September 2024. In April 2025, the court approved a $20,000 judgment the parties had agreed to. A lender later reported a Sunrun judgment lien for $20,000 plus costs in a separate foreclosure case. The filings do not say how much Sunrun collected.</p>
      <p><Link href={notices + "#ct-fbt-24-6138085"}>Follow the complaint, notice and judgment in the Connecticut court record</Link></p>
    </section>

    <section className="info-section">
      <h2>What the archive makes possible</h2>
      <p>SCR’s December 31 inventory counted 1,956 PDF files. Some run hundreds of pages. Others are single-page orders that explain how a lawsuit ended. The collection also includes spreadsheets and court indexes that help connect documents filed months apart.</p>
      <p>By year’s end, SCR’s <Link href={index}>public Sunrun index</Link> covered 18 states and territories. Its 282 entries included 260 court cases, 21 regulatory and investigative topics and one advertising review. A single entry can bring together several docket numbers.</p>
      <p>In Connecticut, SCR matched three Sunrun judgments to liens that lenders reported in foreclosure complaints. A researcher adding up the amounts in both sets of filings could easily count the same debt twice. The filings do not establish that a solar debt caused any of the foreclosures.</p>
      <p><Link href={collections}>Compare the three judgments with the lenders’ filings</Link></p>
    </section>

    <section className="info-section">
      <h2>What Sunrun sought in 16 Connecticut lawsuits</h2>
      <p>SCR reviewed 32 Connecticut collection suits filed by Sunrun. In 16 of those files, SCR located deactivation notices that listed electricity payments and make-whole charges separately. That allowed us to compare each notice with the amount Sunrun asked the court to award.</p>
      <table className={styles.amounts}>
        <caption>Amounts across the 16 cases</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">Total</th></tr></thead>
        <tbody>
          <tr><th scope="row">Electricity payments due</th><td>$12,541.17</td></tr>
          <tr><th scope="row">Make-whole charges</th><td>$448,221.00</td></tr>
          <tr><th scope="row">Combined notice amounts</th><td>$460,762.17</td></tr>
          <tr><th scope="row">Amount sought in court</th><td>$457,406.36</td></tr>
        </tbody>
      </table>
      <p>Make-whole charges accounted for 97.3% of the combined amount on the notices. In 11 cases, Sunrun sought both charges. In the other five, the amount in the complaint matched the make-whole charge alone. The electricity balances in those five cases account for the entire $3,355.81 difference.</p>
      <p><Link href={notices}>Review the 16 court files</Link> or <a href={comparison} download>download the comparison (CSV)</a>. The spreadsheet lists each docket, the relevant PDF pages and the amounts used in the calculation. Original court documents may identify the parties.</p>
    </section>

    <section className="info-section">
      <h2>When Sunrun asked for arbitration</h2>
      <p>In 16 of the 39 residential suits against Sunrun in the index, SCR found a motion or demand for arbitration involving Sunrun. That count includes agreed motions. Another 11 requests appeared in individual suits where the records left the residential connection unclear.</p>
      <p>SCR also examined 36 contract lawsuits filed by Sunrun and identified arbitration clauses in 31 of those files. To determine whether a clause applied to a particular dispute, a reader would need to check its wording, any exceptions and the filings in that case.</p>
      <p><Link href={index + "/arbitration"}>Review the arbitration requests</Link> · <Link href={index + "/collections"}>Compare the contract lawsuits</Link></p>
    </section>

    <section className="info-section">
      <h2>How SCR checks the records</h2>
      <p>SCR uses <Link href="/technology">AI and document searches</Link> to locate contract terms and compare amounts across files. For this report, SCR checked the charges against the individual notices and the corresponding complaints. The court records describe the disputes SCR examined. They cannot tell us how often a Sunrun customer faces a collection lawsuit or how much the company recovers nationwide.</p>
      <p>SCR’s Connecticut inventory lists 2,512 court document numbers across 98 dockets. SCR matched 212 of those numbers to saved PDFs. The remaining 2,300 had no matching PDF in the inventory. A court can assign more than one number to copies of the same document.</p>
      <details className={styles.inventory}>
        <summary>How SCR counted 22,044 pages</summary>
        <p>SCR counted PDF files in its December 31, 2026 research inventory, including files inside ZIP archives. The count excludes identical copies. Different versions of a document can contain the same pages. This is SCR’s own inventory of research material, including working copies and reports.</p>
        <table className={styles.amounts}>
          <caption>PDFs by length</caption>
          <thead><tr><th scope="col">Length</th><th scope="col">Files</th><th scope="col">Pages</th></tr></thead>
          <tbody>
            <tr><th scope="row">1 page</th><td>513</td><td>513</td></tr>
            <tr><th scope="row">2–10 pages</th><td>1,038</td><td>4,656</td></tr>
            <tr><th scope="row">11–50 pages</th><td>327</td><td>8,807</td></tr>
            <tr><th scope="row">51–100 pages</th><td>53</td><td>3,444</td></tr>
            <tr><th scope="row">Over 100 pages</th><td>25</td><td>4,624</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">Total</th><td>1,956</td><td>22,044</td></tr></tfoot>
        </table>
        <p><Link href="/methodology">Read SCR’s research methodology</Link></p>
      </details>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config, Body: ArchiveReport });
