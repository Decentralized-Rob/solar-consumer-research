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
  title: "Who proposed changes to Massachusetts solar protections?",
  deck: "Two solar companies backed H.450 at a public hearing. Follow the votes that shaped the Senate’s proposed solar investigation.",
  lede: "Sunrun and PosiGen representatives asked lawmakers to give homeowners more time to cancel. A year later, senators faced a different question. Should a state working group investigate how well solar guarantees and refunds actually work?",
  summary:
    "Follow H.450 from testimony to a study order. See how the House solar rules and Senate Section 113 developed and what the Senate changed.",
  seoTitle: "Massachusetts solar bill | H.450 hearing and Section 113 votes",
  seoDescription:
    "Watch Sunrun and PosiGen testify on H.450. Check the Massachusetts solar bill votes, the rejected Cronin amendment and the nine questions in Section 113.",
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
      <nav className="hub-nav" aria-label="Public record">
        <a href="#hearing">Testimony</a>
        <a href="#votes">Votes</a>
        <a href="#cronin">Working group</a>
        <Link href={hub}>Section 113 hub</Link>
      </nav>
      <section id="hearing">
        <h2>Who wanted five business days?</h2>
        <p>
          Representatives Steven Owens and Mark D. Sylvia presented{" "}
          <a href="https://malegislature.gov/Bills/194/H450">H.450</a>, filed{" "}
          <a href="https://malegislature.gov/Bills/194/H450.pdf">
            January 17, 2025
          </a>
          . On July 14, the Joint Committee on Consumer Protection and
          Professional Licensure took{" "}
          <a href="https://malegislature.gov/Events/Hearings/Detail/5282">
            public testimony
          </a>
          . Use the times below if the player starts at the beginning.
        </p>
        <div className="solar-pair">
          <div>
            <b>Sunrun · Bronte Payne</b>
            <p>
              Payne supported H.450, including more time to cancel, a
              salesperson registry and rules for doorstep sales. She also backed
              giving customers a brochure and disclosures before signing.
            </p>
            <a href="https://malegislature.gov/Events/Hearings/Detail/5282?t=2257">
              Watch Payne at 37:37
            </a>
          </div>
          <div>
            <b>PosiGen · Kyle Wallace</b>
            <p>
              Wallace backed the five-business-day minimum. When Representative
              Joseph McKenna asked about delays, Wallace pointed to the time
              already needed for permits and utility approval.
            </p>
            <a href="https://malegislature.gov/Events/Hearings/Detail/5282?t=2437">
              Watch Wallace at 40:37
            </a>
          </div>
        </div>
        <h3>What the lobbying reports tell us</h3>
        <p>
          Payne listed support for H.450 on behalf of Sunrun in both{" "}
          <a href="https://www.sec.state.ma.us/LobbyistPublicSearch/CompleteDisclosure.aspx?sysvalue=hTpfuAXMhicRvD5o4yuXgbzLFMYSeKlpCWh4WJ7%2FaftXQ5HEtYVBT7L91hCeZ1dH">
            January–June 2025
          </a>{" "}
          and{" "}
          <a href="https://www.sec.state.ma.us/LobbyistPublicSearch/CompleteDisclosure.aspx?sysvalue=v%2FmjLQ41YVqm2bof1TANCwT2f8MBvipLEqHprJxn%2FrYjUU79CXEBzZvmH3oZqINz">
            July–December 2025
          </a>
          . Her first filing reports $1,535 for the client across activities.
          The form says she could not allocate that compensation by activity.
          The amount spent on H.450 alone is unknown.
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
        <h2>How the proposals reached different votes</h2>
        <p>
          <strong>November 13, 2025.</strong> On a separate legislative track,
          the telecommunications committee reported{" "}
          <a href="https://malegislature.gov/Bills/194/H4744">H.4744</a>. Its{" "}
          <a href="https://malegislature.gov/Bills/194/H4744.pdf#page=37">
            lines 744–747
          </a>{" "}
          also offered at least five business days for a residential solar sale.
        </p>
        <p>
          <strong>February 26–27, 2026.</strong> House Ways and Means
          substituted{" "}
          <a href="https://malegislature.gov/Bills/194/H5151">H.5151</a>. Its{" "}
          <a href="https://malegislature.gov/Bills/194/H5151.pdf#page=52">
            cancellation clause
          </a>{" "}
          expressly included community solar subscriptions. The House voted{" "}
          <a href="https://malegislature.gov/RollCall/194/HouseRollCall141.pdf">
            128–27
          </a>{" "}
          for the amended bill on February 26. The text appeared the next day as{" "}
          <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=52">
            H.5175
          </a>
          .{" "}
          <Link href="/research/massachusetts-solar-contract-protections#cancellation">
            Compare the cancellation language
          </Link>
          .
        </p>
        <p>
          <strong>March 17 and April 2.</strong> The committee’s{" "}
          <a href="https://malegislature.gov/Reports/30626/CPPL%20Poll%20Results%2003.17.26.pdf.pdf#page=2">
            poll tally, page 2
          </a>{" "}
          shows 11 yes votes on grouping H.450 with 12 other bills for further
          study. The April 2{" "}
          <a href="https://malegislature.gov/Bills/194/H5320">
            study order H.5320
          </a>{" "}
          lists all 13. That vote addressed what to do with H.450. The House had
          already voted on its separate package.
        </p>
        <p>
          <strong>June 25 and July 1.</strong> The Senate proposal began with
          eight solar questions in{" "}
          <a href="https://malegislature.gov/Bills/194/S3143.pdf#page=159">
            S.3143, §100
          </a>
          . On July 1, senators passed their version{" "}
          <a href="https://malegislature.gov/RollCall/194/SenateRollCall205.pdf">
            32–8
          </a>
          . The residential solar review became{" "}
          <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=165">
            S.3166, §113
          </a>
          , with nine questions.
        </p>
      </section>
      <section id="cronin">
        <h2>Who would investigate solar complaints?</h2>
        <p>
          The Senate proposed a 13-member group. The Attorney General and the
          chair of the Department of Public Utilities, or their designees, would
          lead it. The consumer affairs undersecretary or a designee would hold
          a third seat. The Senate president and House speaker would each
          appoint one member.
        </p>
        <p>
          The governor would choose eight people. Three would come from lists
          submitted by the National Consumer Law Center, Green Energy Consumers
          Alliance and League of Women Voters of Massachusetts. Three would come
          from lists submitted by the Solar Energy Industries Association, Solar
          Energy Business Association of New England and Vote Solar. Two would
          bring legal and financial expertise. The organizations would propose
          candidates. The governor would appoint them.
        </p>
        <div className="solar-pair">
          <div>
            <b>Amendment 59 · Rejected</b>
            <p>
              Senator John Cronin proposed 17 seats. He added the energy
              resources commissioner or a designee and increased selections from
              the three solar organizations’ lists from three to six. The
              governor would have made 11 appointments.
            </p>
            <a href="https://malegislature.gov/Journal/Senate/194/1137/sj07012026_1100AM.pdf#page=41">
              Senate journal, pages 41–42
            </a>
          </div>
          <div>
            <b>Amendment 11 · Adopted</b>
            <p>
              Senator Cindy Friedman’s redraft added a review of federal solar
              tax credit losses and ways to limit the harm. It became{" "}
              <Link href={hub + "#area-8"}>question eight</Link>. Virtual power
              plants moved to <Link href={hub + "#area-9"}>question nine</Link>.
            </p>
            <a href="https://malegislature.gov/Bills/194/S3143/Amendments/Senate">
              Senate amendment record
            </a>
          </div>
        </div>
        <h3>What difference would that make at home?</h3>
        <p>
          Cronin’s version called for an inventory of existing protections, a
          review of consumer information and common problems, and
          recommendations for minimum contract and disclosure standards.
          Examples included roof warranties, fees and guarantees.
        </p>
        <p>
          The Senate kept a requirement to publish a technical and plain-English
          inventory of significant product and service problems within 12 months
          of the section taking effect. It specifically calls for evaluating{" "}
          <Link href={hub + "#area-4"}>guarantee enforceability</Link>,{" "}
          <Link href={hub + "#area-5"}>outage compensation</Link> and{" "}
          <Link href={hub + "#area-7"}>whether remedies work</Link>.
        </p>
      </section>
      <section id="conference">
        <h2>Who decides what survives?</h2>
        <p>
          On July 16, the House declined to accept the Senate changes. The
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
        <Link href={hub + "#questions"}>
          Explore the records behind all nine questions →
        </Link>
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
