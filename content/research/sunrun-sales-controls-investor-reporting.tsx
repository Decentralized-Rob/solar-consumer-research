import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-sales-controls-investor-reporting",
  slug: "sunrun-sales-controls-investor-reporting",
  href: "/research/sunrun-sales-controls-investor-reporting",
  title: "Sunrun’s Decade of Sales Scrutiny: FBI Investigation, Board Oversight and Executive Pay",
  deck: "Newly recovered federal records trace Sunrun’s 2017 cancellation investigation, five-year governance reforms and the reduction in customer satisfaction’s weight in executive bonuses.",
  summary: "Sunrun’s 2017 FBI investigation, $2.5 million securities settlement, 2019 board oversight reforms and 2021–2026 executive incentive changes put consumer disputes into historical context.",
  seoTitle: "Sunrun FBI Investigation, Board Oversight and Executive Pay",
  seoDescription: "Original FBI records, Sunrun’s 2019 governance settlement and SEC proxies reveal a decade of scrutiny over cancelled contracts, customer experience and executive incentives.",
  keywords: ["Sunrun shareholder lawsuit", "Sunrun sales controls", "Sunrun vendor oversight", "Sunrun securities litigation", "Sunrun contract cancellations", "Sunrun SEC disclosures", "Sunrun Arizona settlement", "Sunrun Connecticut settlement", "Sunrun FBI investigation", "Sunrun board oversight", "Sunrun executive bonuses"],
  openGraphTitle: "Sunrun’s Decade of Sales Scrutiny: FBI Investigation and Board Oversight",
  socialDescription: "Federal records show a 2019 commitment to board-level customer-experience reporting. Sunrun later reduced customer-satisfaction bonus weighting.",
  twitterDescription: "Original FBI records and SEC proxies trace Sunrun’s cancellation controversy, its 2019 governance settlement and executive pay metrics.",
  lede: "Sunrun faced a federal investigation over customer cancellations in 2017. Two years later it agreed to five years of governance reforms. Its subsequent SEC proxies show how the weight given to customer satisfaction in executive bonuses changed while consumer disputes continued.",
  publishedAt: "November 5, 2026",
  datePublished: "2026-11-05",
  dateModified: "2026-12-26",
  tldr: "Sunrun faced federal investigations and shareholder litigation over customer-cancellation reporting. A 2019 court-approved settlement required periodic board reporting on customer experience for at least five years, subject to exceptions. Executive bonus disclosures later show that the weighting of customer satisfaction fell from 30% in 2022 to 10% in 2024, when the customer-anniversary measure was removed. State contract-fraud allegations continued during that period.",
  updateSummary: "Added the original FBI opening and closing records, the 2019 governance settlement and final judgment, the 2015–2016 booking-method comparison, and five years of executive incentive disclosures.",
  stateCodes: [],
  companies: ["Sunrun"],
  topics: ["Sunrun sales practices", "Sunrun investor reporting", "third-party contractor oversight", "shareholder litigation", "customer cancellations", "solar consumer enforcement", "FBI investigation", "board oversight", "executive compensation", "Net Promoter Score"],
  author: "Jules Young",
  authorSlug: "jules-young",
  section: "Research",
  featured: false,
} satisfies ResearchStory;

