import Link from "next/link";
import {
  defineResearchArticle,
  type ResearchStory,
} from "../../lib/research-article";
import { Question, Questions } from "../../components/section-113-questions";
import "./section-113.css";

export const story = {
  id: "massachusetts-solar-bill-section-113",
  slug: "massachusetts-solar-bill-section-113",
  href: "/research/massachusetts-solar-bill-section-113",
  title: "What would change for Massachusetts solar customers?",
  deck: "Compare proposed solar contract rules with the nine questions the Senate wants investigated, from sales promises to repairs and refunds.",
  lede: "How long would you have to cancel? Who pays when the panels stop working? The House proposed rules for solar sales. Under Senate Section 113, a working group would investigate problems from the first sales pitch through the last payment.",
  summary:
    "Compare the House proposal with Senate Section 113. Explore nine homeowner questions and the Massachusetts records behind them.",
  seoTitle: "Massachusetts solar bill | Section 113 and homeowner protections",
  seoDescription:
    "Compare proposed Massachusetts solar contract rules and Senate Section 113. See what the research shows about Sunrun complaints, repairs, guarantees and refunds.",
  articleSection: "Massachusetts solar research",
  publishedAt: "December 27, 2026",
  datePublished: "2026-12-27",
  dateModified: "2026-12-30",
  stateCodes: ["MA"],
  companies: ["Sunrun"],
  topics: [
    "Section 113",
    "S.3166",
    "solar complaints",
    "production guarantees",
    "solar contracts",
    "Chapter 93A",
  ],
  section: "Research",
} satisfies ResearchStory;

