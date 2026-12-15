import type {Metadata} from "next"; import Link from "next/link"; const reviewedDate="2026-09-16";
const headline = "GoodLeap Minnesota Solar Loan Lawsuit: What the State Alleges";
const canonical = "/goodleap/states/minnesota";

export const metadata: Metadata = {
  title: "GoodLeap Minnesota Solar Loan Lawsuit",
  description: "Minnesota sued GoodLeap and three other solar lenders over alleged hidden dealer fees. Read the Attorney General's 2024 complaint, case number and sources.",
  alternates: { canonical },
  openGraph: {
    title: "GoodLeap Minnesota Solar Loan Lawsuit",
    description: "Minnesota sued GoodLeap and three other solar lenders over alleged hidden dealer fees. Read the Attorney General's 2024 complaint, case number and sources.",
    url: "/goodleap/states/minnesota",
    type: "website",
    images: [{ url: "https://solarcomplaint.com/og.png", width: 1200, height: 630, alt: "Solar Consumer Research" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoodLeap Minnesota Solar Loan Lawsuit",
    description: "Minnesota sued GoodLeap and three other solar lenders over alleged hidden dealer fees. Read the Attorney General's 2024 complaint, case number and sources.",
    images: ["https://solarcomplaint.com/og.png"],
  },
};
const sources=[{title:"Minnesota Attorney General: March 2024 solar-lending lawsuit",href:"https://www.ag.state.mn.us/Office/Communications/2024/03/08_SolarLending.asp",detail:"Official announcement of State of Minnesota v. GoodLeap LLC, et al., Hennepin County Court File No. 27-CV-24-3558."},{title:"Minnesota Attorney General: filed complaint",href:"https://www.ag.state.mn.us/Office/Communications/2024/docs/SolarLending_Complaint.pdf",detail:"Primary filing containing the State's allegations against GoodLeap and three other lenders."},{title:"CFPB: Solar Financing Issue Spotlight",href:"https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/",detail:"Federal solar-lending analysis that cites the Minnesota case."},{title:"Minnesota Attorney General: consumer complaint",href:"https://www.ag.state.mn.us/Office/Complaint.asp",detail:"Official Minnesota complaint channel."}] as const;
const canonicalUrl = `https://solarcomplaint.com${canonical}`;
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${canonicalUrl}#article`,
  mainEntityOfPage: canonicalUrl,
  headline,
  description: metadata.description,
  inLanguage: "en-US",
  author: { "@id": "https://solarcomplaint.com/#publisher" },
  publisher: { "@id": "https://solarcomplaint.com/#publisher" },
};

export default function Page(){return <main className="gl-main"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} /><article className="gl-article"><p className="gl-eyebrow">GoodLeap in Minnesota</p><h1>{headline}</h1><p className="gl-deck">In March 2024, the Minnesota Attorney General sued GoodLeap and three other solar lenders over alleged hidden dealer fees in financed residential solar transactions.</p><div className="gl-review-line"><time dateTime={reviewedDate}>Reviewed September 16, 2026</time><span>·</span><Link href="/methodology">Methodology</Link></div><dl className="gl-key-facts"><div><dt>Case</dt><dd>State of Minnesota v. GoodLeap LLC, Sunlight Financial LLC, Solar Mosaic LLC, and Dividend Solar Finance LLC</dd></div><div><dt>Court file</dt><dd>27-CV-24-3558, Hennepin County District Court</dd></div><div><dt>Filed</dt><dd>March 8, 2024</dd></div></dl><section className="gl-section"><h2>What Minnesota alleges</h2><p>The Attorney General alleges that dealer fees were built into financed solar prices and not adequately disclosed to borrowers. The State’s summary says its investigation found about $35 million in alleged hidden fees on nearly 5,000 Minnesota residential-solar loans.</p><p><strong>Those figures cover the four lender defendants collectively. They are not GoodLeap-only totals.</strong></p><p>The CFPB later cited the Minnesota case in its broader federal review of solar-specific lending.</p></section><aside className="gl-note"><strong>Source boundary:</strong> SolarComplaint.com does not attribute the $35 million or nearly 5,000-loan totals to GoodLeap alone because the Minnesota source does not isolate GoodLeap’s share.</aside><section className="gl-section"><h2>Primary sources</h2><ol className="gl-source-list">{sources.map(s=><li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.title}</a><span>{s.detail}</span></li>)}</ol></section><section className="gl-section"><h2>Keep researching Minnesota</h2><p><Link className="gl-text-link" href="/states/minnesota">Minnesota solar consumer resources →</Link><br/><Link className="gl-text-link" href="/goodleap/states">GoodLeap state tracker →</Link><br/><Link className="gl-text-link" href="/goodleap/resources">GoodLeap consumer resources →</Link></p></section><section className="gl-help-box"><h2>Need help researching a Minnesota GoodLeap issue?</h2><p>Send your city or town and a short description.</p><div className="gl-actions"><Link className="gl-button gl-button-primary" href="/#questions">Request free research assistance</Link></div></section></article></main>}
