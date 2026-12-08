import type {Metadata} from "next"; import Link from "next/link"; const reviewedDate="2026-09-16";
export const metadata: Metadata = {
  title: "GoodLeap Solar Financing Resources for Consumers",
  description: "Official federal and state resources for consumers researching GoodLeap solar loans, financing disclosures, sales claims, and related disputes.",
  alternates: { canonical: "/goodleap/resources" },
  openGraph: {
    title: "GoodLeap Solar Financing Resources for Consumers",
    description: "Official federal and state resources for consumers researching GoodLeap solar loans, financing disclosures, sales claims, and related disputes.",
    url: "/goodleap/resources",
    type: "website",
    images: [{ url: "https://solarcomplaint.com/og.png", width: 1200, height: 630, alt: "Solar Consumer Research" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoodLeap Solar Financing Resources for Consumers",
    description: "Official federal and state resources for consumers researching GoodLeap solar loans, financing disclosures, sales claims, and related disputes.",
    images: ["https://solarcomplaint.com/og.png"],
  },
};
const resources=[{title:"CFPB Solar Financing Issue Spotlight",href:"https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/",detail:"Federal analysis of solar-specific loans, dealer fees, tax-credit representations, payment changes, and projected savings."},{title:"FTC consumer alert on solar scams and sales claims",href:"https://consumer.ftc.gov/consumer-alerts/2024/09/solar-energy-rising-popularity-so-are-scams",detail:"Federal guidance on contracts, pressure tactics, hidden fees, sales claims, and reporting suspected scams."},{title:"U.S. Department of Energy Homeowner’s Guide to Solar",href:"https://www.energy.gov/cmei/systems/homeowners-guide-solar",detail:"Federal homeowner guidance on financing, installers, contracts, ownership, and consumer protection."}] as const;
export default function Page(){return <main className="gl-main"><div className="gl-page"><p className="gl-eyebrow">Consumer resources</p><h1>Official resources for GoodLeap solar financing questions</h1><p className="gl-deck">Start with the agencies and source documents that explain solar financing and consumer protections, then use the GoodLeap state research for company-specific public records.</p><div className="gl-review-line"><time dateTime={reviewedDate}>Reviewed September 16, 2026</time><span>·</span><Link href="/methodology">Methodology</Link></div><section className="gl-section"><h2>Federal guidance worth reading first</h2><ol className="gl-source-list">{resources.map(r=><li key={r.href}><a href={r.href} target="_blank" rel="noreferrer">{r.title}</a><span>{r.detail}</span></li>)}</ol></section><section className="gl-section"><h2>GoodLeap state research</h2><p><Link className="gl-text-link" href="/goodleap/states/minnesota">Minnesota GoodLeap research →</Link><br/><Link className="gl-text-link" href="/goodleap/states/virginia">Virginia GoodLeap research →</Link><br/><Link className="gl-text-link" href="/goodleap/states">Full GoodLeap state tracker →</Link></p></section><section className="gl-section"><h2>Broader solar resources</h2><p><Link className="gl-text-link" href="/resources#state-directory">Browse state solar resources →</Link><br/><Link className="gl-text-link" href="/resources">SolarComplaint.com consumer resources →</Link></p></section><section className="gl-help-box"><h2>Not sure which record applies?</h2><p>Send your state, city or town, and a short description. We can identify public sources and official complaint routes worth checking.</p><div className="gl-actions"><Link className="gl-button gl-button-primary" href="/#questions">Request free research assistance</Link></div></section></div></main>}
