import Link from "next/link";
import {
  defineResearchArticle,
  type ResearchStory,
} from "../../lib/research-article";
import { SolarComparison } from "../../components/solar-comparison";
import { MassachusettsSolarSeries } from "../../components/massachusetts-solar-series";
import "./section-113.css";

export const story = {
  id: "massachusetts-solar-contract-protections",
  slug: "massachusetts-solar-contract-protections",
  href: "/research/massachusetts-solar-contract-protections",
  title: "How two Massachusetts proposals would change solar contracts",
  deck: "The House bill would show customers more of the long-term cost. Both proposals leave a question about who gets five business days to cancel.",
  lede: "If you buy solar panels for your home, two Massachusetts proposals would generally give you at least five business days to cancel without penalty. If you lease those same panels or buy the electricity they produce, neither proposal clearly says whether you would get the same five days.",
  summary:
    "Compare Massachusetts solar bills H.450 and H.5175 across 95 questions about purchases, leases, power purchase agreements and community solar.",
  seoTitle: "Massachusetts solar contracts | Cancellation rights and costs",
  seoDescription:
    "Compare H.450 and the House energy bill on solar cancellation rights, fees and prices. Search 95 questions and see what Massachusetts law already requires.",
  articleSection: "Massachusetts solar research",
  publishedAt: "December 30, 2026",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  stateCodes: ["MA"],
  companies: [],
  topics: [
    "solar contracts",
    "solar cancellation",
    "H.450",
    "H.5175",
    "Section 113",
  ],
  section: "Research",
} satisfies ResearchStory;

const hub = "/research/massachusetts-solar-bill-section-113";