const sec2021 = "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-22-000033/run-20211231.htm";
const sec2026 = "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070158/run-20260930.htm";
const sec2018 = "https://www.sec.gov/Archives/edgar/data/1469367/000146936719000041/sunrun10k2018.htm";
const sec2019 = "https://www.sec.gov/Archives/edgar/data/1469367/000146936719000094/sunrun10q2019q1.htm";
const sec2019annual = "https://www.sec.gov/Archives/edgar/data/1469367/000146936720000061/sunrun10k2019.htm";
const judge2018 = "https://docs.justia.com/cases/federal/district-courts/california/candce/3:2017cv02537/311169/90";
const proxy2019 = "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-19-000082/sunrunproxy2019.htm";
const proxy2026 = "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-26-000029/run-20260415.htm";
const wsj = "https://www.wsj.com/articles/solar-company-sunrun-was-manipulating-sales-data-say-former-managers-1495445402";
const sfbt = "https://www.bizjournals.com/sanfrancisco/bizwomen/news/latest-news/2017/05/solar-company-manipulated-sales-data-former.html";
const slovin = "https://www.govinfo.gov/content/pkg/USCOURTS-cand-4_15-cv-05340/pdf/USCOURTS-cand-4_15-cv-05340-9.pdf";
const slovinOrder = "https://law.justia.com/cases/federal/district-courts/california/candce/4%3A2015cv05340/293131/213/";
const ct = "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief";
const az = "https://www.azag.gov/sites/default/files/2025-06/2025-05-22%20SUNRUN%20STIPULATED%20CONSENT%20AGREEMENT.pdf";
const gbh = "https://www.wgbh.org/news/local/2025-04-28/solar-panel-company-accused-of-shady-business-in-massachusetts";
const wfsb = "https://www.wfsb.com/2024/07/18/exclusive-ct-attorney-general-files-lawsuit-against-sunrun/";
const cbs = "https://www.cbsnews.com/texas/news/texas-investigation-rooftop-solar-industry-cbs-news-texas/";
const utilityDive = "https://www.utilitydive.com/news/sunrun-rooftop-solar-battery-earnings/827458/";

