import { MassachusettsSolarSeries } from "../../components/massachusetts-solar-series";
import Link from "next/link";
import {
  defineResearchArticle,
  type ResearchStory,
} from "../../lib/research-article";
import "./section-113.css";

export const story = {
  id: "massachusetts-solar-bill-hearing",
  slug: "massachusetts-solar-bill-hearing",
  href: "/research/massachusetts-solar-bill-hearing",
  title: "How the Massachusetts House and Senate split on solar protections",
  deck: "Sunrun and PosiGen backed more time to cancel. The House proposed contract rules and the Senate voted to study what happens after homeowners sign.",
  lede: "The Massachusetts House voted to give solar buyers at least five business days to cancel. When the Senate rewrote the energy bill, it left out that provision and proposed a statewide review of solar companies’ sales practices, contracts and service.",
  summary:
    "Follow the testimony on H.450, the lease term that disappeared from the House energy bill and the Senate votes that shaped Section 113.",
  seoTitle: "Massachusetts solar bill | From the H.450 hearing to Section 113",
  seoDescription:
    "Hear Sunrun and PosiGen on cancellation rights. Trace the changes to Massachusetts solar leases and the Senate amendments that shaped Section 113.",
  articleSection: "Massachusetts solar research",
  publishedAt: "December 30, 2026",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  stateCodes: ["MA"],
  companies: ["Sunrun", "PosiGen"],
  topics: [
    "H.450",
    "H.5175",
    "Section 113",
    "solar contracts",
    "solar complaints",
  ],
  section: "Research",
} satisfies ResearchStory;

