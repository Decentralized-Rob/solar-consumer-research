import Link from "next/link";
import {
  defineResearchArticle,
  type ResearchStory,
} from "../../lib/research-article";
import { SolarComparison } from "../../components/solar-comparison";
import "./section-113.css";

export const story = {
  id: "massachusetts-solar-contract-protections",
  slug: "massachusetts-solar-contract-protections",
  href: "/research/massachusetts-solar-contract-protections",
  title: "What would change in a Massachusetts solar contract?",
  deck: "H.450 and the House solar proposal compared, from the five-day cancellation period to the price of buying out a PPA.",
  lede: "A homeowner who signs on Monday might get a copy days later. Both proposals tie the cancellation period to receiving that signed copy. Only one puts a solar warning next to the signature.",
  summary:
    "Search 95 questions about solar purchases, leases, power purchase agreements and community solar. Compare H.450 with Section 26 of H.5175.",
  seoTitle: "Massachusetts solar contracts | Cancellation, fees and PPAs",
  seoDescription:
    "Compare H.450 and H.5175 with current Massachusetts law. Check the proposed five-day solar cancellation window, dealer fees, lease payments and PPA rates.",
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
const pdf = "/research-files/MA-Solar-Contract-Comparison-2026-12-30.pdf";

function Contracts() {
  return (
    <div className="ma113 solar-guide">
      <nav className="hub-nav" aria-label="Contract comparison">
        <a href="#compare">Search 95 questions</a>
        <a href="#current">Current law</a>
        <a href="#review">Drafting questions</a>
        <Link href={hub}>Section 113 hub</Link>
      </nav>
      <section id="cancellation">
        <h2>When would my five days start?</h2>
        <p>
          For a covered sale, both proposals would give you at least five
          business days after the transaction and receipt of the signed
          agreement to cancel without a financial penalty. Both events must
          happen. Neither clause defines which holidays count. The{" "}
          <a href="#item-003">exceptions</a> include real estate transfers and
          rentals, certain financing arrangements, nonresidential systems and
          solar built into new construction.
        </p>
        <div className="solar-pair">
          <div>
            <b>H.450 · As filed</b>
            <p>
              The seller would explain cancellation when you sign and supply
              forms. The agreement would also need a bold notice next to the
              signature. The proposed wording says “fifth day” after the
              transaction. It leaves out “business” and the receipt condition.
            </p>
            <a href="https://malegislature.gov/Bills/194/H450.pdf#page=12">
              Read lines 224–237
            </a>
          </div>
          <div>
            <b>H.5175 · House version</b>
            <p>
              The salesperson would explain the right when you sign. The House
              keeps the minimum period and adds community subscriptions. It
              drops that specific warning and the solar form instructions.
            </p>
            <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=52">
              Read lines 1093–1098
            </a>
          </div>
        </div>
        <p>
          <strong>Purchase or subscription.</strong> The House names a sale of a
          residential solar system or a community solar subscription agreement.
          For community solar, a <a href="#item-095">separate exit rule</a> also
          bars early termination fees and allows up to 60 days to process a
          customer’s request.
        </p>
        <p>
          <strong>Lease or power purchase agreement (PPA).</strong> With a
          lease, you pay to use the equipment. With a PPA, you buy the power it
          generates. Both appear in the{" "}
          <a href="#item-006">agreement definition</a>. Would either count as a
          “sale” under the cancellation clause? The text leaves that question
          open.
        </p>
      </section>
      <section id="current">
        <h2>What Massachusetts law already requires</h2>
        <p>
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93/Section48">
            Chapter 93, §48
          </a>{" "}
          generally covers household sales, leases or services over $25
          concluded away from the seller’s or lessor’s business address, subject
          to exceptions. The usual deadline is midnight of the third business
          day after signing. Under §48(B), missing required or agreed terms or
          failure to deliver the seller’s or lessor’s signed copy can delay the
          start of that period. Section 48 calls for a bold notice of at least
          10 points near the signature and cancellation forms. It also permits
          qualifying federal notices and forms.
        </p>
        <p>
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2">
            Chapter 142A, §2
          </a>{" "}
          requires written contracts for covered home improvement work over
          $1,000. It addresses applicable cancellation rights and requires a
          signed copy at signing. Both proposals refer to §2. Check which
          existing notice requirements apply to the transaction separately.
        </p>
        <p>
          <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section17">
            Chapter 142A, §17
          </a>{" "}
          bars material departures from plans or specifications without owner
          consent and treats chapter violations as unfair or deceptive
          practices.{" "}
          <a href="#item-033">
            See why the placement of the House rules matters
          </a>
          .
        </p>
        <p>
          For community shared solar contracts covered by{" "}
          <a href="https://www.mass.gov/doc/225-cmr-28-solar-massachusetts-renewable-target-smart-program-30/download#page=28">
            SMART 3.0, 225 CMR 28.12(7)(c), pages 28–29
          </a>
          , state rules already bar early termination fees. A customer’s
          termination must be processed <em>and effective</em> within 60 days.
          The House clause says “processed.”
        </p>
      </section>
      <section id="price">
        <h2>What would I pay over the full term?</h2>
        <p>
          For a system purchase, the House proposal would require the provider
          to disclose any{" "}
          <a href="#item-053">dealer fees or financing charges</a> that a
          comparable cash buyer would avoid. For leases, the form would show{" "}
          <a href="#item-056">monthly payments for the full term</a> and an
          estimated total. A PPA would show{" "}
          <a href="#item-059">rates for the full term</a>. If you pay by the
          kilowatt-hour, the rate alone cannot tell you how many dollars you
          will pay.
        </p>
        <p>
          <strong>If the design changes,</strong> check the revised output as
          well as the panel specifications. The{" "}
          <a href="#item-045">equipment substitution rule</a> addresses
          capacity. Neither proposal expressly{" "}
          <a href="#item-087">restarts cancellation</a> for a revised design.
        </p>
        <p>
          The Senate’s <Link href={hub + "#area-3"}>third study question</Link>{" "}
          asks for a comparison across all four ways of getting solar. Its{" "}
          <Link href={hub + "#area-4"}>fourth</Link> asks what a production
          guarantee is worth.
        </p>
      </section>
      <section id="review">
        <h2>Seven drafting questions from SCR</h2>
        <p>
          These are our questions for reviewing the proposals. The comparisons
          below distinguish bill language from our analysis.
        </p>
        <ol>
          <li>
            Which rights belong to the homeowner, equipment owner or next
            customer?
          </li>
          <li>
            How can each party prove when the complete signed agreement arrived?
          </li>
          <li>
            Who prints the exact cancellation deadline and corrects it after
            late delivery?
          </li>
          <li>Which changes require fresh approval before installation?</li>
          <li>
            Can a customer calculate the total price and any refund from the
            contract?
          </li>
          <li>
            Who must resolve a pending claim after the provider changes hands?
          </li>
          <li>
            How can all nine Senate questions be studied while contract rules
            take effect?
          </li>
        </ol>
        <p>
          We compared{" "}
          <a href="https://malegislature.gov/Bills/194/H450.pdf">H.450</a> with{" "}
          <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=38">
            House §26, proposed Chapter 164, §1M
          </a>{" "}
          and related §§73–75. “Omitted” means the specific language has no
          direct counterpart in the House solar provisions.{" "}
          <Link href="/research/massachusetts-solar-bill-hearing">
            See how the proposals developed
          </Link>
          .
        </p>
        <a
          className="solar-pdf"
          href={pdf}
          download="MA-Solar-Contract-Comparison-2026-12-30.pdf"
        >
          Download all 95 comparisons · PDF · December 30, 2026
        </a>
      </section>
      <SolarComparison />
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