function Section113() {
  return (
    <div className="ma113">
      <p className="solar-status">
        <strong>In conference · December 30, 2026</strong> The latest action we
        found on the{" "}
        <a href="https://malegislature.gov/Bills/194/H5175">
          legislative docket
        </a>{" "}
        was the appointment of six negotiators on July 16. Both versions are
        proposals.
      </p>
      <nav className="hub-nav" aria-label="Section 113">
        <a href="#questions">Nine questions</a>
        <a href="#downloads">Downloads</a>
        <a href="#status">Bill status</a>
        <a href="#submissions">Who we contacted</a>
      </nav>
      <div className="solar-paths">
        <Link href="/research/massachusetts-solar-contract-protections">
          <span>Before you sign</span>
          <strong>Compare the contract rules →</strong>Check cancellation,
          prices and design changes by agreement type.
        </Link>
        <a href="#questions">
          <span>Already have solar?</span>
          <strong>Explore the nine questions →</strong>Find the records behind
          production guarantees, outages and refunds.
        </a>
      </div>
      <section className="solar-example" id="cancellation">
        <h2>How long would I have to cancel?</h2>
        <p>
          Under the House proposal, buyers of residential solar systems and
          community solar subscribers would generally have at least{" "}
          <strong>five business days</strong> to cancel without a financial
          penalty. Two events matter. The transaction must take place and you
          must receive the signed agreement. If you sign on Monday and get the
          copy on Wednesday, both conditions are met on Wednesday. The{" "}
          <Link href="/research/massachusetts-solar-contract-protections#item-003">
            exceptions
          </Link>{" "}
          include solar systems installed as part of new construction.
        </p>
        <p>
          What if you lease the panels or buy the electricity under a power
          purchase agreement (PPA)? The bill includes both in its definition of
          an agreement, but the cancellation clause uses the word “sale.”{" "}
          <Link href="/research/massachusetts-solar-contract-protections#cancellation">
            Compare the proposals with current law
          </Link>
          .
        </p>
        <p>
          The Senate would ask for a plain-English comparison of the costs and
          legal obligations of all four arrangements.{" "}
          <a href="#area-3">
            See how a renewal deadline can affect that choice
          </a>
          .
        </p>
      </section>
      <nav className="hub-nav" aria-label="Homeowner shortcuts">
        <a href="#area-1">Sales</a>
        <a href="#area-3">Costs</a>
        <a href="#area-4">Guarantees</a>
        <a href="#area-5">Outages</a>
        <a href="#area-7">Remedies</a>
      </nav>
      <div className="hub-overview">
        <section className="hub-findings">
          <h2>What we found in Massachusetts</h2>
          <ul>
            <li>
              <a href="#area-1">The signing link for a $6,800 roof</a>
              <p>
                In Bellingham, the link went to a Gmail address that matched
                neither the homeowner’s listed email nor the Sunrun consultant’s
                work email. The log shows the consultant’s name first and the
                homeowner’s at signing. It doesn’t identify who used the
                account.
              </p>
            </li>
            <li>
              <a href="#area-2">Complaints naming Sunrun rose 157%</a>
              <p>
                From 2022 to 2025, complaints naming Sunrun rose from 63 to 162.
                All matched solar complaints fell 11.5%, from 537 to 475. See
                the{" "}
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=8">
                  complaint files
                </a>
                .
              </p>
            </li>
            <li>
              <a href="#area-3">Renewal details can arrive 30 days too late</a>
              <p>
                A Stoughton homeowner has to give Sunrun 60 days’ written notice
                to stop automatic renewal. Sunrun can wait until 30 days before
                the term ends to send the details.
              </p>
            </li>
          </ul>
        </section>
        <section
          id="downloads"
          tabIndex={-1}
          className="hub-downloads"
          aria-labelledby="downloads-title"
        >
          <h2 id="downloads-title">Download the research</h2>

          <ul>
            <li>
              <div>
                <strong>Executive summary</strong>
                <span>
                  One page covering the findings and all nine questions.
                </span>
              </div>
              <div className="file-actions">
                <a
                  href="/research-files/MA-Solar-Executive-Summary.pdf"
                  download="MA-Solar-Executive-Summary.pdf"
                  aria-label="Download executive summary (PDF)"
                >
                  Download PDF
                </a>
                <a
                  href="/research-files/MA-Solar-Executive-Summary.pdf"
                  aria-label="Read executive summary online"
                >
                  Read online
                </a>
              </div>
            </li>
            <li>
              <div>
                <strong>Full research report</strong>
                <span>
                  The 40-page public edition covers the Massachusetts permit
                  investigation on pages 27–34 and the Chapter 93A analysis on
                  pages 35–40.
                </span>
              </div>
              <div className="file-actions">
                <a
                  href="/research-files/MA-Solar-Consumer-Protection-Research.pdf"
                  download="MA-Solar-Consumer-Protection-Research.pdf"
                  aria-label="Download full research report (PDF)"
                >
                  Download PDF
                </a>
                <a
                  href="/research-files/MA-Solar-Consumer-Protection-Research.pdf"
                  aria-label="Read full research report online"
                >
                  Read online
                </a>
              </div>
            </li>
            <li>
              <div>
                <strong>Supporting data</strong>
                <span>
                  The public workbook includes 30,762 rows across 35 data
                  sheets. Use the Index tab to find the records behind each
                  finding.
                </span>
              </div>
              <div className="file-actions">
                <a
                  href="/research-files/MA-Solar-Supporting-Research-Data.xlsx"
                  download="MA-Solar-Supporting-Research-Data.xlsx"
                  aria-label="Download supporting data (Excel)"
                >
                  Download Excel
                </a>
              </div>
            </li>
          </ul>
        </section>
      </div>
      <Questions>
        <Question
          number={1}
          topic="Sales and service"
          question="Who authorized the roofing work and who agreed to pay for it?"
        >
          <p>
            Our Massachusetts permit review covered 236 index entries and 197
            distinct PDFs. Several permits can cover the same job.
          </p>
          <p>
            In Bellingham, the Sunrun form says the homeowner or their
            contractor must pay for work they arrange. Capital Roofing’s
            agreement for the same home assigns the entire $6,800 bill to a
            Sunrun representative.
          </p>
          <p>
            The signing log in application 102501 shows the Sunrun consultant’s
            name on the invitation and the homeowner’s name at signing. The link
            went to a Gmail address that matched neither the homeowner’s listed
            address nor the consultant’s work email. The printed signature line
            is blank. We’d ask the homeowner who had access to that account and
            check the original signing history against Sunrun’s contact records.
          </p>
          <p>
            In Lancaster, Giga Property Solutions listed $0 due from the
            homeowner when the roofer finished the job. A Sunrun representative
            was to pay $12,600. Section 5.2.4 of the agreement puts the full
            cost back on the homeowner if the solar project falls through
            because the homeowner cancels or doesn’t proceed. After
            cancellation, payment is due within seven calendar days.
          </p>
          <p>
            Section 113 calls for a review of sales practices, contracts and
            service throughout a project. Did the homeowner know that canceling
            the solar project could leave them with a $12,600 roofing bill?
            Sales messages could show when Sunrun and other installers explained
            that risk. The final invoice and payment records would show who
            paid.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House would require a rep to
            identify the business, explain the purpose of the visit and wear an
            identification badge.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-025">
              Check the identification rules
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="/research-files/Lancaster-26-00693-Excerpts.pdf">
                  Lancaster application 26-00693, payment and cancellation
                  clauses (PDF)
                </a>
              </li>
              <li>
                <a href="/research-files/Bellingham-Roof-Records.pdf">
                  Bellingham agreements and signing log, redacted excerpts (PDF)
                </a>
              </li>
              <li>
                <a href="https://permiteyes.us/bellingham/publicview.php">
                  Search Bellingham building applications 100915 and 102501
                </a>
              </li>
              <li>
                <Link href="/research/sunrun-solar-design-changes-change-orders">
                  SolarComplaint.com review of Massachusetts permit files
                </Link>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=6">
                  Bellingham signing records, page 6 (PDF)
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=27">
                  Massachusetts permit investigation, pages 27–34 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={2}
          topic="Consumer complaints"
          question="Did complaints grow faster than Sunrun’s Massachusetts customer base?"
        >
          <p>
            We matched Massachusetts solar complaints by ID across two files
            from the Attorney General’s Office. From 2022 through 2025, 2,029
            complaints appeared in both files. The business name included
            “Sunrun” in 486 of them.
          </p>
          <table>
            <caption>
              Massachusetts solar complaints found in both files
            </caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Sunrun</th>
                <th scope="col">All matched</th>
                <th scope="col">Share</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">2022</th>
                <td>63</td>
                <td>537</td>
                <td>11.7%</td>
              </tr>
              <tr>
                <th scope="row">2023</th>
                <td>116</td>
                <td>564</td>
                <td>20.6%</td>
              </tr>
              <tr>
                <th scope="row">2024</th>
                <td>145</td>
                <td>453</td>
                <td>32.0%</td>
              </tr>
              <tr>
                <th scope="row">2025</th>
                <td>162</td>
                <td>475</td>
                <td>34.1%</td>
              </tr>
            </tbody>
          </table>
          <p>
            Complaints naming Sunrun rose 157% from 2022 to 2025. The total fell
            11.5%. We counted complaints regardless of whether the state found a
            violation.
          </p>
          <p>
            The bill asks whether the state has enough information to identify
            problems and how it could improve reporting while protecting
            privacy. We’re missing the number of systems each company serviced
            in Massachusetts each year. With that figure, we could compare
            service complaints per 1,000 systems. An anonymous project number
            would let us count repeat complaints about the same home. Sales
            complaints from people who never signed up belong in a separate
            count.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The Senate would examine gaps in
            reporting. A list of licensed companies answers a different question
            from how many customers each serves.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-020">
              Compare the proposed public list and confidential sales data
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="https://www.mass.gov/info-details/list-of-complaints-received-by-the-attorney-generals-consumer-advocacy-and-response-division">
                  Massachusetts Attorney General’s complaint data and reporting
                  limits
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=8">
                  How we matched the two complaint files, page 8 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={3}
          topic="Costs and contracts"
          question="Can Sunrun customers see the new price before they have to decide on renewal?"
        >
          <p>
            A Sunrun customer in Stoughton has to give at least 60 days’ written
            notice to stop automatic renewal or request removal. Sunrun can
            provide renewal details as late as 30 days before the initial term
            ends. That leaves room for the price to arrive a month after the
            customer’s deadline. Sunrun’s delivery records would show when
            customers actually received those notices.
          </p>
          <p>
            Section 113 also asks how the costs and legal obligations of buying
            solar compare with a lease, a power purchase agreement (PPA) or
            community solar. Under a PPA, the customer buys electricity from the
            system owner.
          </p>
          <p>
            In the Randolph and Stoughton agreements, monthly payments increase
            3.5% a year. In Randolph, the payment rises from $224.37 to $512.31
            by year 25. In Stoughton, it rises from $256.53 to $585.74.
          </p>
          <p>
            We multiplied each year’s monthly price by 12 and added all 25
            years. That comes to $104,870.28 in Randolph and $119,901.60 in
            Stoughton, with automatic payment discounts. Those totals exclude
            taxes, utility bills, credits and early termination costs.
          </p>
          <p>
            What if the homeowner sells in year seven? A payoff quote from
            Sunrun would let the seller compare the cost of prepaying the
            contract with buying the system or transferring the agreement to the
            new owner. The state could request the same figures from other
            providers.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House would require PPA rates
            for the full term. The renewal price after that term is a separate
            question.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-059">
              Compare the rate disclosures
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="/research-files/Sunrun-MA-Payment-and-Guarantee-Excerpts.pdf#page=1">
                  Randolph and Stoughton payment schedules, page 1 (PDF)
                </a>
              </li>
              <li>
                <Link href="/research/sunrun-25-year-solar-contracts">
                  SolarComplaint.com review of 25-year solar contracts
                </Link>
              </li>
              <li>
                <a href="https://www.mass.gov/info-details/frequently-asked-questions-about-solar-products-for-customers-in-massachusetts">
                  Massachusetts guide to solar products
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=13">
                  Stoughton renewal and removal clauses, page 13 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={4}
          topic="Production guarantees"
          question="How long does a Sunrun customer have to claim a refund?"
        >
          <p>
            Under the Stoughton agreement, customers have three months to
            certify a claim or lose the refund for that period. The clock starts
            when they qualify. If Sunrun takes a month to notify them, they have
            two months left.
          </p>
          <p>
            The bill asks what a guarantee is worth, how clearly the company
            explains it and whether customers can collect. Sunrun first compares
            total production with the guaranteed minimum after two years in both
            contracts we reviewed. For an eligible shortfall of 500
            kilowatt-hours (kWh), the Randolph rate of 28.1 cents per kWh would
            pay $140.50. Stoughton’s 21.1 cents would pay $105.50.
          </p>
          <p>
            Sunrun’s meter readings, notices and payment records would show how
            many eligible households got a refund and how many missed the
            deadline. How many more customers would get paid if the credit
            appeared automatically on their bill?
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House would let a provider
            give the location of a guarantee in the agreement. The Senate would
            examine its value and whether customers can enforce it.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-047">
              Find the guarantee language
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="/research-files/Sunrun-MA-Payment-and-Guarantee-Excerpts.pdf#page=2">
                  Guarantee rates and the Stoughton certification deadline, page
                  2 (PDF)
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=15">
                  Production guarantee terms and refund calculations, page 15
                  (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={5}
          topic="System outages"
          question="Should Sunrun pay for replacement electricity if the panels still meet the guarantee?"
        >
          <p>
            Section 113 treats outages separately from production guarantees.
            The Stoughton agreement shows why. A customer could spend $300 on
            extra electricity during an outage and qualify for no production
            refund.
          </p>
          <p>
            Suppose an outage costs a homeowner 1,000 kWh. At 30 cents per kWh,
            replacing that power costs $300. If the outage cuts two years of
            production from 27,500 to 26,500 kWh, the system still beats
            Sunrun’s guarantee of 26,287 kWh. The refund is $0.
          </p>
          <p>
            At a home that would have produced 26,500 kWh, the same outage cuts
            production to 25,500 kWh. That’s 787 kWh below the guarantee. If the
            full shortfall qualifies, Sunrun would pay $166.06. The homeowner
            would still be out $133.94.
          </p>
          <p>
            We used hypothetical outages for both examples. To see what
            customers actually paid while waiting for repairs, the state could
            compare utility bills with outage dates and any refunds Sunrun or
            another provider issued.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House would require an
            explanation of repair coverage. The Senate would examine whether
            customers should get compensation for downtime.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-044">
              Compare the maintenance disclosure
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="/research-files/Sunrun-MA-Payment-and-Guarantee-Excerpts.pdf#page=3">
                  Stoughton guarantee and example calculation, page 3 (PDF)
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=16">
                  Two outage examples using the same replacement cost, page 16
                  (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={6}
          topic="Equipment and repairs"
          question="How much of a repair delay comes from waiting for parts?"
        >
          <p>
            Sunrun told investors that a shortage of the inverter specified for
            a job could force a redesign or delay a replacement. The inverter
            converts electricity from the panels into power the home can use.
          </p>
          <p>
            Of 1,706 Massachusetts systems in our sample that listed Sunrun as
            the installer, 1,441 (84.5%) used SolarEdge or Enphase inverters.
            Those two brands accounted for 22,950 of 23,993 systems (95.7%) in
            the full sample.
          </p>
          <p>
            We used Massachusetts Clean Energy Center records for systems up to
            25 kilowatts that entered service in 2020 or 2021 in buildings with
            one to three residential units. We included records that identified
            whether a third party owned the system. The installation records
            don’t say which parts later failed.
          </p>
          <p>
            The bill asks how shortages affect cost, timing and quality.
            Sunrun’s work orders could show how long a homeowner waited for the
            part and how much longer it took to get a technician out. Did other
            installers have the same delays with that model?
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House addresses substitute
            equipment in a proposed design. The Senate would also investigate
            how parts shortages affect repairs after installation.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-045">
              Check the substitution terms
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="https://www.sec.gov/Archives/edgar/data/1469367/000162828026070158/run-20260930.htm">
                  Sunrun’s quarterly filing, September 2026, inverter supply
                  risks
                </a>
              </li>
              <li>
                <a href="https://www.masscec.com/production-tracking-system-pts">
                  Massachusetts Clean Energy Center, Production Tracking System
                  and installation data
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=17">
                  Inverter counts and selection criteria, page 17 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={7}
          topic="Consumer remedies"
          question="How can the state tell whether a promised repair or refund came through?"
        >
          <p>
            In Connecticut, Sunrun agreed to investigate claims of fraud covered
            by its settlement. When it substantiates a claim, Sunrun must offer
            relief, which can include a payment, an account credit or
            cancellation. We’d look at how Sunrun handles a disputed signature
            in Massachusetts, starting with the records it reviews and the
            decision it sends the customer.
          </p>
          <p>
            The Massachusetts Attorney General described a homeowner who spent
            more than a year trying to get help after the panels stopped
            working. Following mediation, the company refunded $6,500 and agreed
            to replace broken panels and install animal guards. The report
            doesn’t name the provider or say whether the repairs were completed.
          </p>
          <p>
            Section 113 asks how well existing consumer remedies work. In this
            case, the state could check the repair date on the work order
            against the meter readings to see when the panels started producing
            electricity again.
          </p>
          <p>
            Our Chapter 93A analysis looks at whether a misleading statement or
            omission could have changed the homeowner’s decision. For roof work,
            we also looked at Chapter 142A, which requires a written contract
            for covered residential work over $1,000.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House separates civil
            penalties from restitution for customers.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-032">
              See where a refund fits into enforcement
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief">
                  Connecticut Attorney General, Sunrun settlement and consumer
                  relief
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=19">
                  Sunrun’s Connecticut settlement terms and dispute process,
                  page 19 (PDF)
                </a>
              </li>
              <li>
                <a href="https://www.mass.gov/doc/fiscal-year-2024-annual-report-2/download#page=75">
                  Massachusetts Attorney General’s annual report, page 75 (PDF)
                </a>
              </li>
              <li>
                <Link href="/guides/massachusetts-solar-complaint">
                  How to file a solar complaint in Massachusetts
                </Link>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=18">
                  How to check whether a remedy worked, pages 18–19 (PDF)
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=35">
                  Chapter 93A analysis and records to request, pages 35–40 (PDF)
                </a>
              </li>
              <li>
                <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2">
                  Massachusetts General Laws, Chapter 142A, Section 2
                </a>
              </li>
              <li>
                <a href="https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93A/Section2">
                  Massachusetts General Laws, Chapter 93A, Section 2
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={8}
          topic="Federal tax credits"
          question="How did Sunrun explain prepaid solar after the federal residential tax credit ended?"
        >
          <p>
            The federal Residential Clean Energy Credit ended for homeowner
            expenditures after December 31, 2025. On a qualifying $30,000
            purchase, a homeowner who could use the full 30% credit would
            previously have saved $9,000 in federal taxes.
          </p>
          <p>
            Sunrun’s 2025 annual report describes customers paying for 20 or 25
            years upfront. In the Stoughton agreement, Sunrun still owns the
            equipment after the customer prepays the remaining term.
          </p>
          <p>
            Section 113 asks how the tax change affected the market and what
            Massachusetts could do about it. Sunrun’s sales proposals before and
            after the cutoff could show what customers learned about ownership,
            who could claim incentives and how much it would cost to buy the
            system later. Comparing purchase, lease and PPA offers for similar
            homes would help separate the tax change from shifts in interest
            rates and equipment prices.
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>H.450 proposed specific federal
            tax language for purchases. The House version keeps a general
            warning about changes in incentives.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-054">
              Compare the tax disclosures
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-012289/run-20251231.htm">
                  Sunrun’s 2025 Form 10-K, customer agreements and prepayment
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=13">
                  Stoughton prepayment and ownership discussion, page 13 (PDF)
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/credits-deductions/residential-clean-energy-credit">
                  IRS guidance on the Residential Clean Energy Credit
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/instructions/i5695">
                  IRS instructions for Form 5695
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=20">
                  Federal credit example and comparison of customer costs, page
                  20 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
        <Question
          number={9}
          topic="Virtual power plants"
          question="Who gets the battery payment if the homeowner sells the house?"
        >
          <p>
            Under Sunrun’s standard Massachusetts ConnectedSolutions terms, the
            person who holds the account when Sunrun pays gets the claim
            instructions or bill credit. If a family sells after its battery
            supplied power to the grid, the buyer could get the credit for that
            season. Leaving the program early ends eligibility for Sunrun’s
            payment immediately.
          </p>
          <p>
            A virtual power plant lets a company coordinate many home batteries
            to supply the grid. Under Sunrun’s standard terms, the home gets
            power first during a grid event. The program reserves 20% of battery
            capacity for backup. During a power outage, the battery can’t send
            electricity to the grid.
          </p>
          <p>
            For a 13.5 kWh battery, that reserve is 2.7 kWh. A home drawing a
            steady 0.9 kilowatts could run for about three hours on that amount
            before accounting for energy losses.
          </p>
          <p>
            The bill asks what participation means for the customer’s rights,
            costs and use of the equipment. Sunrun’s records could show how much
            power each battery supplied and who got paid. Do other operators let
            the seller keep the payment for power the battery supplied before
            closing?
          </p>
          <p className="solar-note">
            <strong>In the proposals. </strong>The House proposal calls for
            disclosure of storage capacity and the equipment needed for backup
            power. The Senate would examine the consequences of letting a
            virtual power plant use a household system.{" "}
            <Link href="/research/massachusetts-solar-contract-protections#item-043">
              Check the battery disclosure
            </Link>
            .
          </p>
          <div className="references">
            <strong>Sources</strong>
            <ul>
              <li>
                <a href="https://www.sunrun.com/connected-solutions/terms-and-conditions">
                  Sunrun’s Massachusetts ConnectedSolutions terms, standard
                  program
                </a>
              </li>
              <li>
                <a href="/research-files/MA-Solar-Consumer-Protection-Research.pdf#page=21">
                  Battery reserve, customer payments and grid events, pages
                  21–22 (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Question>
      </Questions>
      <div className="hub-notes">
        <section id="status" tabIndex={-1}>
          <h2>Where the bill stands</h2>
          <p>
            <strong>February 26, 2026.</strong> The House passed a proposal
            covering solar sales, disclosures and contracts. The text appeared
            as H.5175 the next day.
          </p>
          <p>
            <strong>July 1.</strong> The Senate passed S.3166, including the
            Section 113 solar study, 32 to 8.
          </p>
          <p>
            <strong>July 16.</strong> The chambers appointed a conference
            committee to resolve their differences.{" "}
            <Link href="/research/massachusetts-solar-bill-hearing">
              Follow the hearing, votes and proposed changes to the solar
              working group
            </Link>
            .
          </p>
          <p>
            The Attorney General and the chair of the Department of Public
            Utilities, or their designees, would lead the working group. The
            bill calls for at least three public hearings.
          </p>
          <nav aria-label="Legislative records">
            <a href="https://malegislature.gov/Bills/194/H5175">Bill history</a>
            <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=165">
              Section 113, pages 165–167 (PDF)
            </a>
          </nav>
        </section>
        <section id="submissions" tabIndex={-1}>
          <h2>Who we contacted</h2>
          <p>
            On December 27, 2026, we sent the research to the six legislators
            negotiating the bill and their staff. We also sent it to the
            Massachusetts Attorney General’s Office, the Department of Public
            Utilities and the Department of Energy Resources.
          </p>
          <p>
            We recommended keeping all nine areas in the bill. Our report calls
            for comparing Sunrun projects with similar jobs by other companies,
            including homes where nobody filed a complaint.
          </p>
        </section>
      </div>
    </div>
  );
}
export const article = defineResearchArticle({
  story,
  Body: Section113,
  config: {
    breadcrumbLabel: "Massachusetts solar bill, Section 113",
    sources: [
      {
        name: "House solar contract proposal, Section 26",
        url: "https://malegislature.gov/Bills/194/H5175.pdf#page=38",
      },
      {
        name: "Section 113 of S.3166",
        url: "https://malegislature.gov/Bills/194/S3166.pdf#page=165",
      },
      {
        name: "Search Bellingham building applications 100915 and 102501",
        url: "https://permiteyes.us/bellingham/publicview.php",
      },
      {
        name: "SolarComplaint.com review of Massachusetts permit files",
        url: "https://solarcomplaint.com/research/sunrun-solar-design-changes-change-orders",
      },
      {
        name: "Massachusetts Attorney General’s complaint data and reporting limits",
        url: "https://www.mass.gov/info-details/list-of-complaints-received-by-the-attorney-generals-consumer-advocacy-and-response-division",
      },
      {
        name: "SolarComplaint.com review of 25-year solar contracts",
        url: "https://solarcomplaint.com/research/sunrun-25-year-solar-contracts",
      },
      {
        name: "Massachusetts guide to solar products",
        url: "https://www.mass.gov/info-details/frequently-asked-questions-about-solar-products-for-customers-in-massachusetts",
      },
      {
        name: "Massachusetts Clean Energy Center, Production Tracking System and installation data",
        url: "https://www.masscec.com/production-tracking-system-pts",
      },
      {
        name: "Massachusetts Attorney General’s annual report, page 75 (PDF)",
        url: "https://www.mass.gov/doc/fiscal-year-2024-annual-report-2/download#page=75",
      },
      {
        name: "How to file a solar complaint in Massachusetts",
        url: "https://solarcomplaint.com/guides/massachusetts-solar-complaint",
      },
      {
        name: "Massachusetts General Laws, Chapter 142A, Section 2",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter142A/Section2",
      },
      {
        name: "Massachusetts General Laws, Chapter 93A, Section 2",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93A/Section2",
      },
      {
        name: "IRS guidance on the Residential Clean Energy Credit",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        name: "IRS instructions for Form 5695",
        url: "https://www.irs.gov/instructions/i5695",
      },
      {
        name: "Sunrun’s Massachusetts ConnectedSolutions terms, standard program",
        url: "https://www.sunrun.com/connected-solutions/terms-and-conditions",
      },
      {
        name: "Bill history",
        url: "https://malegislature.gov/Bills/194/H5175",
      },
      {
        name: "Sunrun’s quarterly filing, September 2026, inverter supply risks",
        url: "https://www.sec.gov/Archives/edgar/data/1469367/000162828026070158/run-20260930.htm",
      },
      {
        name: "Connecticut Attorney General, Sunrun settlement and consumer relief",
        url: "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-announces-settlements-with-sunrun-solar-and-others-to-require-consumer-relief",
      },
      {
        name: "Sunrun’s 2025 Form 10-K, customer agreements and prepayment",
        url: "https://investors.sunrun.com/filings-financials/sec-filings/content/0001628280-26-012289/run-20251231.htm",
      },
    ],
  },
});
