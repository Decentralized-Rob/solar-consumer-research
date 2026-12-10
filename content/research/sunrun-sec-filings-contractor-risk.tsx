import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-sec-filings-contractor-risk",
  slug: "sunrun-sec-filings-contractor-risk",
  href: "/research/sunrun-sec-filings-contractor-risk",
  title: "Sunrun’s SEC Filings Warn About Installation Risk. A Roofing Lawsuit Shows Where It Draws the Line.",
  deck: "Sunrun says it is responsible for every energy system installation. In Connecticut, it called a roofing introduction a personal referral and sought reimbursement for money it said it paid the roofer.",
  summary: "Sunrun’s SEC filings, earnings remarks, court filings and Massachusetts permit records show which contractor risks the affiliate sales figures don’t measure.",
  seoTitle: "Sunrun (RUN) Contractor Risk: SEC Filings and Roofing Litigation",
  seoDescription: "Sunrun’s SEC filings describe its installation risk. Court filings and permit records show how it handles roofing tied to solar sales.",
  socialDescription: "Sunrun reports installation risk in its SEC filings. A Connecticut roofing case and Massachusetts permit records show where the company draws the line.",
  stateCodes: [
    "CT",
    "MA"
  ],
  companies: [
    "Sunrun"
  ],
  topics: [
    "Sunrun SEC filings",
    "Sunrun earnings",
    "Sunrun roofing litigation",
    "contractor risk",
    "Mishler v. Sunrun"
  ],
  publishedAt: "December 10, 2026",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "Solar Consumer Research",
  section: "Research"
} satisfies ResearchStory;