function Contracts() {
  return (
    <div className="ma113 solar-guide">
      <div className="solar-intro">
        <p>
          Solar Consumer Research compared{" "}
          <a href="https://malegislature.gov/Bills/194/H450">H.450</a>, a solar
          consumer protection bill from Representatives Steven Owens and Mark
          Sylvia, with the solar provisions of{" "}
          <a href="https://malegislature.gov/Bills/194/H5175">H.5175</a>, the
          energy bill the Massachusetts House passed in February 2026. We asked
          95 questions about what you would know before signing and what rights
          you would have afterward.
        </p>
        <p>
          Lawmakers referred H.450 for further study. The House and Senate
          appointed{" "}
          <Link href="/research/massachusetts-solar-bill-hearing#conference">
            a committee to negotiate the energy bill
          </Link>
          . As of December 30, 2026, the proposed five-day rule has not become
          law.
        </p>
      </div>
      <MassachusettsSolarSeries current={story.slug} />
      <section id="findings">
        <h2>What we found</h2>
        <p>
          The House bill would make it easier to see what solar could cost years
          from now. Under H.450, the disclosure form would show the first year’s
          monthly lease payments or electricity rates, plus the timing and size
          of increases. The House would require{" "}
          <a href="#item-056">monthly lease payments</a> and{" "}
          <a href="#item-059">power purchase rates</a> for the entire term.
          Buyers who finance their panels would also see{" "}
          <a href="#item-053">fees they could avoid by paying cash</a>.
        </p>
        <p>
          H.450 would put a <a href="#item-083">bold cancellation notice</a>{" "}
          next to the buyer’s signature and require{" "}
          <a href="#item-084">cancellation forms</a>. The House solar provisions
          leave out those specific instructions.{" "}
          <a href="#current">Existing Massachusetts law</a> already requires
          notices and forms for certain transactions.
        </p>
        <p>
          Both bills list leases and power purchase agreements (PPAs) in their{" "}
          <a href="#item-006">definition of an agreement</a>. In the
          cancellation clause, both refer to a “sale” of a solar system. A
          customer who signs a PPA buys electricity while someone else owns the
          panels. Neither clause says whether that transaction or a lease counts
          as a sale of the system.
        </p>
      </section>
      <nav className="hub-nav" aria-label="Contract guide">
        <a href="#compare">Search 95 questions</a>
        <a href="#cancellation">Five-day proposal</a>
        <a href="#current">Current law</a>
        <a href="#price">Long-term costs</a>
        <a href="#review">Questions for lawmakers</a>
      </nav>
      <SolarComparison />
      <section id="cancellation">
        <h2>When the five days would begin</h2>
        <p>
          For a <a href="#item-080">covered sale</a>, the transaction must take
          place and the customer must receive the signed agreement. If you sign
          on Monday and receive your copy on Wednesday, both conditions are met
          on Wednesday. Under either proposal, you would then have at least five
          business days to cancel without a financial penalty.
        </p>
        <p>
          The two bills differ on what you would see in writing. Both would also
          require someone to explain the cancellation right out loud when you
          sign.
        </p>
        <div className="solar-pair">
          <div>
            <b>H.450 · Solar consumer bill</b>
            <p>
              The seller would explain the right to cancel. The sample notice
              beside the signature says “fifth day” after the transaction. It
              leaves out the word “business” and the requirement that the
              customer receive a signed copy. A buyer reading that notice could
              count an earlier deadline.
            </p>
            <a href="https://malegislature.gov/Bills/194/H450.pdf#page=12">
              Read H.450, lines 224–237
            </a>
          </div>
          <div>
            <b>H.5175 · House energy bill</b>
            <p>
              The salesperson would explain the right to cancel. The House
              clause expressly covers community solar subscriptions as well as
              system sales. It gives no sample wording for a written notice.
            </p>
            <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=52">
              Read H.5175, lines 1093–1098
            </a>
          </div>
        </div>
        <p>
          Both proposals have <a href="#item-003">exceptions</a>, including
          systems built into new homes. Neither cancellation clause spells out
          which holidays count or whether a{" "}
          <a href="#item-087">revised design</a> would start a new cancellation
          period.
        </p>
      </section>
      <section id="current">
        <h2>What Massachusetts law already requires</h2>
        <p>
          For many household purchases, leases and services worth more than $25,
          the usual cancellation deadline is midnight on the third business day
          after signing.{" "}
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93/Section48">
            Chapter 93, Section 48
          </a>{" "}
          generally applies when a party completes the agreement away from the
          seller’s or lessor’s business address. The law lists exceptions.
        </p>
        <p>
          That clock can start later. If a required or agreed term is missing,
          or the customer has yet to receive a copy signed by the seller or
          lessor, the period waits until the problem is corrected. Section 48
          calls for a bold notice of at least 10 points near the signature on
          the front page and cancellation forms. It allows the Federal Trade
          Commission’s prescribed notices and forms as substitutes.
        </p>
        <p>
          Both proposals also refer to Massachusetts home improvement law. For
          covered work over $1,000,{" "}
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2">
            Chapter 142A, Section 2
          </a>{" "}
          requires a written contract and a copy signed by both parties at
          signing. It also addresses applicable cancellation rights.
        </p>
        <p>
          If the installer changes the plans,{" "}
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17">
            Section 17
          </a>{" "}
          bars material departures from the plans or specifications without the
          owner’s consent on covered jobs. A violation of Chapter 142A counts as
          an unfair or deceptive act under Chapter 93A. That matters because{" "}
          <a href="#item-033">
            the proposals put the new rules in different chapters
          </a>
          .
        </p>
        <h3>Leaving a community solar subscription</h3>
        <p>
          With community solar, a subscriber pays for credits on a utility bill.
          The proposed five days concern the initial decision to sign up. A{" "}
          <a href="#item-095">separate House provision</a> would bar early
          termination fees and give providers 60 days to process a customer’s
          request to leave.
        </p>
        <p>
          For community shared solar contracts covered by{" "}
          <a href="https://www.mass.gov/doc/225-cmr-28-solar-massachusetts-renewable-target-smart-program-30/download#page=28">
            Massachusetts’ SMART 3.0 rules, pages 28–29
          </a>
          , the state already bars those fees. Under those rules, the
          termination must be processed <em>and effective</em> within 60 days.
          The House proposal says “processed.”
        </p>
      </section>
      <section id="price">
        <h2>How a $256.53 monthly payment reaches $585.74</h2>
        <p>
          In one{" "}
          <Link href={hub + "#area-3"}>Stoughton contract we reviewed</Link>,
          the monthly payment rises 3.5% a year, from $256.53 to $585.74 by year
          25. Adding up the scheduled payments with the automatic payment
          discount gives $119,901.60. That figure excludes taxes, utility bills,
          credits and any cost of ending the agreement early.
        </p>
        <p>
          For a lease, both bills would require an{" "}
          <a href="#item-055">estimated total</a> on the disclosure form. With a
          PPA that charges by the kilowatt-hour, the{" "}
          <a href="#item-059">rate schedule</a> tells you the price of each
          unit. Your total bill also depends on how much electricity the system
          produces.
        </p>
        <p>
          Selling the home raises another question. H.450 asks whether the{" "}
          <a href="#item-077">consumer can buy the system</a> and how the
          consumer can <a href="#item-078">transfer the agreement</a>. The House
          uses “owner” in both places. The owner of the house and the owner of
          the panels can be different people.
        </p>
        <p>
          Even a detailed payment schedule tells you little about the cost of a
          breakdown. The Senate wants a working group to examine{" "}
          <Link href={hub + "#area-4"}>
            what production guarantees are worth
          </Link>{" "}
          and{" "}
          <Link href={hub + "#area-5"}>
            whether companies should compensate customers during outages
          </Link>
          .
        </p>
      </section>
      <section id="review">
        <h2>Seven questions for Massachusetts lawmakers</h2>
        <p>
          These questions reflect our analysis. We would ask legislators to
          address them as they negotiate the energy bill.
        </p>
        <ol>
          <li>
            Which cancellation and buyout rights belong to the homeowner, the
            equipment owner or the next customer?
          </li>
          <li>
            How would the customer and the company prove when the complete
            signed agreement arrived?
          </li>
          <li>
            Who would put the actual cancellation deadline in writing and
            correct it if the contract arrives late?
          </li>
          <li>
            Which design changes would require fresh approval before
            installation?
          </li>
          <li>
            Could a customer calculate the total cost and check a promised
            refund using the contract alone?
          </li>
          <li>
            If another company takes over the account, who must resolve an open
            claim?
          </li>
          <li>
            How could the state put contract protections into effect while it
            studies{" "}
            <Link href={hub + "#questions"}>
              all nine issues in Section 113
            </Link>
            ?
          </li>
        </ol>
        <p>
          <Link href="/research/massachusetts-solar-bill-hearing">
            Follow the hearing and votes
          </Link>{" "}
          to see how the proposed contract terms changed and what the House and
          Senate still have to resolve.
        </p>
      </section>
    </div>
  );
}
export const article = defineResearchArticle({
  story,
  Body: Contracts,
  config: {
    breadcrumbLabel: "Massachusetts solar contracts",
    sources: [
      {
        name: "H.450 bill history",
        url: "https://malegislature.gov/Bills/194/H450",
      },
      {
        name: "H.5175 bill history",
        url: "https://malegislature.gov/Bills/194/H5175",
      },
      {
        name: "Changes to home improvement plans",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17",
      },
      {
        name: "SMART 3.0 community solar contracts",
        url: "https://www.mass.gov/doc/225-cmr-28-solar-massachusetts-renewable-target-smart-program-30/download#page=28",
      },

      {
        name: "H.450, proposed protections for solar customers",
        url: "https://malegislature.gov/Bills/194/H450.pdf",
      },
      {
        name: "H.5175, §26 and §§73–75",
        url: "https://malegislature.gov/Bills/194/H5175.pdf#page=38",
      },
      {
        name: "Massachusetts cancellation law",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93/Section48",
      },
      {
        name: "Home improvement contract requirements",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2",
      },
    ],
  },
});
