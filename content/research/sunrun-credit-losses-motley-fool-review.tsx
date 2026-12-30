import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";
import "./sunrun-credit-losses.css";

export const story = {
  id: "sunrun-credit-losses-motley-fool-review",
  slug: "sunrun-credit-losses-motley-fool-review",
  href: "/research/sunrun-credit-losses-motley-fool-review",
  title: "The Motley Fool Gave Sunrun Investors Three Key Insights. We Found a Fourth.",
  deck: "Sunrun’s allowance for credit losses on accounts receivable nearly tripled in four years. Three quarters of that increase came in the year ending September 30, 2026.",
  summary:
    "The Motley Fool reviewed Sunrun’s margins, sales channels and cash forecast. Five years of filings show how much more Sunrun expects to go uncollected.",
  seoTitle: "Sunrun Credit Losses and Defaults: What The Motley Fool Missed",
  seoDescription:
    "Sunrun’s credit loss allowance rose from $12.5 million to $35.7 million in four years. SCR checks The Motley Fool’s Q3 review against five Sunrun filings.",
  keywords: [
    "Sunrun credit losses",
    "Sunrun default rates",
    "Sunrun affiliate sales",
    "Sunrun Q3 2026 earnings",
    "Sunrun consumer complaints",
    "The Motley Fool",
  ],
  openGraphTitle: "The Motley Fool Gave Sunrun Investors Three Key Insights. We Found a Fourth.",
  socialDescription:
    "Sunrun estimated credit losses of $6.82 per $100 of receivables in September 2025. A year later it was $10.95. What can the filings tell us about unpaid bills?",
  twitterDescription:
    "Five years of Sunrun filings show a growing allowance for unpaid bills. We checked what the figures tell us about customer defaults.",
  publishedAt: "December 30, 2026",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  stateCodes: ["MA", "IL"],
  companies: ["Sunrun"],
  topics: [
    "Sunrun credit losses",
    "customer defaults",
    "solar complaints",
    "Sunrun earnings",
    "The Motley Fool",
  ],
  author: "Solar Consumer Research",
  section: "Research",
  featured: true,
} satisfies ResearchStory;

const sources = {
  fool: "https://www.fool.com/earnings/takeaways/2026/12/29/3-key-insights-investors-should-know-about-sunrun-stock/",
  defaults:
    "https://d1io3yog0oux5.cloudfront.net/_0c343a8eaf66e9cbe9507482a63ea16d/sunrun/db/395/4157/pdf/Sunrun_Investor_Presentation_-_November_2026.pdf#page=52",
  filing2022:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-22-000159/run-20220930.htm#i6b3d9679c9364dfc88e428026d62c665_40",
  filing2023:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-23-000202/run-20230930.htm#ie28aa0bc03c041a8b6c2dbbd44ce23e8_40",
  filing2024:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001469367-24-000199/run-20240930.htm#idc49b5d227c84ce2867256522fa9cfcb_40",
  filing2025:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-25-050191/run-20250930.htm#iaf645419cab5423597f1619fd334a477_40",
  filing2026:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070158/run-20260930.htm#i9b77b65675ef473db39ff9c5ff290862_40",
  volume:
    "https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/webcast_transcript/Sunrun-3Q2026-Transcript.pdf#page=4",
  units:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/exhibit991q326.htm#i908b8932dccd4245a1d4809030907371_10",
  release:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/exhibit991q326.htm",
  pricing:
    "https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/webcast_transcript/Sunrun-3Q2026-Transcript.pdf#page=5",
  outlook:
    "https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/webcast_transcript/Sunrun-3Q2026-Transcript.pdf#page=11",
  guidance:
    "https://d1io3yog0oux5.cloudfront.net/_a2fba73bde7c1a73509047e28e0afd09/sunrun/db/418/4148/webcast_transcript/Sunrun-3Q2026-Transcript.pdf#page=6",
  february:
    "https://investors.sunrun.com/news-events/press-releases/detail/364/sunrun-reports-fourth-quarter-and-full-year-2025-financial",
  august:
    "https://investors.sunrun.com/news-events/press-releases/detail/378/sunrun-reports-second-quarter-2026-financial-results",
  capital:
    "https://d1io3yog0oux5.cloudfront.net/_0c343a8eaf66e9cbe9507482a63ea16d/sunrun/db/395/4157/pdf/Sunrun_Investor_Presentation_-_November_2026.pdf#page=37",
  risks:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070158/run-20260930.htm#i9b77b65675ef473db39ff9c5ff290862_133",
  valuation:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070158/run-20260930.htm#i9b77b65675ef473db39ff9c5ff290862_97",
  gbh: "https://www.wgbh.org/news/local/2025-04-28/solar-panel-company-accused-of-shady-business-in-massachusetts",
  attorneyGeneral:
    "https://www.mass.gov/info-details/list-of-complaints-received-by-the-attorney-generals-consumer-advocacy-and-response-division",
  eia2022: "https://www.eia.gov/electricity/data/eia861/archive/zip/f8612022.zip",
  eia2025: "https://www.eia.gov/electricity/data/eia861/zip/f8612025.zip",
  illinois: "https://illinoisshines.com/wp-content/uploads/2026/12/Consumer-Complaint-Report_2025_12_14.xlsx",
  illinoisIndex: "https://illinoisshines.com/violations-report-cp-complaint-report/",
  eia2023: "https://www.eia.gov/electricity/data/eia861/archive/zip/f8612023.zip",
  eia2024: "https://www.eia.gov/electricity/data/eia861/archive/zip/f8612024.zip",
};