const articleConfig = {
  breadcrumbLabel: "Sunrun contractor risk",
  imageAlt: "Solar Consumer Research",
  mentions: [
    { "@type": "Organization" as const, name: "Sunrun Inc." },
    { "@type": "Organization" as const, name: "Leidos Engineering" },
  ],
  sources: [
    { name: "November 2026 quarterly filing", url: "https://www.sec.gov/Archives/edgar/data/1469367/000162828026070158/run-20260930.htm#:~:text=ultimately%20responsible" },
    { name: "Sunrun’s motion", url: "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=32417267#page=6" },
    { name: "Cross-complaint, page 3", url: "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=31145839#page=3" },
    { name: "annual report signed by CEO Mary Powell", url: "https://www.sec.gov/Archives/edgar/data/1469367/000162828026012289/run-20251231.htm#:~:text=ultimately%20responsible" },
    { name: "Powell’s prepared remarks, page 2", url: "https://d1io3yog0oux5.cloudfront.net/_ab2d204c0bc67178567038ae4c22dd7a/sunrun/db/418/4148/conference_call_remarks/Sunrun-3Q2026-PreparedRemarks.pdf#page=2" },
    { name: "Q3 investor slides, page 6", url: "https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/earnings_slides/Sunrun-3Q2026-EarningsPresentation.pdf#page=6" },
    { name: "September 2025", url: "https://www.sec.gov/Archives/edgar/data/2084372/000119312525197301/d940407dex991.htm" },
    { name: "April 2026", url: "https://www.sec.gov/Archives/edgar/data/1469367/000119312526167137/d147968dex991.htm" },
    { name: "signed the April filing", url: "https://www.sec.gov/Archives/edgar/data/1469367/000119312526167137/d147968dabs15g.htm" },
    { name: "complaint", url: "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=30177512" },
    { name: "settled before trial", url: "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33305031" },
    { name: "Lancaster permit portal, roof application 26-00693", url: "https://lancaster.patriotpermitpro.com/index.php?act=process&id=5235" },
    { name: "Bellingham permit portal, roof application 102501", url: "https://permiteyes.us/bellingham/publicview.php" },
    { name: "Massachusetts Chapter 142A, §17", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17" },
    { name: "added in 2024", url: "https://malegislature.gov/Laws/SessionLaws/Acts/2024/Chapter238#:~:text=SECTION%20260" },
    { name: "*Downey v. Chutehall*", url: "https://law.justia.com/cases/massachusetts/court-of-appeals/volumes/88/88massappct795.html" },
    { name: "public BBB exchange over a Leominster installation", url: "https://www.bbb.org/us/ca/san-francisco/profile/solar-energy-equipment-dealers/sunrun-inc-1116-312886/complaints?page=121#:~:text=signed%20a%20change%20order" },
  ],
};

function SunrunContractorRiskBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb">
      <Link href="/">Home</Link><Link href="/research">Research</Link><Link href="/companies/sunrun">Sunrun</Link><span aria-current="page">Contractor risk</span>
    </nav>
    <p className="page-updated">By <Link href="/about">Solar Consumer Research</Link></p>

    <section className="info-section">
      <p>Sunrun’s <a href={"https://www.sec.gov/Archives/edgar/data/1469367/000162828026070158/run-20260930.htm#:~:text=ultimately%20responsible"}>November 2026 quarterly filing</a> says the company is “ultimately responsible as the contracting party for every energy system installation.” In a Connecticut lawsuit, Sunrun argued that a new roof its own site evaluation called for was outside its solar work. It described the salesperson’s introduction to the roofer as a “personal referral.” In another filing in the same case, Sunrun asked to recover money it said it had paid that roofer. <a href={"https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=32417267#page=6"}>Sunrun’s motion</a> · <a href={"https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=31145839#page=3"}>Cross-complaint, page 3</a></p>

      <p>The two positions can coexist. The SEC filing covers responsibility for installing the energy system. The lawsuit concerned who was responsible for replacing the roof before the panels went on. The <a href={"https://www.sec.gov/Archives/edgar/data/1469367/000162828026012289/run-20251231.htm#:~:text=ultimately%20responsible"}>annual report signed by CEO Mary Powell</a> addresses both risks: Sunrun can face liability for leaks where its installers or partners penetrate a roof, and it can lose a sale if a site visit shows the roof needs repair or replacement. The filings don’t show how often Sunrun or its salespeople arrange or fund that earlier work to get a project to installation.</p>
    </section>

    <section className="info-section">
      <h2>Affiliate sales accounted for 12% of Q3 volume</h2>

      <p>On the November earnings call, Powell said Sunrun had reset its affiliate business around partners that could meet its “rigorous standards.” She linked growth in direct sales to better margins and higher customer satisfaction. Sunrun reported that affiliate volume fell 67% from a year earlier and represented 12% of total volume. Those figures show how much business came through the affiliate sales channel. They don’t count outside contractors working on jobs Sunrun sold directly. <a href={"https://d1io3yog0oux5.cloudfront.net/_ab2d204c0bc67178567038ae4c22dd7a/sunrun/db/418/4148/conference_call_remarks/Sunrun-3Q2026-PreparedRemarks.pdf#page=2"}>Powell’s prepared remarks, page 2</a> · <a href={"https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/earnings_slides/Sunrun-3Q2026-EarningsPresentation.pdf#page=6"}>Q3 investor slides, page 6</a></p>

      <p>Sunrun’s financing filings spell out its role after a sale. Leidos Engineering reports submitted in <a href={"https://www.sec.gov/Archives/edgar/data/2084372/000119312525197301/d940407dex991.htm"}>September 2025</a> and <a href={"https://www.sec.gov/Archives/edgar/data/1469367/000119312526167137/d147968dex991.htm"}>April 2026</a> identify Sunrun as responsible for solar design approval, permitting, installation, inspections, grid connection and ongoing service for the systems covered by those reports. Jeanna Steele, Sunrun’s chief legal officer, <a href={"https://www.sec.gov/Archives/edgar/data/1469367/000119312526167137/d147968dabs15g.htm"}>signed the April filing</a> that submitted the Leidos report. The reports do not assign responsibility for a separate roof replacement.</p>
    </section>

    <section className="info-section">
      <h2>A personal referral and a reimbursement claim</h2>

      <p>Christopher Mishler said he never signed a separate roofing contract with New Creation Home Improvements. According to his <a href={"https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=30177512"}>complaint</a>, a Sunrun salesperson described the work as a “complimentary roof upgrade.” Sunrun said it helped schedule the work so the panels could go on after the roof was finished, but maintained it did not supervise the roofer. Its reimbursement request adds a fact to that account: Sunrun said it paid for the roofing work. The payment does not establish who controlled the work. The case <a href={"https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=33305031"}>settled before trial</a>, without a decision on who was liable for the roof.</p>

      <p>In <Link href={"/research/sunrun-solar-design-changes-change-orders"}>Solar Consumer Research’s review of Massachusetts municipal permit attachments</Link>, a Lancaster solar approval package assigned payment and coordination to the homeowner or their contractor. The later roofing agreement put the $12,600 completion payment on a named Sunrun representative. It also said the homeowner would owe the full roof cost within seven days if the solar project was canceled. A Bellingham roofing contract put a $6,800 payment on the Sunrun representative despite different payment language in the solar paperwork. The documents show who was supposed to pay under each agreement; they do not show who ultimately paid. <a href={"https://lancaster.patriotpermitpro.com/index.php?act=process&id=5235"}>Lancaster permit portal, roof application 26-00693</a> · <a href={"https://permiteyes.us/bellingham/publicview.php"}>Bellingham permit portal, roof application 102501</a></p>

      <p>The last paragraph of <a href={"https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17"}>Massachusetts Chapter 142A, §17</a>, <a href={"https://malegislature.gov/Laws/SessionLaws/Acts/2024/Chapter238#:~:text=SECTION%20260"}>added in 2024</a>, counts the conduct of a contractor’s agents, employees, salespeople or subcontractors for purposes of that section “whether or not an express relationship exists,” when the work falls within the contract’s scope. It excludes additional work outside the contract undertaken by separate agreement with the owner. In <a href={"https://law.justia.com/cases/massachusetts/court-of-appeals/volumes/88/88massappct795.html"}>*Downey v. Chutehall*</a>, the Massachusetts Appeals Court held that a homeowner’s oral direction did not excuse a roofing contractor’s building-code violation. Neither authority makes a solar company automatically responsible for every roofer its salesperson recommends.</p>

      <p>A <a href={"https://www.bbb.org/us/ca/san-francisco/profile/solar-energy-equipment-dealers/sunrun-inc-1116-312886/complaints?page=121#:~:text=signed%20a%20change%20order"}>public BBB exchange over a Leominster installation</a> concerns the solar work itself. Sunrun said the homeowner had “signed a change order.” The homeowner said seven panels were dropped from the planned layout on installation day and asked for the signed document. The exchange identifies an agreement signed after installation that adjusted the system size and price. It does not show a signed approval to remove the seven panels before the layout changed.</p>

      <p>Sunrun already tells investors that roof conditions and construction changes can delay installations, raise costs or lead to cancellations. The next earnings call could put numbers to a piece of that risk the affiliate sales figure doesn’t measure: <strong>How many direct sales depend on roof work Sunrun or its salespeople arrange or fund, and what does Sunrun spend when the work has to be redone or the solar sale falls through?</strong></p>
    </section>

    <section className="info-section">
      <h2>Related research</h2>

      <ul><li><Link href="/research/sunrun-q3-2026-earnings">Sunrun Q3 earnings and the contracts behind its financing</Link></li><li><Link href="/research/sunrun-mishler-roofing-lawsuit">Mishler v. Sunrun: the Connecticut court record</Link></li><li><Link href="/companies/sunrun">Sunrun lawsuits, investigations and settlements</Link></li></ul>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunContractorRiskBody });
