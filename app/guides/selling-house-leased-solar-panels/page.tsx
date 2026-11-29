import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../../../components/info-page";
import styles from "./selling-solar.module.css";

const title = "Selling a House With Leased Solar Panels: Buyout or Transfer?";
const description = "Selling a house with leased solar panels or a PPA? Check buyout and transfer options, roof costs, title filings, permits and closing paperwork.";
const path = "/guides/selling-house-leased-solar-panels";
const canonicalUrl = `https://solarcomplaint.com${path}`;
const reviewedDate = "2026-11-29";
const sources = [
  {
    "name": "New York AG solar guide",
    "url": "https://ag.ny.gov/sites/default/files/publications/solar_tips.pdf"
  },
  {
    "name": "California Public Utilities Commission consumer guide",
    "url": "https://www.cpuc.ca.gov/solarguide"
  },
  {
    "name": "Sunrun service transfers",
    "url": "https://www.sunrun.com/moving-made-easy"
  },
  {
    "name": "Connecticut AG servicing announcement",
    "url": "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-new-developments-to-hold-solar-industry-accountable"
  },
  {
    "name": "Sunrun seller guide",
    "url": "https://www.sunrun.com/sites/default/files/Serivce-Transfer-For-Sellers.pdf"
  },
  {
    "name": "Fannie Mae Selling Guide, B2-3-04",
    "url": "https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations"
  },
  {
    "name": "MassCEC home-sale guidance",
    "url": "https://goclean.masscec.com/article/homeowners/buying-or-selling-home-with-solar/"
  },
  {
    "name": "Tesla transfer guidance",
    "url": "https://www.tesla.com/support/energy/solar-panels/after-installation/transferring-ownership"
  },
  {
    "name": "DOE permitting guidance",
    "url": "https://www.energy.gov/cmei/systems/permitting-and-inspection-rooftop-solar"
  },
  {
    "name": "National Grid moving resource",
    "url": "https://www.nationalgridus.com/solar-hub/Moving"
  },
  {
    "name": "Treasury solar lease advisory",
    "url": "https://home.treasury.gov/system/files/136/Guide-Before-You-Sign-a-Solar-Lease-eng.pdf"
  }
];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: {
    title, description, url: path, type: "article",
    publishedTime: reviewedDate, modifiedTime: reviewedDate,
    images: [{ url: "https://solarcomplaint.com/og.png", width: 1200, height: 630, alt: "Solar Consumer Research" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://solarcomplaint.com/og.png"] },
};

export default function SellingHouseLeasedSolarPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${canonicalUrl}#article`,
        headline: title, description, url: canonicalUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
        image: ["https://solarcomplaint.com/og.png"], inLanguage: "en-US",
        datePublished: reviewedDate, dateModified: reviewedDate,
        author: { "@id": "https://solarcomplaint.com/#publisher" },
        publisher: { "@id": "https://solarcomplaint.com/#publisher" },
        isPartOf: { "@id": "https://solarcomplaint.com/#website" },
        about: [{ "@type": "Thing", name: "Selling a home with a solar lease or power purchase agreement" }],
        citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://solarcomplaint.com/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://solarcomplaint.com/guides" },
          { "@type": "ListItem", position: 3, name: "Selling with leased solar", item: canonicalUrl },
        ],
      },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <InfoPage
      eyebrow="Home sale guide"
      title={title}
      shareHref={path}
      lede="Before listing a house with leased solar panels, find out what the buyer would take over and what you would owe if they refuse. Get the signed agreement, transfer requirements and available buyout or prepayment quotes. Share them with your agent before marketing the property."
      byline={<p><small>Solar Consumer Research · Published and source-checked <time dateTime={reviewedDate}>November 29, 2026</time></small></p>}
    >
      <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/guides">Guides</Link><span aria-current="page">Selling with leased solar</span></nav>
      <aside className={styles.tldr} aria-label="TL;DR"><p><strong>TL;DR:</strong> Your contract may allow a transfer to an approved buyer, a system purchase or service prepayment. Prepaying service may leave the panels owned by the provider. Before closing, confirm who pays, when your obligations end, and what remains to resolve with title filings, permits and the utility.</p></aside>
      <p>Selling the house may leave your solar payments in place. New York&#39;s attorney general warns that a sale typically does not release homeowners from remaining loan, lease or PPA payments. Ask the provider what must happen to end your responsibility. <a href="https://ag.ny.gov/sites/default/files/publications/solar_tips.pdf" target="_blank" rel="noopener noreferrer">New York AG solar guide</a></p>
      <p>A power purchase agreement, or PPA, needs the same attention. With a lease, the provider owns the panels and charges scheduled payments. With a PPA, it owns the panels and sells you their electricity. <a href="https://www.cpuc.ca.gov/solarguide" target="_blank" rel="noopener noreferrer">California Public Utilities Commission consumer guide</a></p>
      <section id="transfer-buyout-and-prepayment" className="info-section"><h2>Transfer, buyout and prepayment</h2>
      <p>Read the agreement&#39;s home-sale provisions. For each available option, establish who will own the panels and who will pay after closing.</p>
      <div className={styles.tableWrap} role="region" aria-label="Transfer, buyout and prepayment table" tabIndex={0}><table><caption className={styles.srOnly}>Transfer, buyout and prepayment</caption><thead><tr><th scope="col">Option</th><th scope="col">What changes</th><th scope="col">What to confirm</th></tr></thead><tbody><tr><td>Transfer</td><td>The buyer takes over the agreement.</td><td>Approval requirements, payment terms and completion date.</td></tr><tr><td>Prepay service</td><td>Future service is paid ahead. The provider may keep ownership.</td><td>Service covered, remaining obligations and equipment owner.</td></tr><tr><td>Purchase the system</td><td>Equipment ownership changes under a purchase option.</td><td>Price, ownership documents and continuing warranties or service.</td></tr></tbody></table></div>
      <p>Sunrun says sellers whose buyers decline its agreement can “prepay for the remainder of your service.” Its explanation says power continues through the term, when removal is available. Ask whether the quote buys the equipment or pays ahead for service. <a href="https://www.sunrun.com/moving-made-easy" target="_blank" rel="noopener noreferrer">Sunrun service transfers</a></p>
      <p>If a quote calls the payment a “buyout,” ask the provider to identify the contract provision and explain the result in writing. Check that the documents match what you have agreed to give the buyer.</p>
      </section>
      <section id="how-to-transfer-the-agreement" className="info-section"><h2>How to transfer the agreement</h2>
      <p>First, confirm who manages the account today. Check your latest bill and any notices of a contract transfer. Ask which company handles sale transfers, purchase quotes and title documents. Connecticut&#39;s attorney general has documented solar contracts moving between companies, including after bankruptcies. <a href="https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-new-developments-to-hold-solar-industry-accountable" target="_blank" rel="noopener noreferrer">Connecticut AG servicing announcement</a></p>
      <p>Sunrun&#39;s seller guide says to contact its transfer team as soon as the home is under contract. Its current process calls for buyer and escrow details, digital signatures and a soft credit check. Completion follows the required steps and the close of escrow. <a href="https://www.sunrun.com/sites/default/files/Serivce-Transfer-For-Sellers.pdf" target="_blank" rel="noopener noreferrer">Sunrun seller guide</a> · <a href="https://www.sunrun.com/moving-made-easy" target="_blank" rel="noopener noreferrer">Current instructions</a></p>
      <p>Use your provider&#39;s instructions to track the work:</p>
      <ol><li>Give the buyer the signed agreement and amendments, current payment or rate, annual increases and remaining term.</li><li>Open the transfer request and supply the requested contact and closing details.</li><li>Track outstanding approvals, signatures and payments under a case number and named contact.</li><li>Have the closing professional confirm the required title documents and who pays each charge.</li><li>Keep the signed transfer and written completion notice. Confirm when your responsibility ends and whether a final balance remains.</li></ol>
      <p>If closing moves, check whether the documents or quotes need updating. Have the closing professional record the agreed solar arrangement and address any approval still outstanding.</p>
      </section>
      <section id="how-much-does-a-solar-lease-buyout-cost" className="info-section"><h2>How much does a solar lease buyout cost?</h2>
      <p>Get the price from the provider in writing. The California Public Utilities Commission warns that buying out a lease or PPA “can cost thousands of dollars.” It also advises asking about transfer and early-termination fees. <a href="https://www.cpuc.ca.gov/solarguide" target="_blank" rel="noopener noreferrer">CPUC consumer guide</a></p>
      <p>Where available, request separate equipment-purchase and service-prepayment quotes. Each should state the amount, expiration date, what the payment covers and what obligations continue. Confirm when the contract allows a purchase before promising the buyer an owned system.</p>
      <p>A payment schedule helps show future cost. Here is a hypothetical lease with 15 full years left:</p>
      <div className={styles.tableWrap} role="region" aria-label="How much does a solar lease buyout cost? table" tabIndex={0}><table><caption className={styles.srOnly}>How much does a solar lease buyout cost?</caption><thead><tr><th scope="col">Assumption or result</th><th scope="col">Amount</th></tr></thead><tbody><tr><td>Monthly payment for the next full year</td><td className={styles.number}>$200</td></tr><tr><td>Annual increase</td><td className={styles.number}>2.9%</td></tr><tr><td>Full years remaining</td><td className={styles.number}>15</td></tr><tr><td>Total scheduled payments</td><td className={styles.number}><strong>$44,311.62</strong></td></tr><tr><td>Monthly payment in the final year</td><td className={styles.number}><strong>$298.43</strong></td></tr></tbody></table></div>
      <p>The example assumes twelve equal payments per year, with the first increase after year one. It adds future payments without discounting them to today&#39;s dollars. Utility bills, fees and other adjustments are excluded. A production-based PPA also needs an estimate of future generation.</p>
      <p>The provider&#39;s quote establishes the price of the proposed transaction. The payment total above is a cost illustration.</p>
      </section>
      <section id="what-if-the-buyer-refuses-the-solar-lease" className="info-section"><h2>What if the buyer refuses the solar lease?</h2>
      <p>Find out what the buyer objects to: the payment, annual increases, equipment ownership or a service problem. Get the provider&#39;s available alternatives and prices in writing. Confirm who pays and what the buyer will accept.</p>
      <p>For prepaid service, identify any continuing access, maintenance or end-of-term obligations. Before promising removal, check when the agreement permits it and what it costs. Ask the closing professional to document the arrangement and address delays in approval.</p>
      <p>Roof work needs its own check. New York&#39;s AG warns that solar installation may affect a roof warranty and that removing and reinstalling panels for repairs can add expense. If the buyer&#39;s inspection calls for roof work, request a written removal-and-reinstallation quote. Confirm who may do the work, the schedule and the effect on warranties. <a href="https://ag.ny.gov/sites/default/files/publications/solar_tips.pdf" target="_blank" rel="noopener noreferrer">New York AG solar guide</a></p>
      <p>For Sunrun agreements, see our <Link href="/research/sunrun-25-year-solar-contracts">lease, PPA and buyout overview</Link> and <Link href="/companies/sunrun">Sunrun research center</Link>.</p>
      </section>
      <section id="will-the-agreement-affect-the-buyer-s-mortgage" className="info-section"><h2>Will the agreement affect the buyer&#39;s mortgage?</h2>
      <p>Fannie Mae requires lenders to review the lease or PPA. Its rules exclude third-party-owned panels under these arrangements from the home&#39;s appraised value. Payment treatment depends on the terms:</p>
      <div className={styles.tableWrap} role="region" aria-label="Will the agreement affect the buyer's mortgage? table" tabIndex={0}><table><caption className={styles.srOnly}>Will the agreement affect the buyer&#39;s mortgage?</caption><thead><tr><th scope="col">Agreement</th><th scope="col">Fannie Mae&#39;s debt-to-income treatment</th></tr></thead><tbody><tr><td>Monthly lease</td><td>Include the payment unless it meets the exception below.</td></tr><tr><td>Lease with specified energy delivery for a fixed payment during a given period</td><td>Exclusion requires a production guarantee that compensates the borrower proportionally for an energy shortfall.</td></tr><tr><td>PPA paid solely according to energy produced</td><td>Payments may be excluded.</td></tr></tbody></table></div>
      <p>These rules cover Fannie Mae mortgages. Give the buyer&#39;s lender the full agreement and ask which requirements apply. <a href="https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations" target="_blank" rel="noopener noreferrer">Fannie Mae Selling Guide, B2-3-04</a></p>
      </section>
      <section id="check-title-permits-and-the-utility" className="info-section"><h2>Check title, permits and the utility</h2>
      <p>A UCC-1 financing statement gives public notice of claimed rights in equipment. Depending on the arrangement, it can concern a provider&#39;s ownership or a lender&#39;s security interest. A fixture filing is recorded in local real-estate records. Ask the title company to check for solar filings before listing and identify what must be released, subordinated or otherwise addressed for closing. <a href="https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations" target="_blank" rel="noopener noreferrer">Fannie Mae&#39;s filing definitions</a> · <a href="https://goclean.masscec.com/article/homeowners/buying-or-selling-home-with-solar/" target="_blank" rel="noopener noreferrer">MassCEC home-sale guidance</a></p>
      <p>Charges vary. Tesla lists a <strong>$150 processing fee</strong> for certain title-document releases, when applicable. Confirm your provider&#39;s charge and whether a proposed release is temporary or permanent. <a href="https://www.tesla.com/support/energy/solar-panels/after-installation/transferring-ownership" target="_blank" rel="noopener noreferrer">Tesla transfer guidance</a></p>
      <p>Check permit numbers, inspection results and current status with the local building department. If a permit is open, get a written explanation of what remains and who must supply it. Send that response to the installer and closing professional. Local permitting, inspection and utility connection are distinct steps; local rules vary. <a href="https://www.energy.gov/cmei/systems/permitting-and-inspection-rooftop-solar" target="_blank" rel="noopener noreferrer">DOE permitting guidance</a></p>
      <p>Check the utility&#39;s transfer requirements too. National Grid&#39;s Massachusetts/New York resource identifies Schedule Z and, where applicable, a Notice of Assignment. Massachusetts SMART participants may need more documents. <a href="https://www.nationalgridus.com/solar-hub/Moving" target="_blank" rel="noopener noreferrer">National Grid moving resource</a></p>
      <p>If incentives are involved, confirm who receives them and whether a separate transfer is needed. MassCEC advises buyers of seller-owned systems to discuss the transfer of remaining incentives. Check the solar agreement and program rules for the property&#39;s arrangement. <a href="https://goclean.masscec.com/article/homeowners/buying-or-selling-home-with-solar/" target="_blank" rel="noopener noreferrer">MassCEC incentive guidance</a></p>
      </section>
      <section id="keep-one-solar-file-for-the-sale" className="info-section"><h2>Keep one solar file for the sale</h2>
      <p>Collect the records before listing and keep them current through closing:</p>
      <ul><li>Signed agreement, amendments, current servicer and transfer contact.</li><li>Payment or rate, annual increases, remaining term and written quotes.</li><li>Solar invoices, utility bills and production reports for matching periods.</li><li>Warranties, service records and any roof-work quote.</li><li>Permit status, inspections, utility approvals and incentive records.</li><li>Title documents, signed transfer and written completion notice.</li></ul>
      <p>Show buyers both the solar payment and the utility bill. Treasury&#39;s consumer advisory uses that combined cost when explaining savings. Label the period and any missing records; a buyer&#39;s use and costs can differ. <a href="https://home.treasury.gov/system/files/136/Guide-Before-You-Sign-a-Solar-Lease-eng.pdf" target="_blank" rel="noopener noreferrer">Treasury solar lease advisory</a></p>
      <p>Keep the final invoice. Tesla says it can arrive within two billing cycles and cover lease payments or PPA production through closing. Check the dates and ask the provider to explain any balance. <a href="https://www.tesla.com/support/energy/solar-panels/after-installation/transferring-ownership" target="_blank" rel="noopener noreferrer">Tesla final billing</a></p>
      </section>
    </InfoPage>
  </>;
}