// September 30 amounts in thousands of dollars, as reported in each Form 10-Q.
const balances = [
  { year: 2022, net: 218837, allowance: 12452, filing: sources.filing2022 },
  { year: 2023, net: 188892, allowance: 14050, filing: sources.filing2023 },
  { year: 2024, net: 182513, allowance: 17024, filing: sources.filing2024 },
  { year: 2025, net: 248279, allowance: 18186, filing: sources.filing2025 },
  { year: 2026, net: 289933, allowance: 35667, filing: sources.filing2026 },
];
const maxAllowance = Math.max(...balances.map((row) => row.allowance));

function CreditReview() {
  return (
    <div className="credit-review">
      <section className="info-section" aria-label="Review of Sunrun’s third quarter">
        <p>
          In <a href={sources.fool}>its December 29 review of Sunrun stock</a>, The Motley Fool describes a
          company willing to give up sales through outside dealers to protect its margins. What happens to the
          contracts those dealers already sold?
        </p>
        <p>
          On <a href={sources.defaults}>page 52 of its November investor presentation</a>, Sunrun said it
          tightened credit standards in 2026 and reduced the volume of business coming from affiliate partners,
          who have <strong>“systematically higher default rates.”</strong>
        </p>
        <p>
          We checked each of The Motley Fool’s three takeaways and compared the same line in five years of
          Sunrun’s September filings. In 2022, Sunrun estimated that $12.5 million of the money owed to it
          would go uncollected. By 2026, that estimate had reached $35.7 million. The filings leave open how
          much of that increase came from homeowner bills.
        </p>
        <figure className="chart">
          <figcaption>Sunrun’s allowance for credit losses</figcaption>
          <p className="caption">Accounts receivable, as of September 30 each year</p>
          {balances.map(({ year, allowance }) => (
            <div key={year} className="bar">
              <span>{year}</span>
              <div aria-hidden="true">
                <i style={{ width: `${(100 * allowance) / maxAllowance}%` }} />
              </div>
              <b>${(allowance / 1000).toFixed(2)}M</b>
            </div>
          ))}
          <p className="source">
            Source · Sunrun’s September 10-Q filings for <a href={sources.filing2022}>2022</a>,{" "}
            <a href={sources.filing2023}>2023</a>, <a href={sources.filing2024}>2024</a>,{" "}
            <a href={sources.filing2025}>2025</a>, <a href={sources.filing2026}>2026</a>.{" "}
            <a href="#balances">See exact balances</a>.
          </p>
        </figure>
      </section>
      <section className="info-section">
        <h2>How Sunrun got to $3,718 per subscriber</h2>
        <p>
          <a href={sources.fool}>The Motley Fool</a> credits higher prices and a{" "}
          <a href={sources.volume}>record 75% storage attachment rate</a> for the improvement in Sunrun’s
          upfront margin. That margin, measured against contracted subscriber value, rose from 3.7% in the
          second quarter to 7.1% in the third. A year earlier, though, it was <a href={sources.units}>7.3%</a>.
        </p>
        <p>
          We checked <a href={sources.units}>Sunrun’s quarterly figures</a>. The company estimates how much
          financing and other proceeds it can obtain upfront for each new subscriber, then subtracts specified
          costs, including equipment and commissions. It calls the difference{" "}
          <em>Upfront Net Subscriber Value</em>. The dollar figure is an estimate under{" "}
          <a href={sources.release}>Sunrun’s formula</a>, distinct from accounting profit.
        </p>
        <table>
          <caption>Per new subscriber</caption>
          <thead>
            <tr>
              <th scope="col">Sunrun measure</th>
              <th scope="col">Q2 2026</th>
              <th scope="col">Q3 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Estimated upfront proceeds</th>
              <td>$51,949</td>
              <td>$49,597</td>
            </tr>
            <tr>
              <th scope="row">Implied costs deducted</th>
              <td>$49,933</td>
              <td>$45,879</td>
            </tr>
            <tr>
              <th scope="row">Upfront net subscriber value</th>
              <td>$2,016</td>
              <td>$3,718</td>
            </tr>
          </tbody>
        </table>
        <p className="source">
          SCR calculated implied costs by subtracting upfront net subscriber value from estimated proceeds in{" "}
          <a href={sources.units}>Sunrun’s Q3 earnings release, page 11</a>.
        </p>
        <p>
          Estimated proceeds fell $2,352. The costs Sunrun deducted fell roughly $4,054. That left an extra{" "}
          <strong>$1,702 per subscriber</strong>. On the <a href={sources.pricing}>November 4 earnings call</a>,
          management cited pricing and storage among the reasons a different measure, contracted subscriber
          value, rose compared with a year earlier.
        </p>
        <p>
          For the quarter as a whole, Sunrun added{" "}
          <a href={sources.units}>22,957 subscribers, down from 30,104</a> a year earlier. Its broader estimate
          of net value per new subscriber fell <a href={sources.release}>28%, from $13,205 to $9,462</a>. That
          broader measure includes the estimated value of future payments.
        </p>
      </section>
      <section className="info-section">
        <h2>Both sales channels grew over the summer</h2>
        <p>
          <a href={sources.fool}>The Motley Fool</a> puts a 17% gain in direct installations beside a 67%
          decline through affiliates. Each number appears in{" "}
          <a href={sources.volume}>Sunrun’s earnings transcript</a>. They cover different periods.
        </p>
        <table>
          <caption>Installation volume in Q3 2026</caption>
          <thead>
            <tr>
              <th scope="col">Compared with</th>
              <th scope="col">Direct</th>
              <th scope="col">Affiliates</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Q2 2026</th>
              <td>Up 17%</td>
              <td>Up nearly 20%</td>
            </tr>
            <tr>
              <th scope="row">Q3 2025</th>
              <td>Up 9%</td>
              <td>Down 67%</td>
            </tr>
          </tbody>
        </table>
        <p className="source">
          Source · <a href={sources.volume}>Sunrun’s Q3 earnings call, page 4</a>.
        </p>
        <p>
          Compared with the spring, affiliate installations actually grew a little faster than direct
          installations. Compared with the previous summer, the business had shifted sharply toward direct
          sales. Sunrun attributed the affiliate decline to its own decision to cut back and to difficulties
          facing dealers.
        </p>
        <p>
          That distinction matters for investors looking ahead. A shift toward direct sales changes who brings
          in new business. It tells us little about payments on contracts dealers sold in previous years.
        </p>
      </section>
      <section className="info-section">
        <h2>The cash forecast came down twice</h2>
        <p>
          The Motley Fool correctly identifies lower volume as the{" "}
          <a href={sources.outlook}>main reason Sunrun reduced its outlook</a>. Management also cited{" "}
          <a href={sources.guidance}>higher interest rates as a smaller factor</a>. The size of the revision
          becomes clearer if we start in February.
        </p>
        <p>
          Sunrun initially projected <a href={sources.february}>$250 million to $450 million</a> in 2026 cash
          generation. In August it cut that range to <a href={sources.august}>$200 million to $375 million</a>.
          In November the company said it expected <a href={sources.guidance}>about $200 million</a>. That’s
          $150 million, or roughly 43%, below the midpoint of the original forecast.
        </p>
        <p>
          Sunrun’s <a href={sources.release}>cash generation measure</a> includes certain financing proceeds.
          The forecasts exclude{" "}
          <a href={sources.capital}>equipment investments to preserve tax credit eligibility</a>. In November,
          Sunrun estimated <a href={sources.guidance}>$60 million to $70 million</a> of those net investments
          for the year. Including them would leave roughly $130 million to $140 million on the same basis.
          That’s our calculation from the forecast. Full-year results could differ.
        </p>
      </section>
      <section className="info-section" id="balances">
        <h2>How much does Sunrun expect to collect?</h2>
        <p>
          Our fourth finding concerns the bills Sunrun has already issued. In September 2025, the company
          estimated about $6.82 in credit losses for every $100 of gross accounts receivable. A year later, the
          figure was <strong>$10.95 per $100</strong>. Over that year, the allowance rose 96.1% while gross
          receivables grew 22.2%.
        </p>
        <table>
          <caption>Sunrun accounts receivable, September 30</caption>
          <thead>
            <tr>
              <th scope="col">Filing</th>
              <th scope="col">Gross amount</th>
              <th scope="col">Allowance</th>
              <th scope="col">Share of gross</th>
            </tr>
          </thead>
          <tbody>
            {balances.map(({ year, net, allowance, filing }) => {
              const gross = net + allowance;
              return (
                <tr key={year}>
                  <th scope="row">
                    <a href={filing}>{year}</a>
                  </th>
                  <td>${(gross / 1000).toFixed(3)}M</td>
                  <td>${(allowance / 1000).toFixed(3)}M</td>
                  <td>{((100 * allowance) / gross).toFixed(2)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="source">
          Each year links to Sunrun’s Form 10-Q. SCR added the allowance back to net accounts receivable to
          calculate the gross balance, then divided the allowance by that balance. M means millions of dollars.
        </p>
        <p>
          Over four years, gross receivables grew 40.8%. The allowance grew 186.4%. Of the $23.215 million
          increase, $17.481 million came in the final year. That’s about three quarters of the change.
        </p>
        <p>
          The <a href={sources.filing2026}>receivables footnote</a> includes money due from system sales and
          grid services alongside customer bills. Sunrun reports one allowance for the group. The 10.95%
          measures expected losses across those balances. It cannot tell us what percentage of homeowners
          stopped paying.
        </p>
        <p>
          Sunrun uses a separate test in its <a href={sources.defaults}>investor presentation</a>. It counts
          systems after 12 months of nonpayment and a related principal payment under the financing transaction,
          then subtracts systems that became current again. Each system gets equal weight regardless of its
          value. Its long-term annualized net default rate has averaged about 0.50% to 0.75%.
        </p>
        <p>
          The <a href={sources.defaults}>chart on page 52</a> groups systems by the year they received
          permission to operate. It tracks payments through March 31, 2026. Near the two-year mark, the highest
          affiliate line reaches roughly 2.9%, compared with about 1.4% for the highest direct line. These are
          visual estimates for individual groups. The lines overlap, and the chart gives no average for either
          sales channel. It also identifies credit profiles and geography among the factors that can affect
          payments.
        </p>
        <h3>Why a quarter of a percentage point matters</h3>
        <p>
          Sunrun describes customer defaults to date as{" "}
          <a href={sources.risks}>immaterial in its risk disclosures</a>. It also warns that defaults exceeding
          expectations could reduce the financing available for new projects.
        </p>
        <p>
          In its <a href={sources.valuation}>September valuation table</a>, Sunrun estimates the present value
          of payments under existing contracts. It calls this measure Contracted Gross Earning Assets. At a 6%
          discount rate, increasing the assumed annual net default rate from 0.50% to 0.75% lowers that estimate
          from $16.052 billion to $15.560 billion.
        </p>
        <p>
          That <strong>$492 million difference</strong> shows how sensitive the valuation is to one assumption.
          It does not represent a loss Sunrun has incurred. Neither estimate assigns a dollar amount to consumer
          complaints.
        </p>
      </section>
      <section className="info-section">
        <h2>What happens when the homeowner disputes the bill?</h2>
        <p>
          In Massachusetts, <a href={sources.gbh}>GBH interviewed homeowners</a> who said they stopped paying
          after disputes over their bills or how their systems performed. Sunrun challenged parts of their
          accounts. Those interviews explain why a homeowner might withhold payment. They don’t establish which
          accounts met Sunrun’s default test.
        </p>
        <p>
          We counted 63 complaints naming Sunrun in 2022 and 162 in 2025 among solar complaints matched across
          two exports from the <a href={sources.attorneyGeneral}>Massachusetts Attorney General’s Office</a>.
          The number of matched solar complaints across all businesses fell from 537 to 475. Publication of a
          complaint does not establish what happened.
        </p>
        <p>
          Sunrun’s reported Massachusetts residential customer count rose from{" "}
          <a href={sources.eia2022}>40,298 in 2022 (ZIP)</a> to{" "}
          <a href={sources.eia2025}>65,770 in 2025 (ZIP)</a>. Using those federal counts, matched complaints
          rose from 15.6 to 24.6 per 10,000 reported customers, an increase of about 58%. Most of the jump
          happened in 2023. The rate edged down in 2025 even as the number of complaints rose.
        </p>
        <details>
          <summary>How SCR counted the Massachusetts complaints</summary>
          <p>
            In the{" "}
            <a
              href="/research-files/MA-Solar-Supporting-Research-Data.xlsx"
              download="MA-Solar-Supporting-Research-Data.xlsx"
            >
              SCR supporting workbook (Excel)
            </a>
            , filter the 02-MA-records sheet for “Both” and “Sunrun.” The 486 matches across 2022 through 2025
            count records. We cannot tell how many distinct customers they represent or whether everyone who
            complained became a customer.
          </p>
          <p>
            The two intervening years had 116 matches for{" "}
            <a href={sources.eia2023}>48,231 customers in 2023 (ZIP)</a> and 145 for{" "}
            <a href={sources.eia2024}>57,153 in 2024 (ZIP)</a>. That works out to 24.1 and 25.4 complaints per
            10,000 customers.
          </p>
          <p>
            In each federal EIA-861 archive, open Sales_Ult_Cust for that year, then the States tab. Look for
            Sunrun, utility 59647, in Massachusetts. We used residential customers in column L, row 2224 in 2022
            and row 2155 in 2025. The 2022 total column shows 43,741 despite zeros in other sectors. Using that
            figure instead would put the increase at 71%. The 58% estimate uses the same residential field in
            both years and unrounded ratios.
          </p>
        </details>
        <p>
          In Illinois, the <a href={sources.illinois}>Illinois Shines complaint file (Excel)</a> lists 81
          distributed generation complaints naming Sunrun Installation Services through December 14, 2025, and
          189 over the same period in 2026. That’s up 133%. Of the 189, <strong>157 came after March 31</strong>
          , the cutoff for Sunrun’s default chart. Those 157 records fall outside the period covered by the
          chart.
        </p>
        <p className="source">
          In the <a href={sources.illinoisIndex}>Illinois Shines report</a>, SCR counted all statuses under
          “Complaint - DG” for vendor ID 101 from January 1 to December 14 in each year. The file name includes
          2025, but entries run through December 14, 2026. The vendor field does not identify the sales channel.
        </p>
        <p>
          <strong>
            Of the $17.481 million increase in the allowance over the last year, how much came from residential
            customer bills?
          </strong>{" "}
          Sunrun could answer that question by breaking out the allowance by type of receivable.
        </p>
        <p>
          For those accounts, the order of events matters. A homeowner who was current, disputed a bill and then
          stopped paying presents a different collection problem from one who first complained after falling
          behind. To tell those two stories apart, investors would need to know how often a dispute came before
          the first missed payment. Neither the complaint records nor Sunrun’s default chart links the two
          events account by account.
        </p>
      </section>
      <section className="info-section" aria-label="About this review">
        <p className="source">
          <strong>About this review.</strong> Solar Consumer Research checked{" "}
          <a href={sources.fool}>The Motley Fool’s December 29 article</a> against Sunrun’s filings and public
          records. This review offers no recommendation to buy or sell Sunrun shares. Read our{" "}
          <Link href="/methodology">research methodology</Link> and{" "}
          <Link href="/research/sunrun-q3-2026-earnings">earlier coverage of Sunrun’s third quarter</Link>.
        </p>
      </section>
    </div>
  );
}
export const article = defineResearchArticle({
  story,
  config: {
    breadcrumbLabel: "Sunrun credit losses and defaults",
    sources: Object.entries(sources).map(([name, url]) => ({ name, url })),
    mentions: [{ "@type": "Organization", name: "The Motley Fool" }],
  },
  Body: CreditReview,
});
