import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";

export const story = {
  id: "sunrun-complaints-what-to-check",
  slug: "sunrun-complaints-what-to-check",
  href: "/research/sunrun-complaints-what-to-check",
  title: "Sunrun Complaints: Common Problems and How to File",
  deck: "How to file a complaint against Sunrun, what to include and where to send it. Compare billing and production records with two documented complaints.",
  summary: "Read documented Sunrun complaints about solar bills, panels that stopped producing and disputed contracts. Find independent filing routes, including the Massachusetts Attorney General’s complaint form.",
  seoTitle: "Sunrun Complaints: Common Problems and How to File",
  seoDescription: "Contact Sunrun customer service, file a BBB complaint or find your state consumer office. See what to include for billing, production or contract disputes.",
  socialDescription: "Read documented Sunrun customer complaints about billing, system production and disputed contracts. Find official state complaint channels.",
  lede: "Start with the dates on the Sunrun bill, the utility’s permission-to-operate date and the production history for the same period. Identify the charge or contract term you dispute and the result you’re asking for.",
  publishedAt: "November 15, 2026",
  datePublished: "2026-11-15",
  dateModified: "2026-12-27",
  stateCodes: ["MA", "CA", "CT"],
  companies: ["Sunrun"],
  topics: ["Sunrun solar complaints", "Sunrun billing", "solar system production", "Massachusetts consumer complaints"],
  section: "Research",
  featured: false,
} satisfies ResearchStory;

const sunrunSupport = "https://www.sunrun.com/contact-us";
const bbbFiling = "https://www.bbb.org/file-a-complaint";
const bbbProfile = "https://www.bbb.org/us/ca/san-francisco/profile/solar-energy-equipment-dealers/sunrun-inc-1116-312886";
const stateOffices = "https://www.usa.gov/state-consumer";
const bbbComplaint = "https://www.bbb.org/us/ca/san-francisco/profile/solar-energy-equipment-dealers/sunrun-inc-1116-312886/complaints?page=1";
const laraComplaint = "https://www.nclc.org/wp-content/uploads/2024/12/2024.12.10_Cases_Lara-Complaint.pdf";
const laraCase = "https://www.nclc.org/resources/lara-v-sunrun-inc-et-al/";
const massachusettsComplaintForm = "https://massago.hylandcloud.com/251Forms/forms/f6950650-b137-4630-873a-645b5bbf29a9";
const connecticutAnnouncement = "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief";

export const articleConfig = {
  breadcrumbLabel: "Sunrun solar complaints",
  sources: [
    { name: "Sunrun support for existing customers", url: sunrunSupport },
    { name: "Better Business Bureau complaint form", url: bbbFiling },
    { name: "BBB business profile for Sunrun, Inc.", url: bbbProfile },
    { name: "USA.gov state consumer protection offices", url: stateOffices },
    { name: "BBB customer complaint, November 4, 2026", url: bbbComplaint, datePublished: "2026-11-04" },
    { name: "2484-CV-03201 complaint, paragraphs 75–85", url: laraComplaint, datePublished: "2024-12-10" },
    { name: "2484-CV-03201 case summary", url: laraCase },
    { name: "Massachusetts Attorney General consumer complaint instructions", url: "https://www.mass.gov/how-to/file-a-consumer-complaint", publisher: "Massachusetts Attorney General" },
    { name: "Connecticut Attorney General settlement announcement", url: connecticutAnnouncement, publisher: "Connecticut Attorney General", datePublished: "2026-10-23" },
  ],
};

