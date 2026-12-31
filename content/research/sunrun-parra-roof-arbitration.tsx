import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-california-roof-arbitration",
  slug: "sunrun-california-roof-arbitration",
  href: "/research/sunrun-california-roof-arbitration",
  title: "Sunrun Prepped His Roof for Solar. The Panels Never Came.",
  deck: "A California homeowner alleged two roof leaks after separate solar projects. A September 16, 2026 tentative ruling proposed arbitration for the Tesla claims only.",
  summary: "A California homeowner alleged two roof leaks after separate solar projects. A September 16, 2026 tentative ruling proposed arbitration for the Tesla claims only.",
  seoTitle: "Sunrun and Tesla Roof Lawsuit in Los Angeles",
  seoDescription: "A California homeowner alleged two roof leaks after separate solar projects. A September 16, 2026 tentative ruling proposed arbitration for the Tesla claims only.",
  socialDescription: "A California homeowner alleged two roof leaks after separate solar projects. A September 16, 2026 tentative ruling proposed arbitration for the Tesla claims only.",
  twitterDescription: "A California homeowner alleged two roof leaks after separate solar projects. A September 16, 2026 tentative ruling proposed arbitration for the Tesla claims only.",
  lede: "A California homeowner says his roof leaked after Sunrun prepared it for panels and again after Tesla installed a system. On September 16, 2026, a Los Angeles judge proposed sending only the Tesla claims to arbitration.",
  publishedAt: "September 19, 2026",
  datePublished: "2026-09-19",
  dateModified: "2026-12-27",
  stateCodes: ["CA"],
  companies: ["Sunrun", "Tesla", "Bumble Roofing"],
  topics: ["Sunrun lawsuit", "solar roof damage", "solar arbitration", "California solar", "residential solar installation"],
  author: "Jules Young",
  authorSlug: "jules-young",
  section: "Short Read",
  featured: true,
} satisfies ResearchStory;

const ruling = "https://www.decisiondepot.legal/cases/308340";
const laCourtCivilIndex = "https://www.lacourt.org/paos/v2/CivilIndex/";
const contractsResearch = "/research/sunrun-25-year-solar-contracts";
const sunrunHub = "/companies/sunrun";

export const articleConfig = {
  schemaDescription: story.summary,
  breadcrumbLabel: "Sunrun roof lawsuit",
  imageAlt: "SolarComplaint.com research on the Tesla and Sunrun solar roof dispute",
  mentions: [
    { "@type": "Organization" as const, name: "Sunrun" },
    { "@type": "Organization" as const, name: "Tesla" },
    { "@type": "Organization" as const, name: "LA Roofing & Builder Group Inc. dba Bumble Roofing" },
    { "@type": "AdministrativeArea" as const, name: "California" },
  ],
  sources: [
    { name: "Los Angeles Superior Court Civil Case Index", url: laCourtCivilIndex, publisher: "Superior Court of California, County of Los Angeles" },
    { name: "September 16, 2026 tentative ruling in Los Angeles case 25VECV02844", url: ruling, datePublished: "2026-09-16" },
  ],
};

export function SunrunParraRoofArbitrationBody() {
  return <>
    <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/research">Research</Link><Link href={sunrunHub}>Sunrun</Link><span aria-current="page">California roof case</span></nav>


    <section className="info-section">
      <p>According to a <a href={ruling} target="_blank" rel="noreferrer">Sept. 16 tentative ruling</a>, Sunrun prepared the homeowner&apos;s roof for solar in 2022 but never installed the panels. He alleges the work left the roof&apos;s ridge line unsealed and allowed water into the house. About a month later, he signed a solar agreement with Tesla. Tesla installed its system, but he alleges that project was followed by another water intrusion in fall 2023, this time around holes or bolts connecting the panels to the roof. He says the second leak damaged new wood flooring, ceilings, carpets and furniture.</p>

      <p>The homeowner eventually sued Tesla, Sunrun, Sunrun Installation Services and LA Roofing &amp; Builder Group, which does business as Bumble Roofing. The case is <a href={laCourtCivilIndex} target="_blank" rel="noreferrer">Los Angeles Superior Court case 25VECV02844</a>. The tentative ruling did not determine who caused the alleged damage.</p>
    </section>

    <section className="info-section">
      <h2>The judge proposed arbitration for the Tesla claims</h2>
      <p>Tesla asked the court to enforce the arbitration clause in its January 24, 2023 agreement with the homeowner. The <a href={ruling} target="_blank" rel="noreferrer">September 16 tentative ruling</a> would stay the Tesla claims while they went to arbitration.</p>
      <p>Sunrun joined the request but was not a party to that agreement. Under the proposed order, the homeowner’s claims against Sunrun would remain in court. The judge also described an earlier denial of a separate arbitration request by Sunrun and Bumble Roofing.</p>

      <p>Tesla argued that allowing the claims to proceed in different places could produce conflicting rulings. The court found the two projects different enough to separate them. The homeowner&apos;s allegations against Sunrun concern roof preparation in 2022, including an allegedly unsealed ridge line before panels were ever installed. His allegations against Tesla concern panel attachment points and a separate water intrusion roughly nine months later.</p>

      <p>SolarComplaint has not located a final minute order adopting the tentative ruling.</p>
    </section>

    <section className="info-section">
      <h2>One roof, more than one agreement</h2>

      <p>The useful part for homeowners is not a prediction about who will win. It is what happened when the court had to untangle two solar projects on the same house. The companies were different, the contracts were different, the work was different and the alleged damage was different. Those distinctions mattered because Tesla had an arbitration agreement with the homeowner, while Sunrun could not use Tesla&apos;s agreement to move the homeowner&apos;s Sunrun claims out of court.</p>

      <p>SolarComplaint has been tracking <Link href={contractsResearch}>Sunrun&apos;s 25-year solar agreements and arbitration-related contract issues</Link> because the paperwork can matter long after the sales conversation ends. This case shows another side of that problem. When several companies touch a solar project, who signed which agreement can determine something as basic as where a dispute gets heard.</p>
      <p>A separate <Link href="/research/sunrun-connecticut-roofing-lawsuit">Connecticut Sunrun roofing lawsuit</Link> raised questions about a salesperson&apos;s roofing referral and a contractor&apos;s role in the project. That case was settled and withdrawn in September 2026 without a trial ruling on responsibility.</p>
    </section>

    <section className="info-section">
      <h2>Sources</h2>
      <p><strong>Los Angeles Superior Court.</strong> <a href={laCourtCivilIndex} target="_blank" rel="noreferrer">Civil Case Index</a>. Search case 25VECV02844.</p>
      <p><strong>Los Angeles Superior Court, Sept. 16, 2026.</strong> <a href={ruling} target="_blank" rel="noreferrer">Readable reproduction of the tentative ruling indexed by DecisionDepot</a>. It would grant Tesla&apos;s motion to compel arbitration while declining to apply Tesla&apos;s arbitration agreement to Sunrun. SolarComplaint searched publicly available sources for a final minute order and did not locate one as of Sept. 20.</p>
    </section>

    <section className="info-section">
      <h2>Continue researching Sunrun</h2>
      <p><Link href={sunrunHub}>Sunrun lawsuits, investigations and consumer resources →</Link><br/><Link href={contractsResearch}>Sunrun&apos;s 25-year solar contracts →</Link><br/><Link href="/research/sunrun-home-depot-sales-home-visit">Sunrun at Home Depot: shopper says store pitch followed him home →</Link></p>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunParraRoofArbitrationBody });
