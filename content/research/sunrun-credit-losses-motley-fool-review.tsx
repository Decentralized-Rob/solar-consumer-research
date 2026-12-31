import Link from "next/link";
import { defineResearchArticle, type ResearchStory } from "../../lib/research-article";
import "./sunrun-credit-losses.css";

export const story = {
  id: "sunrun-credit-losses-motley-fool-review",
  slug: "sunrun-credit-losses-motley-fool-review",
  href: "/research/sunrun-credit-losses-motley-fool-review",
  title: "The Motley Fool Gave Sunrun Investors Three Key Insights. We Found a Fourth.",
  deck: "Sunrun’s allowance for credit losses nearly tripled in four years, from $12.5 million to $35.7 million. How much came from unpaid homeowner bills?",
  summary:
    "Sunrun expects to collect less of each dollar it’s owed. We checked The Motley Fool’s review against five years of filings and two states’ complaint records.",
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
  publishedAt: "January 5, 2027",
  datePublished: "2027-01-05",
  dateModified: "2027-01-05",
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
  foolNovember:
    "https://www.fool.com/earnings/call-transcripts/2026/11/05/sunrun-run-q3-2026-earnings-call-transcript/",
  upfrontDrivers:
    "https://d1io3yog0oux5.cloudfront.net/_0c343a8eaf66e9cbe9507482a63ea16d/sunrun/db/395/4157/pdf/Sunrun_Investor_Presentation_-_November_2026.pdf#page=31",
  priorResults:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-25-050170/0001628280-25-050170.pdf#page=14",
  record:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=3",
  quarter:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=4",
  unitTable:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=13",
  additions:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=14",
  attachment:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=15",
  definitions:
    "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-070143/0001628280-26-070143.pdf#page=17",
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
          For every $100 owed to Sunrun in <a href={sources.filing2025}>September 2025</a>, the company expected
          $6.82 to go uncollected. By <a href={sources.filing2026}>September 2026</a>, that estimate had risen
          to <strong>$10.95</strong>. Sunrun reports one figure for several kinds of bills, so we can’t tell
          how much of the increase came from homeowners.
        </p>
        <p>
          That question came up when we read <a href={sources.fool}>The Motley Fool’s December 29 review of
          Sunrun stock</a>. The article describes a company willing to give up sales through outside dealers to
          protect its margins. What happens to the contracts those dealers already sold?
        </p>
        <p>
          On <a href={sources.defaults}>page 52 of its November investor presentation</a>, Sunrun said it tightened
          credit standards in 2026 and reduced business through affiliate partners, who have{" "}
          <strong>“systematically higher default rates.”</strong> We checked the three takeaways against Sunrun’s
          results and compared five September filings to see what they reveal about unpaid bills.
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
      <section className="info-section" id="balances">
        <h2>Expected losses grew faster than the bills outstanding</h2>
        <p>
          In the year ending September 30, 2026, gross accounts receivable grew 22.2%. Sunrun’s allowance for
          credit losses rose <strong>96.1%</strong>. That one year accounted for $17.481 million of the
          $23.215 million increase since September 2022, about three quarters of the change.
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
          Over the full four years, gross receivables grew 40.8% and the allowance grew 186.4%.
          The <a href={sources.filing2026}>2026 receivables table</a> includes system sales, grid services and
          other amounts alongside customer bills. The 10.95% measures the share of those dollars Sunrun expects
          to lose. It cannot tell us what percentage of homeowners stopped paying.
        </p>
      </section>
      <section className="info-section">
        <h2>Both sales channels grew from the previous quarter</h2>
        <p>
          <a href={sources.fool}>The Motley Fool</a> said a 17% increase in direct installations helped offset
          a 67% decline in affiliate volume. The first figure compares Q3 with Q2. The second compares Q3 with
          the same quarter a year earlier.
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
          The Motley Fool’s own <a href={sources.foolNovember}>November 5 summary</a> paired the 9% annual
          gain in direct installations with the 67% annual decline through affiliates. From Q2 to Q3, affiliates
          grew faster than direct installations. Sunrun <a href={sources.volume}>attributed the annual decline</a>{" "}
          to its decision to scale back partnerships and to difficulties facing dealers.
        </p>
        <h3>What the default chart shows</h3>
        <p>
          <a href={sources.defaults}>Sunrun’s chart</a> groups systems by sales channel and the year they
          received permission to operate. It tracks payments through March 31, 2026. Near the two-year mark,
          the highest affiliate line reaches roughly 2.9% and the highest direct line about 1.4%. These are
          visual estimates for individual groups. The lines overlap and the chart gives no average for either sales channel.
        </p>
        <p>
          Sunrun counts a default after 12 months of nonpayment and a related principal payment under the financing
          agreement. It subtracts systems that became current again and gives each system equal weight. Across its
          portfolio, Sunrun puts the <a href={sources.defaults}>long-term average annualized net default rate</a>{" "}
          at about 0.50% to 0.75%. Geography and credit profiles can also affect payment performance.
        </p>
        <p>
          Sunrun <a href={sources.risks}>describes customer defaults to date as immaterial</a> and warns that
          higher defaults could reduce financing for new projects. Its <a href={sources.valuation}>September
          valuation table</a> shows what happens to the estimated present value of contracted payments when
          the assumed annual net default rate rises from 0.50% to 0.75%. At a 6% discount rate, that value
          falls from $16.052 billion to $15.560 billion.
        </p>
        <p>
          The <strong>$492 million difference</strong> compares two scenarios Sunrun modeled. It does not
          represent an actual loss or a cost attributable to complaints.
        </p>
      </section>
      <section className="info-section">
        <h2>A record battery share with 4,741 fewer new storage customers</h2>
        <p>
          The Motley Fool correctly reported <a href={sources.record}>Sunrun’s record 75% storage attachment
          rate</a>. Sunrun <a href={sources.attachment}>divides the number of new customers with storage by
          all new customers</a>. Both counts fell year over year.
        </p>
        <table>
          <caption>Customers added during the quarter</caption>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">Q3 2025</th>
              <th scope="col">Q2 2026</th>
              <th scope="col">Q3 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">All new customers</th><td>32,833</td><td>20,979</td><td>24,096</td></tr>
            <tr><th scope="row">With storage</th><td>22,822</td><td>15,531</td><td>18,081</td></tr>
            <tr><th scope="row">Storage share</th><td>70%</td><td>74%</td><td>75%</td></tr>
          </tbody>
        </table>
        <p className="source">
          Sources · Sunrun’s <a href={sources.priorResults}>Q3 2025 results</a> and{" "}
          <a href={sources.additions}>Q3 2026 results</a>.
        </p>
        <p>
          Sunrun added 16.4% more customers with storage than in Q2. Compared with a year earlier, it added
          20.8% fewer. The share rose because total customer additions fell faster, down 26.6%.
        </p>
      </section>
      <section className="info-section">
        <h2>What the $3,718 per subscriber measures</h2>
        <p>
          <a href={sources.fool}>The Motley Fool</a> calls Upfront Net Subscriber Value an estimated net profit
          margin. <a href={sources.definitions}>Sunrun’s formula</a> subtracts specified costs, including
          equipment and commissions, from estimated upfront proceeds. It reports the dollar estimate per new
          subscriber and the margin as a percentage of contracted subscriber value.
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
          SCR calculated implied costs by subtracting upfront net value from estimated proceeds in{" "}
          <a href={sources.unitTable}>Sunrun’s quarterly table</a>.
        </p>
        <p>
          Proceeds fell $2,352 per subscriber, but implied costs fell $4,054. That left $1,702 more per
          subscriber. The <a href={sources.units}>margin rose from 3.7% to 7.1%</a>, still below the 7.3%
          recorded a year earlier.
        </p>
        <p>
          The Motley Fool credited price increases and battery adoption. On the{" "}
          <a href={sources.pricing}>November 4 call</a>, Sunrun cited both to explain annual growth in the
          value of contracted payments. For the annual gain in upfront net value,{" "}
          <a href={sources.upfrontDrivers}>Sunrun pointed mainly to a higher advance rate</a>, the share of
          contracted value it expected to receive upfront. Larger systems and higher battery adoption added
          costs. The advance rate <a href={sources.unitTable}>held at 94.4% from Q2 to Q3</a>.
        </p>
        <h3>What happened across all new subscribers?</h3>
        <p>
          Year over year, upfront net value per subscriber rose 5.6%, from $3,522 to $3,718. Subscriber
          additions fell from 30,104 to 22,957. Multiplying those figures puts total upfront net value at{" "}
          <strong>$85.4 million, down 19.5%</strong> from $106.0 million a year earlier.
        </p>
        <p className="source">
          SCR used <a href={sources.unitTable}>Sunrun’s rounded figures</a> and calculated the change before
          rounding the totals. Sunrun <a href={sources.priorResults}>reported $106 million for Q3 2025</a>.
          The Q3 2026 total is SCR’s estimate. Actual financing proceeds can differ.
        </p>
        <p>
          Sunrun also calculates a broader measure that includes expected future payments. That figure,{" "}
          <a href={sources.quarter}>Net Subscriber Value</a>, fell 28% year over year, from $13,205 to $9,462
          per new subscriber.
        </p>
      </section>

      <section className="info-section">
        <h2>What the $200 million cash forecast leaves out</h2>
        <p>
          The Motley Fool identified slower sales as the reason for the lower forecast. Management called{" "}
          <a href={sources.outlook}>lower volume the main factor</a> and also cited{" "}
          <a href={sources.guidance}>higher interest rates</a>.
        </p>
        <p>
          Sunrun projected <a href={sources.february}>$250 million to $450 million in February</a> and{" "}
          <a href={sources.august}>$200 million to $375 million in August</a>. Its{" "}
          <a href={sources.guidance}>November forecast of about $200 million</a> for 2026 was $150 million,
          or about 43%, below the midpoint of the original range.
        </p>
        <p>
          Sunrun’s <a href={sources.release}>Cash Generation measure</a> includes certain financing proceeds.
          The forecasts exclude equipment investments to <a href={sources.capital}>preserve tax credits</a>.
          Subtracting the <a href={sources.guidance}>$60 million to $70 million</a> Sunrun expected to invest
          on a net basis leaves roughly $130 million to $140 million for the year, by SCR’s calculation.
        </p>
        <p>
          The difference was already visible in Q3. <a href={sources.quarter}>Sunrun reported $6 million in
          Cash Generation</a>. Excluding $50 million in net equipment investments raised that figure to $56 million.
        </p>
      </section>
      <section className="info-section">
        <h2>What happens when a homeowner disputes the bill?</h2>
        <p>
          In Massachusetts, <a href={sources.gbh}>GBH interviewed homeowners</a> who said they stopped paying
          after disputes over billing or system performance. Sunrun disputed parts of their accounts.
          The interviews don’t establish which accounts met Sunrun’s default test.
        </p>
        <p>
          SCR matched solar complaint records in two exports from the{" "}
          <a href={sources.attorneyGeneral}>Massachusetts Attorney General’s Office</a>. Complaints naming
          Sunrun rose from 63 in 2022 to 162 in 2025, up <strong>157%</strong>. The total across all businesses
          in the matched sample fell from 537 to 475, down 11.5%.
        </p>
        <p>
          Sunrun’s reported residential customer count in Massachusetts grew from{" "}
          <a href={sources.eia2022}>40,298 in 2022 (ZIP)</a> to <a href={sources.eia2025}>65,770 in 2025 (ZIP)</a>.
          Matched complaints per 10,000 reported customers rose from 15.6 to 24.6, up about 58%. Most of that
          increase came in 2023. The rate edged down in 2025.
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
          The <a href={sources.illinois}>Illinois Shines complaint file (Excel)</a> lists 81 distributed
          generation complaints naming Sunrun Installation Services from January 1 through December 14, 2025.
          In the same period in 2026, it lists 189, up 133%. Of those 189 records, <strong>157 came after
          March 31</strong>, the cutoff for Sunrun’s default chart.
        </p>
        <p className="source">
          SCR counted every status under “Complaint - DG” for vendor ID 101 in the{" "}
          <a href={sources.illinoisIndex}>Illinois Shines report</a>. The file name includes 2025, but entries
          run through December 14, 2026. The vendor field does not identify the sales channel. Filing a complaint
          does not establish what happened.
        </p>
        <p>
          <strong>How much of the $17.481 million increase in Sunrun’s allowance came from residential bills?</strong>{" "}
          A breakdown by type of receivable would help answer that question.
        </p>
        <p>
          To understand whether disputes contributed to missed payments, we’d need to know which came first.
          Was the homeowner current when the dispute began, or had payments already stopped? Neither the
          complaint records nor Sunrun’s chart links those events account by account.
        </p>
      </section>
      <section className="info-section" aria-label="About this review">
        <p className="source">
          On December 31, 2026, SCR asked The Motley Fool for comment on the sales comparison, margin, cash forecast and affiliate defaults.
        </p>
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