export function SunrunComplaintsBody() {
  return <>
    <nav className="editorial-shortcuts" aria-label="Related Sunrun resources">
      <a href="#how-to-file">How to file a Sunrun complaint</a>
      <Link href="/companies/sunrun">Sunrun lawsuits and settlements</Link>
      <Link href="/guides/massachusetts-sunrun-complaint">Massachusetts Sunrun complaints</Link>
      <Link href="/resources">Solar complaint resources by state</Link>
      <Link href="/research/sunrun-25-year-solar-contracts">Sunrun contract terms</Link>
    </nav>
    <section className="info-section">
      <h2 id="how-to-file">How to file a complaint against Sunrun</h2>
      <p>Choose the route that fits what you need. Keep a copy of what you send and any case number you receive.</p>
      <ul>
        <li><strong>Billing or repair request.</strong> Call <a href={sunrunSupport}>Sunrun customer service</a> at <a href="tel:+18554786786">855-478-6786</a>. Ask for a case number and a date for the next update.</li>
        <li><strong>BBB complaint.</strong> Check the <a href={bbbProfile}>Sunrun, Inc. business profile</a>, then use the <a href={bbbFiling}>Better Business Bureau complaint form</a>. Describe the outcome you want, such as a corrected invoice or a repair appointment.</li>
        <li><strong>State consumer complaint.</strong> Find your <a href={stateOffices}>state consumer protection office on USA.gov</a> or use our <Link href="/resources">state directory</Link> for solar records and local contacts.</li>
      </ul>
      <p>In Massachusetts, use the <a href={massachusettsComplaintForm}>Attorney General’s online complaint form</a>. The <Link href="/guides/massachusetts-sunrun-complaint">Massachusetts Sunrun complaint center</Link> covers supporting records. The <Link href="/guides/massachusetts-solar-complaint">Massachusetts complaint guide</Link> walks through the form.</p>
    </section>

    <p>A California Sunrun customer checked their solar app after an unusually high utility bill. The app showed zero production. In a November 4, 2026 complaint to the Better Business Bureau, the customer said the panels had been down since August and the Sunrun bills kept coming. <a href={bbbComplaint}>Read the November 4 BBB complaint</a>.</p>
    <section className="info-section">
      <h2>When the panels stop working and the bills keep coming</h2>
      <p>A homeowner described a similar problem in a Massachusetts lawsuit. He said he paid Sunrun about $11,000 while the panels weren’t working and his utility bills stayed as high as before. His complaint says a change order also lowered the estimated share of his electricity use the system would cover from 79% to 62%. The National Consumer Law Center, which represented the homeowner, says the case ended in his favor. <a href={laraComplaint}>The complaint in 2484-CV-03201, paragraphs 75–85</a> · <a href={laraCase}>NCLC’s case summary</a></p>
      <p>If you’re paying for a system that isn’t producing, compare the dates on the bill with the utility’s permission to operate and the production history. An invoice that covers time before utility approval raises a different question from a bill for a system that was cleared to run but produced nothing. The numbers on a revised design are estimates. Use the actual production for the dates in dispute when you check whether the <Link href="/research/sunrun-25-year-solar-contracts">production guarantee in your contract</Link> applies.</p>
    </section>

    <section className="info-section">
      <h2>When the complaint is about the contract itself</h2>
      <p>If a solar design or payment changed after signing, compare your documents with the <Link href="/research/sunrun-solar-design-changes-change-orders">Massachusetts permit and Sunrun change-order investigation</Link>. If the dispute reached court or a state enforcement agency, <Link href="/cases/sunrun-court-records">search Sunrun court records</Link> by case name, docket number, or keyword.</p>
      <p>Connecticut’s attorney general alleged that some homeowners were locked into long-term Sunrun contracts without their consent. Under the October 2026 settlement, Sunrun must investigate covered fraud complaints and respond within 60 days. If it substantiates fraud, relief can include a payment, an account credit, cancellation or removal of the system. The settlement has no cap on restitution. <a href={connecticutAnnouncement}>Connecticut Attorney General’s announcement</a> · <Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">SolarComplaint’s coverage of the case</Link></p>
    </section>

    <section className="info-section">
      <h2>What to write in a billing complaint</h2>
      <p>Use the same dates for the invoice and production report. If the app has no data, describe the missing readings separately from any confirmed outage.</p>
      <blockquote>My Sunrun bill for [dates] was [amount]. The production report for those dates shows [kWh or missing readings]. I reported this on [date] under case [number]. Please verify production for that period, explain the charge in writing and correct any billing error.</blockquote>
      <p>For a contract dispute, identify the document, the date and the term you question. The <Link href="/guides/solar-complaint-record-checklist">solar complaint checklist</Link> covers records to gather.</p>
      <p>Browse the <Link href="/companies/sunrun">Sunrun lawsuits, settlements and consumer complaint research center</Link> for documented cases and enforcement records.</p>
      <p>If you’re trying to find a public record that bears on your complaint, <Link href="/#questions">ask SolarComplaint.com for free research help</Link>. Tell us your town and what you’re trying to verify.</p>
    </section>
  </>;
}

export const article = defineResearchArticle({ story, config: articleConfig, Body: SunrunComplaintsBody });