const hub = "/research/massachusetts-solar-bill-section-113";
function Hearing() {
  return (
    <div className="ma113 solar-guide">
      <div className="solar-intro">
        <p>
          Consider a company that guarantees how much electricity your panels
          will produce. Under the{" "}
          <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=46">
            House bill
          </a>
          , a provider could point you to the page that describes a production
          guarantee. Under{" "}
          <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=166">
            Section 113 of the Senate bill
          </a>
          , a working group would investigate what that guarantee is worth and
          whether you can collect if the panels fall short.
        </p>
        <p>
          We traced how the two chambers arrived at those proposals, beginning
          with a hearing on a separate solar bill. The{" "}
          <a href="https://malegislature.gov/Bills/194/H5175">
            House and Senate appointed negotiators
          </a>{" "}
          on July 16, 2026. As of December 30, neither version has become law.
        </p>
      </div>
      <MassachusettsSolarSeries current={story.slug} />
      <nav className="hub-nav" aria-label="Legislative history">
        <a href="#hearing">Public testimony</a>
        <a href="#votes">House votes</a>
        <a href="#cronin">Senate amendments</a>
        <a href="#conference">Negotiations</a>
      </nav>
      <section id="hearing">
        <h2>Two solar companies backed a longer cancellation period</h2>
        <p>
          Representatives Steven Owens and Mark Sylvia filed{" "}
          <a href="https://malegislature.gov/Bills/194/H450">H.450</a>, a
          standalone solar consumer protection bill, on{" "}
          <a href="https://malegislature.gov/Bills/194/H450.pdf">
            January 17, 2025
          </a>
          . It would give buyers at least five business days to cancel a covered
          solar purchase without a penalty.
        </p>
        <p>
          At a{" "}
          <a href="https://malegislature.gov/Events/Hearings/Detail/5282">
            July 14, 2025 hearing
          </a>{" "}
          of the Joint Committee on Consumer Protection and Professional
          Licensure, representatives of Sunrun and PosiGen urged lawmakers to
          advance the bill. They described how the proposal would work at the
          door and after the customer signed.
        </p>
        <div className="solar-pair">
          <div>
            <b>Sunrun · Bronte Payne</b>
            <p>
              Payne, Sunrun’s senior policy manager, supported more time to
              cancel. She also backed a salesperson registry, rules for doorstep
              sales and a standard form and brochure customers would receive
              before signing.
            </p>
            <a href="https://malegislature.gov/Events/Hearings/Detail/5282?t=2257">
              Watch Payne at 37:37
            </a>
          </div>
          <div>
            <b>PosiGen · Kyle Wallace</b>
            <p>
              Representative Joseph McKenna asked whether five days would delay
              installations. Wallace, PosiGen’s vice president of public policy,
              said permits and utility approvals typically took weeks. He
              supported five days as a minimum.
            </p>
            <a href="https://malegislature.gov/Events/Hearings/Detail/5282?t=2437">
              Watch Wallace at 40:37
            </a>
          </div>
        </div>
        <h3>Sunrun’s position in the state lobbying records</h3>
        <p>
          Payne listed support for H.450 on behalf of Sunrun in both{" "}
          <a href="https://www.sec.state.ma.us/LobbyistPublicSearch/CompleteDisclosure.aspx?sysvalue=hTpfuAXMhicRvD5o4yuXgbzLFMYSeKlpCWh4WJ7%2FaftXQ5HEtYVBT7L91hCeZ1dH">
            January–June 2025
          </a>{" "}
          and{" "}
          <a href="https://www.sec.state.ma.us/LobbyistPublicSearch/CompleteDisclosure.aspx?sysvalue=v%2FmjLQ41YVqm2bof1TANCwT2f8MBvipLEqHprJxn%2FrYjUU79CXEBzZvmH3oZqINz">
            July–December 2025
          </a>
          . Her first filing lists $1,535 in compensation across her work for
          Sunrun. She reported that she could not break the amount down by
          activity, so the filing gives no separate figure for work on H.450.
        </p>
        <p>
          If a disclosure link opens a state access check, use the{" "}
          <a href="https://www.sec.state.ma.us/LobbyistPublicSearch/Default.aspx">
            Massachusetts lobbyist search
          </a>
          . Look up Bronte Payne for 2025 and find “House Bill 450” under Sunrun
          Inc. These records describe her position on the original solar bill.
        </p>
      </section>
      <section id="votes">
        <h2>What changed in the House energy bill</h2>
        <p>
          While H.450 was still in committee, the Joint Committee on
          Telecommunications, Utilities and Energy reported a separate energy
          bill on November 13, 2025. That bill,{" "}
          <a href="https://malegislature.gov/Bills/194/H4744">H.4744</a>, also
          included{" "}
          <a href="https://malegislature.gov/Bills/194/H4744.pdf#page=37">
            at least five business days to cancel a residential solar sale
          </a>
          .
        </p>
        <h3>A lease term disappeared in the next draft</h3>
        <p>
          The November text listed a term that could matter if a company failed
          to live up to its lease. It required the agreement to include the{" "}
          <a href="https://malegislature.gov/Bills/194/H4744.pdf#page=39">
            “right to withhold payment for noncompliance of the lease”
          </a>
          . It gave no procedure for using that right.
        </p>
        <p>
          On February 25, 2026, House Ways and Means reported a{" "}
          <a href="https://malegislature.gov/Bills/194/H5151">
            new draft, H.5151
          </a>
          . The{" "}
          <a href="https://malegislature.gov/Bills/194/H5151.pdf#page=50">
            revised lease terms
          </a>{" "}
          omitted that language. The{" "}
          <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=50">
            House version
          </a>{" "}
          also leaves it out. The change concerns what these bills would require
          a lease to say. Existing rights under other laws and individual
          contracts are a separate question.
        </p>
        <p>
          The February draft also{" "}
          <a href="https://malegislature.gov/Bills/194/H5151.pdf#page=52">
            included community solar subscriptions
          </a>{" "}
          in the cancellation clause. On February 26 the House passed the
          amended energy bill{" "}
          <a href="https://malegislature.gov/RollCall/194/HouseRollCall141.pdf">
            128 to 27
          </a>
          . The House published that text the next day as{" "}
          <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=52">
            H.5175
          </a>
          .
        </p>
        <h3>What happened to the original solar bill</h3>
        <p>
          The{" "}
          <a href="https://malegislature.gov/Reports/30626/CPPL%20Poll%20Results%2003.17.26.pdf.pdf#page=2">
            committee poll ending March 17
          </a>{" "}
          recorded 11 votes to group H.450 with 12 other bills for further
          study. The committee reported{" "}
          <a href="https://malegislature.gov/Bills/194/H5320">
            study order H.5320
          </a>{" "}
          on April 2. By then, the House had already passed the separate energy
          package.
        </p>
        <p>
          That distinction matters when comparing the two texts. H.450 proposed
          a warning beside the signature. The House energy bill proposed the
          same minimum period without that specific warning. Our{" "}
          <Link href="/research/massachusetts-solar-contract-protections#cancellation">
            comparison of the cancellation clauses
          </Link>{" "}
          shows what a buyer would see.
        </p>
      </section>
      <section id="cronin">
        <h2>How the Senate shaped the solar review</h2>
        <p>
          On June 25, Senate Ways and Means recommended replacing the House
          text.{" "}
          <a href="https://malegislature.gov/Bills/194/S3143.pdf#page=159">
            Section 100 of its draft
          </a>{" "}
          gave a working group eight areas to investigate. Among them was
          whether customers should receive compensation when their systems stop
          working.
        </p>
        <p>
          Two amendments on July 1 show how senators approached the scope of
          that review. One would have changed who served on the group and what
          it studied. The other added a question about the loss of federal solar
          tax credits.
        </p>
        <div className="solar-pair">
          <div>
            <b>Amendment 59 · Rejected</b>
            <p>
              Senator John Cronin proposed expanding the group from 13 to 17. He
              would add the energy resources commissioner or a designee and
              increase the number of appointments drawn from three solar
              organizations’ lists from three to six.
            </p>
            <a href="https://malegislature.gov/Journal/Senate/194/1137/sj07012026_1100AM.pdf#page=41">
              Senate journal, pages 41–42
            </a>
          </div>
          <div>
            <b>Amendment 11 · Adopted</b>
            <p>
              Senator Cindy Friedman and her colleagues added a review of how
              losing federal solar tax credits affects Massachusetts and how to
              limit the harm. That became{" "}
              <Link href={hub + "#area-8"}>the eighth topic</Link>. Virtual
              power plants moved to <Link href={hub + "#area-9"}>ninth</Link>.
            </p>
            <a href="https://malegislature.gov/Bills/194/S3143/Amendments/Senate">
              Senate amendment record
            </a>
          </div>
        </div>
        <p>
          Cronin’s amendment called for an inventory of existing protections and
          recommendations for minimum contract terms, including possible
          disclosures about fees and roof warranties. It would have replaced the
          specific instruction to evaluate outage compensation with a broader
          review of common problems and possible solutions.
        </p>
        <p>
          Senators rejected that amendment and{" "}
          <a href="https://malegislature.gov/Journal/Senate/194/1137/sj07012026_1100AM.pdf#page=52">
            adopted the tax credit amendment
          </a>
          . The Senate then passed its version of the energy bill{" "}
          <a href="https://malegislature.gov/RollCall/194/SenateRollCall205.pdf">
            32 to 8
          </a>
          . Like the House tally, that vote covered the entire energy bill. The
          solar review appears in{" "}
          <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=165">
            Section 113 of S.3166
          </a>
          .
        </p>
        <h3>Who would conduct the review</h3>
        <p>
          The Attorney General and the chair of the Department of Public
          Utilities, or their designees, would lead the 13-member group. The
          consumer affairs undersecretary or a designee would hold a third seat.
          The Senate president and House speaker would each appoint one member.
        </p>
        <p>
          The governor would appoint the other eight. Three would come from
          lists submitted by the National Consumer Law Center, Green Energy
          Consumers Alliance and League of Women Voters of Massachusetts. Three
          would come from lists submitted by the Solar Energy Industries
          Association, Solar Energy Business Association of New England and Vote
          Solar. The last two would bring legal and financial expertise.
        </p>
        <p>
          Within 12 months of Section 113 taking effect, the group would have to
          publish a technical and a plain-English account of significant
          problems it identified. Its work would include{" "}
          <Link href={hub + "#area-4"}>
            whether customers can enforce guarantees
          </Link>
          , <Link href={hub + "#area-5"}>compensation for outages</Link> and{" "}
          <Link href={hub + "#area-7"}>how well existing remedies work</Link>.
        </p>
      </section>
      <section id="conference">
        <h2>What the six negotiators have to resolve</h2>
        <p>
          On July 16, 2026, the House declined to accept the Senate changes. The
          chambers appointed Representatives Cusack, Michlewitz and Jones and
          Senators Barrett, Creem and Tarr to negotiate. This is the latest
          action on the{" "}
          <a href="https://malegislature.gov/Bills/194/H5175">
            official docket
          </a>{" "}
          as checked December 30, 2026.
        </p>
        <p>
          Under{" "}
          <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=165">
            the Senate text
          </a>
          , the group would convene within 45 days of the act taking effect,
          hold its first meeting by February 1, 2027 and conduct at least three
          public hearings. Its report would be due January 31, 2028. These dates
          depend on which terms lawmakers adopt.
        </p>
        <p>
          Our{" "}
          <Link href="/research/massachusetts-solar-contract-protections">
            95 contract comparisons
          </Link>{" "}
          show which protections the House proposed. The{" "}
          <Link href={hub + "#questions"}>
            Massachusetts records behind the nine Senate topics
          </Link>{" "}
          show what a working group could investigate if lawmakers keep Section
          113.
        </p>
      </section>
    </div>
  );
}
export const article = defineResearchArticle({
  story,
  Body: Hearing,
  config: {
    breadcrumbLabel: "Massachusetts solar hearing and votes",
    sources: [
      {
        name: "November energy bill, lease terms",
        url: "https://malegislature.gov/Bills/194/H4744.pdf#page=39",
      },
      {
        name: "House Ways and Means lease terms",
        url: "https://malegislature.gov/Bills/194/H5151.pdf#page=50",
      },
      {
        name: "House-passed lease terms",
        url: "https://malegislature.gov/Bills/194/H5175.pdf#page=50",
      },
      {
        name: "H.450 history",
        url: "https://malegislature.gov/Bills/194/H450",
      },
      {
        name: "Joint committee hearing, July 14, 2025",
        url: "https://malegislature.gov/Events/Hearings/Detail/5282",
      },
      {
        name: "Committee poll results",
        url: "https://malegislature.gov/Reports/30626/CPPL%20Poll%20Results%2003.17.26.pdf.pdf#page=2",
      },
      {
        name: "H.5175 legislative history",
        url: "https://malegislature.gov/Bills/194/H5175",
      },
      {
        name: "Senate journal, July 1, 2026",
        url: "https://malegislature.gov/Journal/Senate/194/1137/sj07012026_1100AM.pdf#page=41",
      },
      {
        name: "Senate solar working group",
        url: "https://malegislature.gov/Bills/194/S3166.pdf#page=165",
      },
    ],
  },
});
