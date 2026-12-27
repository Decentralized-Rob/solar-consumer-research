import type {Metadata} from "next"; import Link from "next/link"; const reviewedDate="2026-09-16";
const headline = "Virginia’s 2026 case ties GoodLeap financing to the Power Home Solar record";
const canonical = "/goodleap/states/virginia";

export const metadata: Metadata = {
  title: "GoodLeap in Virginia: 2026 Solar Financing Lawsuit",
  description: "Virginia GoodLeap solar financing research based on the 2026 Attorney General case involving Power Home Solar / Pink Energy and multiple lenders.",
  alternates: { canonical },
  openGraph: {
    title: "GoodLeap in Virginia: 2026 Solar Financing Lawsuit",
    description: "Virginia GoodLeap solar financing research based on the 2026 Attorney General case involving Power Home Solar / Pink Energy and multiple lenders.",
    url: "/goodleap/states/virginia",
    type: "website",
    images: [{ url: "https://solarcomplaint.com/og.png", width: 1200, height: 630, alt: "Solar Consumer Research" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoodLeap in Virginia: 2026 Solar Financing Lawsuit",
    description: "Virginia GoodLeap solar financing research based on the 2026 Attorney General case involving Power Home Solar / Pink Energy and multiple lenders.",
    images: ["https://solarcomplaint.com/og.png"],
  },
};
const sources=[{title:"Virginia Attorney General: lawsuits and settlements index",href:"https://www.oag.state.va.us/consumer-protection/index.php/laws-cases/lawsuits-settlements",detail:"Official Consumer Protection Section case index."},{title:"Virginia Attorney General: First Amended Complaint",href:"https://www.oag.state.va.us/consumer-protection/files/Lawsuits/Com-v-Waller-First-Amended-Complaint.pdf",detail:"Primary filing in Commonwealth of Virginia ex rel. Jay Jones v. Waller, et al., Case No. 3:26-cv-00039-REP."},{title:"Virginia Attorney General: consumer complaint",href:"https://www.oag.state.va.us/consumer-protection/index.php/file-a-complaint",detail:"Official Virginia complaint channel."},{title:"CFPB: Solar Financing Issue Spotlight",href:"https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/",detail:"Federal solar-financing research."}] as const;
const canonicalUrl = `https://solarcomplaint.com${canonical}`;
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${canonicalUrl}#article`,
  mainEntityOfPage: canonicalUrl,
  headline,
  dateModified: "2026-12-27",
  description: metadata.description,
  inLanguage: "en-US",
  author: { "@id": "https://solarcomplaint.com/#publisher" },
  publisher: { "@id": "https://solarcomplaint.com/#publisher" },
};

export default function Page(){return <main className="gl-main"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} /><article className="gl-article"><p className="gl-eyebrow">GoodLeap in Virginia</p><h1>{headline}</h1><p className="gl-deck">The Virginia Attorney General’s amended federal complaint names GoodLeap and other lenders alongside former Power Home Solar leadership.</p><div className="gl-review-line"><time dateTime={reviewedDate}>Complaint reviewed September 16, 2026</time><span>·</span><Link href="/methodology">Methodology</Link></div><dl className="gl-key-facts"><div><dt>Case</dt><dd>Commonwealth of Virginia ex rel. Jay Jones v. Waller, et al.</dd></div><div><dt>Federal case</dt><dd>3:26-cv-00039-REP, Eastern District of Virginia</dd></div><div><dt>Amended complaint</dt><dd>Filed February 3, 2026</dd></div></dl><section className="gl-section"><h2>What happened on appeal?</h2><p>On October 20, 2026, the Fourth Circuit recorded the withdrawal of William Waller and Kevin Klink’s motion for a stay. The <a href="https://dockets.justia.com/docket/circuit-courts/ca4/26-1697" target="_blank" rel="noreferrer">order in appeal 26-1697, entry 32</a> addressed that motion. It did not decide the claims against GoodLeap.</p></section><section className="gl-section"><h2>What the Virginia filing alleges</h2><p>The amended complaint alleges that GoodLeap extended loans for Power Home solar purchases to more than 1,000 Virginia households. It also makes broader allegations against multiple lender defendants and former Power Home leadership.</p><p>The filing alleges more than 4,000 consumers and more than $200 million in loans across all lender defendants. Those larger figures are not GoodLeap-only figures.</p></section><aside className="gl-note"><strong>Source boundary:</strong> the complaint separately attributes more than 1,000 Virginia household loans to GoodLeap. SolarComplaint.com does not assign the broader multi-lender totals to GoodLeap.</aside><section className="gl-section"><h2>Primary sources</h2><ol className="gl-source-list">{sources.map(s=><li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.title}</a><span>{s.detail}</span></li>)}</ol></section><section className="gl-section"><h2>Keep researching Virginia</h2><p><Link className="gl-text-link" href="/states/virginia">Virginia solar consumer resources →</Link><br/><Link className="gl-text-link" href="/goodleap/states">GoodLeap state tracker →</Link><br/><Link className="gl-text-link" href="/goodleap/resources">GoodLeap consumer resources →</Link></p></section><section className="gl-help-box"><h2>Need help researching a Virginia GoodLeap issue?</h2><p>Send your city or town and a short description.</p><div className="gl-actions"><Link className="gl-button gl-button-primary" href="/#questions">Request free research assistance</Link></div></section></article></main>}