export const articleConfig = {
  breadcrumbLabel: "Sunrun sales oversight and shareholder cases",
  imageAlt: "Sunrun sales controls and litigation, 2015 to 2026",
  sources: [
    { name: "FBI case opening, June 5, 2017, released February 2022", url: "https://www.plainsite.org/documents/download.html?id=3dd607#page=7", datePublished: "2017-06-05" },
    { name: "FBI case closing memorandum", url: "https://www.plainsite.org/documents/download.html?id=3dd607#page=15", datePublished: "2018-12-28" },
    { name: "FBI import form recording December 14, 2018 consumer tip", url: "https://www.plainsite.org/documents/download.html?id=3dd607#page=11", datePublished: "2021-04-14" },
    { name: "Fink consolidated amended complaint, paragraphs 24\u201333", url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.311169/gov.uscourts.cand.311169.45.0_1.pdf#page=8", datePublished: "2017-09-25" },
    { name: "Sunrun 2015 Form 10-K, booked and deployed megawatts", url: "https://www.sec.gov/Archives/edgar/data/1469367/000156459016014482/run-10k_20151231.htm" },
    { name: "Sunrun 2016 Form 10-K, revised booking methodology", url: "https://www.sec.gov/Archives/edgar/data/1469367/000156459017003704/run-10k_20161231.htm", datePublished: "2017-03-08" },
    { name: "Sklar/Olsen first preliminary approval denial", url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.34.0.pdf", datePublished: "2019-06-07" },
    { name: "Sklar/Olsen amended stipulation appended to court order", url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.37.0.pdf#page=11", datePublished: "2019-08-29" },
    { name: "Sklar/Olsen final approval memorandum describing September stipulation", url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.42.0.pdf#page=13" },
    { name: "Sklar/Olsen final judgment", url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.46.0_1.pdf#page=2", datePublished: "2019-11-29" },
    { name: "2022 proxy, 2021 incentive metrics", url: "https://www.sec.gov/Archives/edgar/data/1469367/000146936722000072/sunrunproxy2022v2.htm" },
    { name: "2023 proxy, 2022 incentive metrics", url: "https://www.sec.gov/Archives/edgar/data/1469367/000146936723000106/run-20230417.htm", datePublished: "2023-04-17" },
    { name: "2024 proxy, 2023 incentive metrics", url: "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-24-000082/run-20240429.htm", datePublished: "2024-04-29" },
    { name: "2025 proxy, 2024 incentive metrics", url: "https://www.sec.gov/Archives/edgar/data/1469367/000146936725000094/run-20250429.htm", datePublished: "2025-04-29" },
    { name: "2025 proxy, 2024 actual bonus performance chart", url: "https://www.sec.gov/Archives/edgar/data/1469367/000146936725000094/run-20250429_g51.jpg", datePublished: "2025-04-29" },
    { name: "2026 proxy, 2025 incentive metrics and 2026 plan", url: "https://www.sec.gov/Archives/edgar/data/1469367/000146936726000029/run-20260415.htm", datePublished: "2026-04-15" },
    { name: "Sunrun 2025 Impact Report, page 11 (public copy)", url: "https://docs.publicnow.com/viewDoc?filename=123361%5CEXT%5CCB471EB9E6CD4B650346CE195D36F8B8D44C51B2_516E94BECFFD26C37E4CA38344BCDA22A424FD30.PDF#page=11" },
    { name: "Illinois Shines 2025 annual consumer complaints and disciplinary actions report", url: "https://illinoisshines.com/wp-content/uploads/2026/03/CONSUMER-COMPLAINTS-DISCIPLINARY-ACTIONS-ANNUAL-REPORT-2025.pdf" },
    { name: "Connecticut state complaint", url: "https://portal.ct.gov/-/media/ag/press_releases/2024/2024-07-01-sunrun-complaint.pdf#page=5", datePublished: "2024-07-01" },

    { name: "Sunrun 2018 Form 10-K, securities settlement record", url: sec2018 },
    { name: "Sunrun first-quarter 2019 Form 10-Q, federal securities settlement", url: sec2019 },
    { name: "Sunrun 2019 Form 10-K, shareholder derivative governance changes", url: sec2019annual },
    { name: "In re Sunrun Inc. Securities Litigation, order dated July 19, 2018", url: judge2018, datePublished: "2018-07-19" },
    { name: "Sunrun 2019 proxy statement, sales-incentive controls", url: proxy2019 },
    { name: "Sunrun 2026 proxy statement, sales ethics", url: proxy2026 },
    { name: "Sunrun 2021 annual report, partner standards", url: sec2021 },
    { name: "Sunrun September 2026 10-Q, contractor risk", url: sec2026, datePublished: "2026-11-04" },
    { name: "Wall Street Journal, original interviews with former Sunrun managers", url: wsj, datePublished: "2017-05-22" },
    { name: "San Francisco Business Times follow-up on cancellation reporting", url: sfbt, datePublished: "2017-05-24" },
    { name: "Slovin v. Sunrun filed compliance stipulation", url: slovin },
    { name: "Slovin final approval order", url: slovinOrder, datePublished: "2019-07-19" },
    { name: "Arizona May 2025 Sunrun consent agreement", url: az, datePublished: "2025-05-22", publisher: "Arizona Attorney General" },
    { name: "Connecticut October 2026 Sunrun settlement", url: ct, datePublished: "2026-10-23", publisher: "Connecticut Attorney General" },
    { name: "GBH News Massachusetts Sunrun court investigation", url: gbh, datePublished: "2025-04-28" },
    { name: "WFSB I-Team on Sunrun outside sales and installation partners", url: wfsb, datePublished: "2024-07-18" },
    { name: "CBS News Texas solar consumer investigation", url: cbs, datePublished: "2026-04-30" },
    { name: "Utility Dive Sunrun affiliate sales transition", url: utilityDive, datePublished: "2026-08-10" },
  ],
};

export function SunrunSalesControlsBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/research">Research</Link><Link href="/companies/sunrun">Sunrun</Link><span aria-current="page">Sales controls</span></nav>

    <section className="info-section">
      <p>Sunrun&apos;s sales practices were an investor issue well before the current wave of signature disputes. In May 2017, former sales managers told <a href={wsj} target="_blank" rel="noreferrer">The Wall Street Journal</a> that canceled solar contracts were kept in company sales reports longer than they should have been around the company&apos;s 2015 initial public offering. <a href={sfbt} target="_blank" rel="noreferrer">The San Francisco Business Times</a> reported additional accounts and Sunrun&apos;s response: the company said its review of audit records found no evidence for the specific claim that cancellation dates had been moved to 2099.</p>
      <p>Investors sued. They wanted to know whether customers who had already canceled their agreements were still being counted in reported business metrics. The case reached a question that has followed Sunrun for years: what do the company&apos;s customer records say, and when did management know?</p>
    </section>

    <section className="info-section">
      <h2>Two securities settlements, two different cases</h2>
      <p>A California state securities case challenged statements associated with Sunrun&apos;s 2015 IPO, including business practices and later allegations concerning cancellations. It settled for <strong>$32 million</strong> in 2018. Sunrun&apos;s <a href={sec2018} target="_blank" rel="noreferrer">2018 annual report</a> records the settlement, including $30.1 million funded by insurers.</p>
      <p>A separate federal case challenged Sunrun&apos;s cancellation reporting in its 2015–2017 disclosures. On July 19, 2018, Judge Vince Chhabria <a href={judge2018} target="_blank" rel="noreferrer">dismissed the amended complaint with leave to amend</a>. The plaintiffs needed stronger facts connecting cancellations to published metrics and to what senior executives knew. The parties later settled for <strong>$2.5 million</strong>, funded by insurers, as disclosed in Sunrun&apos;s <a href={sec2019} target="_blank" rel="noreferrer">2019 quarterly report</a>.</p>
      <p>Shareholder derivative cases brought by the Barbara Sue Sklar Living Trust and Olsen then led to a 2019 settlement requiring corporate governance measures. Sunrun recorded those obligations in its <a href={sec2019annual} target="_blank" rel="noreferrer">2019 annual report</a>. The original governance terms and final judgment are now available, as described below.</p>
    </section>


    <section className="info-section" id="fbi-investigation">
      <h2>The FBI investigated how Sunrun counted customers</h2>
      <p>The <a href="https://www.plainsite.org/documents/download.html?id=3dd607#page=7">FBI’s June 5, 2017 case-opening record</a> identifies Sunrun and SolarCity as subjects in a corporate-fraud investigation concerning the accuracy of reported customer totals and whether cancellations were reflected. The file also refers to an SEC inquiry and complaints about aggressive sales practices. These were distinct investigative authorities.</p>
      <p>The <a href="https://storage.courtlistener.com/recap/gov.uscourts.cand.311169/gov.uscourts.cand.311169.45.0_1.pdf#page=8">September 2017 consolidated shareholder complaint, paragraphs 24–33</a> alleged that management instructed sales managers to defer recording cancellations, and that projects known to be unsuitable for installation remained active in the sales pipeline. The complaint recounted former managers’ accounts, including one manager describing approximately 200 unprocessed cancellations in Hawaii; that regional estimate is not a national cancellation count. The allegations were not established at trial.</p>
      <p>Sunrun’s own reports show a change in the booking measurement. Its <a href="https://www.sec.gov/Archives/edgar/data/1469367/000156459016014482/run-10k_20151231.htm">2015 Form 10-K</a> reported 273.8 MW booked in 2015. Its <a href="https://www.sec.gov/Archives/edgar/data/1469367/000156459017003704/run-10k_20161231.htm">2016 Form 10-K</a> changed the metric in Q4 2016 to confirmed notices to proceed after site assessment and system design, net of cancellations. Under the new definition the 2015 figure was 229 MW, 16.4% lower than previously reported. Deployed capacity remained approximately 203 MW. The difference reflects a change in measurement, not a finding that 44.8 MW of contracts were canceled or a GAAP restatement.</p>
      <p>The <a href="https://www.plainsite.org/documents/download.html?id=3dd607#page=15">December 28, 2018 FBI closing memorandum</a> says federal prosecutors declined to pursue the case on September 26 because of a lack of resources and records no outstanding leads or evidence. No criminal charges are shown in this file. The memorandum does not establish the disposition of the separate SEC inquiry.</p>
      <p>A separate <a href="https://www.plainsite.org/documents/download.html?id=3dd607#page=11">FBI intake record on pages 11–12</a> describes a December 14, 2018 caller alleging that a homeowner’s signature was forged on a 20-year Sunrun agreement and the system substantially underproduced. The complaint was imported in April 2021 into the inactive case. It is a reported allegation, not an FBI finding. The original government records were released through FOIA in February 2022 and are available as a public copy.</p>
    </section>

    <section className="info-section" id="governance-settlement">
      <h2>Sunrun agreed to five years of board-level customer oversight</h2>
      <p>The shareholder derivative cases <em>Sklar</em> and <em>Olsen</em> were separate from the $2.5 million securities settlement. On June 7, 2019, Judge Vince Chhabria <a href="https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.34.0.pdf">denied preliminary approval</a> because the settlement papers did not adequately establish the value of the claims or explain how the proposed reforms addressed them. The judge subsequently required a narrower release.</p>
      <p>The <a href="https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.37.0.pdf#page=11">August 29, 2019 court-filed amended stipulation, section V(2.1)(2)</a> states:</p>
      <blockquote><p>On a periodic basis, a member of the Company’s executive team will present the Board with information regarding customer experiences</p></blockquote>
      <p>The stipulation also specified at least four regular board meetings annually, independent-director executive sessions and restrictions on materially changing the reforms for five years, subject to limited exceptions. The <a href="https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.42.0.pdf#page=13">final approval motion, pages 13–15</a> confirms that the September 5 amended stipulation required reporting on customer experience and that the reforms would remain in effect for at least five years from the effective date. On November 29, 2019, the judge <a href="https://storage.courtlistener.com/recap/gov.uscourts.cand.313640/gov.uscourts.cand.313640.46.0_1.pdf#page=2">entered final judgment</a> directing performance of the settlement terms and retaining jurisdiction over implementation. The settlement was not an admission of liability.</p>
      <p>The <a href="https://portal.ct.gov/-/media/ag/press_releases/2024/2024-07-01-sunrun-complaint.pdf#page=5">Connecticut Attorney General’s July 2024 complaint</a> alleging forged signatures, impersonation and unpermitted installations arose during that five-year period. The existence of the later complaint does not establish whether the board received required reports or whether any settlement obligation was breached. The public records do not reveal the content of those board presentations.</p>
    </section>

    <section className="info-section" id="executive-incentives">
      <h2>Customer satisfaction fell from 30% to 10% of executive bonus targets</h2>
      <p>Sunrun’s annual proxy statements show how it weighted customer experience relative to financial performance. The percentages below are shares of target annual cash bonus opportunities, not customer complaint rates or the total compensation package.</p>
      <div className="gl-table-wrap"><table><caption>Customer-experience weighting in Sunrun’s annual executive cash bonus plan</caption><thead><tr><th scope="col">Performance year</th><th scope="col">New-customer NPS</th><th scope="col">Anniversary NPS</th><th scope="col">Total</th></tr></thead><tbody>
        <tr><th scope="row"><a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936722000072/sunrunproxy2022v2.htm">2021</a></th><td>10%</td><td>10%</td><td>20%</td></tr>
        <tr><th scope="row"><a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936723000106/run-20230417.htm">2022</a></th><td>20%</td><td>10%</td><td>30%</td></tr>
        <tr><th scope="row"><a href="https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-24-000082/run-20240429.htm">2023</a></th><td>10%</td><td>10%</td><td>20%</td></tr>
        <tr><th scope="row"><a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936725000094/run-20250429_g51.jpg">2024</a></th><td>10%</td><td>Not included</td><td>10%</td></tr>
        <tr><th scope="row"><a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936726000029/run-20260415.htm">2025</a></th><td>10%</td><td>Not included</td><td>10%</td></tr>
        <tr><th scope="row"><a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936726000029/run-20260415.htm">2026 plan</a></th><td>10%</td><td>Not included</td><td>10%</td></tr>
      </tbody></table></div>
      <p>Net Promoter Score (NPS) measures customers’ reported willingness to recommend a business. In 2021, neither customer metric met the threshold for a payout. The 2022 anniversary measure paid at 39.64% of its target; both measures paid at 150% in 2023. In 2024 the anniversary measure disappeared from the annual bonus formula. Adjusted net subscriber value accounted for 60% of the 2024 and 2025 target opportunity. The company attributed its revised 2024 incentive plan to feedback from shareholders and the Compensation Committee. CEO Mary Powell’s actual annual cash incentive payout was $1,461,150 for 2024 and $1,698,300 for 2025, according to the <a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936725000094/run-20250429.htm">2025 proxy</a> and <a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936726000029/run-20260415.htm">2026 proxy</a>.</p>
      <p>Those are disclosures about incentives, not proof that Sunrun stopped measuring existing customers’ satisfaction internally or changed the court settlement. They do raise a clear question about how the board evaluates a relationship that can last 25 years.</p>
      <p>The <a href="https://docs.publicnow.com/viewDoc?filename=123361%5CEXT%5CCB471EB9E6CD4B650346CE195D36F8B8D44C51B2_516E94BECFFD26C37E4CA38344BCDA22A424FD30.PDF#page=11">2025 Impact Report, page 11</a> lists an installation-time NPS of 74 in 2025; the <a href="https://www.sec.gov/Archives/edgar/data/1469367/000146936726000029/run-20260415.htm">2026 proxy</a> reports a 2025 new-customer NPS of 50.6 against a target of 52. Those scores differ by 23.4 points, but their labels are different and available sources do not establish comparable survey populations or timing. Neither conveys how all long-term customers experience repairs, billing or cancellations.</p>
    </section>

    <section className="info-section">
      <h2>The promises Sunrun kept repeating</h2>
      <p>Sunrun&apos;s <a href={proxy2019} target="_blank" rel="noreferrer">2019 proxy</a> described uncapped sales commissions and internal controls meant to ensure awards were earned by salespeople acting with integrity. The <a href={proxy2026} target="_blank" rel="noreferrer">2026 proxy</a> continued discussing sales incentives, its code of conduct and controls meant to enforce consumer-protection requirements.</p>
      <p>Its <a href={sec2021} target="_blank" rel="noreferrer">2021 annual report</a> made a related claim about the outside businesses that helped sell and install its systems:</p>
      <blockquote><p>We have a variety of stringent quality standards that we apply in the selection, supervision, and oversight of our third-party suppliers and solar partners.</p></blockquote>
      <p>The <a href={sec2026} target="_blank" rel="noreferrer">November 4, 2026 filing</a> carries the same assurance with the term <em>energy system partners</em> replacing <em>solar partners</em>:</p>
      <blockquote><p>We have a variety of stringent quality standards that we apply in the selection, supervision, and oversight of our third-party suppliers and energy system partners.</p></blockquote>
      <p>Both filings go on to describe written agreements and monitoring of partner compliance. They also acknowledge that outside partners can disregard Sunrun&apos;s standards. The description of the oversight system remained essentially the same as regulators put more specific requirements into court-approved agreements.</p>
    </section>

    <section className="info-section">
      <h2>A vendor settlement had already required audits</h2>
      <p>In <em>Slovin v. Sunrun</em>, consumers brought a 2015 class action over allegedly unlawful telemarketing calls. A court approved a <a href={slovinOrder} target="_blank" rel="noreferrer">$5.5 million settlement in 2019</a>. The <a href={slovin} target="_blank" rel="noreferrer">filed agreement&apos;s Section 12</a> imposed four years of vendor-compliance measures: screening, complaint records, investigations, quarterly random audits with independent assistance and contractual authority to withhold payments from vendors responsible for unlawful calls.</p>
      <p>Section 12.10 of the same agreement preserves a notable distinction. Sunrun accepted monitoring obligations but stipulated that those measures could not themselves be used as evidence that Sunrun controlled the vendors or was responsible for their violations. The agreement gives an unusually specific picture of how oversight and vendor responsibility were addressed in one settlement.</p>
    </section>

    <section className="info-section">
      <h2>Regulators imposed new requirements in 2025 and 2026</h2>
      <p>Arizona&apos;s <a href={az} target="_blank" rel="noreferrer">May 2025 consent agreement</a> required Sunrun to maintain complaint-response procedures, customer updates, personnel training and coordination with third-party installers. It also provided for financial penalties and restitution. These were written operating requirements addressing the same customer-contact and contractor relationships that Sunrun had been describing in its investor disclosures.</p>
      <p>Connecticut&apos;s <a href={ct} target="_blank" rel="noreferrer">October 23, 2026 settlement</a> followed allegations of forged signatures, impersonation and deceptive sales. It requires fraud-complaint investigations, responses within 60 days and remedies that can include cancellation and system removal. In specified cases where customers say they never received contracts, Sunrun must establish delivery or permit cancellation.</p>
      <p>The <a href="https://illinoisshines.com/wp-content/uploads/2026/03/CONSUMER-COMPLAINTS-DISCIPLINARY-ACTIONS-ANNUAL-REPORT-2025.pdf">Illinois Shines 2025 annual complaints report</a> lists 25 complaints against Sunrun Installation Services in 2023, 64 in 2024 and 83 in 2025. Including its designees, the report counts 97 associated distributed-generation complaints in 2025 (12.9% of program DG complaints), compared with Sunrun’s 27.1% share of that year’s Part I project applications. The report explains that complaints may relate to older projects or projects never submitted, so these figures are not matched customer complaint rates. They document raw reported complaint growth, not a national violation trend.</p>
      <p>Independent reporting adds a measure of the disputes outside those settlements. <a href={gbh} target="_blank" rel="noreferrer">GBH News and Boston University researchers</a> documented more than 420 lawsuits Sunrun filed against Massachusetts customers since 2023, at least two dozen homeowner-initiated suits and about 170 complaints to the state attorney general during the period reviewed. In Connecticut, the <a href={wfsb} target="_blank" rel="noreferrer">WFSB I-Team</a> reported Sunrun&apos;s position that sales and installation personnel in the state&apos;s case were outside contractors and that its partners were expected to meet strict conduct standards.</p>
      <p>In Texas, <a href={cbs} target="_blank" rel="noreferrer">CBS News</a> reported on customers whose panels had been removed for roof repairs while Sunrun bills continued. Following the reporting, the customers confirmed a settlement canceling their agreement and providing $15,000. Sunrun told CBS that formal complaints represented a small portion of its customer base.</p>
    </section>

    <section className="info-section">
      <h2>The sales model changed. What happened to the controls?</h2>
      <p>Sunrun began shifting business away from outside affiliate sales toward its own sales force. <a href={utilityDive} target="_blank" rel="noreferrer">Utility Dive reported in August 2026</a> that Sunrun tied slower subscriber additions to that transition, the onboarding of new direct salespeople and the bankruptcy of partner Freedom Forever. The channel change raises a measurable question: whether bringing sales directly inside the company changed the problems that previous controls were intended to catch.</p>
      <p>Sunrun has published years of descriptions of its sales standards and contractor supervision. Its public filings offer far fewer figures on how many sales agreements failed verification, how many partner violations were substantiated, which corrective actions followed and what those corrections cost. The company has disclosed settlements and individual financial outcomes. A consistent series measuring the controls themselves would show how well they worked.</p>
      <p>The separate <Link href="/research/sunrun-38-billion-contract-validity">investor investigation of $38.9 billion in contracted future revenue</Link> examines what customer-signature disputes mean for financial reporting. The <Link href="/research/sunrun-new-jersey-complaints-lawsuits">New Jersey case review</Link> follows the underlying court records, without duplicating them here.</p>
      <p>Our <Link href="/research/sunrun-solar-design-changes-change-orders">Massachusetts solar permit and change-order investigation</Link> compares the documents governing actual roofing and solar projects with Sunrun&apos;s stated approval process.</p>
      <p><Link href="/companies/sunrun">Sunrun lawsuits, settlements and regulatory enforcement records</Link> · <Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">Connecticut settlement record</Link> · <Link href="/methodology">Research methodology</Link></p>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunSalesControlsBody });
