import { UtilityHelp } from "./utility-help";
import { stateUtility } from "../lib/state-utility";
import { statePageDate } from "../lib/state-page-date";
import { courtRecords, courtRecordsPath, courtRecordsUpdated } from "../lib/sunrun-court-records";
import Link from "next/link";
import { InfoPage } from "./info-page";
import { resources, stateSlug } from "../lib/content";
import { featuredStateSources } from "../lib/featured-state-sources";
import { getResearchStoriesForState } from "../lib/research-stories";
import { consumerProtectionByState, getStateSolarCase } from "../lib/state-research";
import { getTitanStateBankruptcy, titanBankruptcyCourtUrl } from "../lib/titan-state-research";

const featuredConsumerRecord: Partial<Record<string, string>> = {
  MA: "case-massachusetts-2681cv02690",
  CT: "case-connecticut-hhb-cv25-6096501-s",
  TX: "case-texas-26-dcv-340616",
  NM: "case-new-mexico-1-21-cv-00138",
  CA: "ca-cslb-n2026-142",
  IL: "il-warning",
  MD: "case-maryland-1-25-cv-01381-jkb",
  NJ: "case-new-jersey-1-24-cv-11462",
  PA: "sf-c31",
};

export function StateResourcePage({ state }: { state: { code: string; name: string; available: boolean } }) {
  const utility = stateUtility[state.code];
  const consumerProtection = consumerProtectionByState[state.code];
  const solarCase = getStateSolarCase(state.code);
  const relatedResearch = getResearchStoriesForState(state.code);
  const titanBankruptcy = getTitanStateBankruptcy(state.code);
  const stateResources = resources.filter(
    (item) => item.stateCode === state.code
      && item.id !== "ma-electric-company"
      && item.url !== consumerProtection?.url,
  );
  const currentEnforcementSources = (featuredStateSources[state.code] ?? []).filter(
    (item) => item.url !== solarCase?.url && !stateResources.some((resource) => resource.url === item.url),
  );
  const displayedSolarCase = solarCase?.location === state.name ? solarCase : undefined;
  const localRecords = courtRecords.filter(record => record.state === state.name);
  const recordsUrl = `${courtRecordsPath}?state=${encodeURIComponent(state.name)}`;
  // Use reviewed consumer records only. Other local records (including employment
  // cases) remain available through the full database filter.
  const localExample = localRecords.find(record =>
    record.id === featuredConsumerRecord[state.code] && record.sources.length > 0
  );
  const sunrunHubState = ["CT", "MA", "TX"].includes(state.code);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `How to file a solar complaint in ${state.name}`,
    description: consumerProtection.summary,
    url: `https://solarcomplaint.com/states/${stateSlug(state.name)}`,
    dateModified: statePageDate(state),
    publisher: { "@id": "https://solarcomplaint.com/#publisher" },
    isPartOf: { "@id": "https://solarcomplaint.com/#website" },
    spatialCoverage: { "@type": "AdministrativeArea", name: state.name },
    about: [
      { "@type": "Thing", name: `${state.name} consumer complaint route` },
      { "@type": "Thing", name: "Residential solar consumer protection" },
      titanBankruptcy && { "@type": "Thing", name: `Titan Solar Power ${state.name}` },
    ].filter(Boolean),
    relatedLink: [
      utility.url,
      ...(utility.resource ? [utility.resource.url] : []),
      ...(localRecords.length ? [`https://solarcomplaint.com${recordsUrl}`] : []),
      ...(state.code === "CT" ? [
        "https://solarcomplaint.com/cases/connecticut-attorney-general-sunrun-lawsuit",
      ] : []),
      ...(sunrunHubState ? ["https://solarcomplaint.com/companies/sunrun"] : []),
      ...relatedResearch.map((story) => `https://solarcomplaint.com${story.href}`),
      ...(titanBankruptcy ? [
        "https://solarcomplaint.com/cases/titan-solar-power",
        "https://solarcomplaint.com/cases/titan-solar-power/warranty-after-bankruptcy",
      ] : []),
    ],
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        consumerProtection && {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "GovernmentService",
            name: consumerProtection.title,
            description: consumerProtection.summary,
            provider: { "@type": "GovernmentOrganization", name: consumerProtection.publisher },
            url: consumerProtection.url,
          },
        },
        ...currentEnforcementSources.map((source, index) => ({
          "@type": "ListItem",
          position: index + 2,
          item: {
            "@type": "WebPage",
            name: source.title,
            description: source.summary,
            datePublished: source.datePublished,
            url: source.url,
          },
        })),
        displayedSolarCase && {
          "@type": "ListItem",
          position: currentEnforcementSources.length + 2,
          item: {
            "@type": "WebPage",
            name: displayedSolarCase.title,
            description: displayedSolarCase.summary,
            datePublished: displayedSolarCase.datePublished,
            url: displayedSolarCase.url,
          },
        },
        titanBankruptcy && {
          "@type": "ListItem",
          position: currentEnforcementSources.length + (displayedSolarCase ? 3 : 2),
          item: {
            "@type": "WebPage",
            name: `${titanBankruptcy.debtorName} bankruptcy case reference`,
            description: `The bankruptcy court lists ${titanBankruptcy.debtorName} as an associated Chapter 7 debtor under case ${titanBankruptcy.caseNumber}.`,
            provider: { "@type": "GovernmentOrganization", name: "U.S. Bankruptcy Court for the District of Arizona" },
            url: titanBankruptcyCourtUrl,
          },
        },
      ].filter(Boolean),
    },
  };

  return (
    <InfoPage
      className="state-resource-page"
      eyebrow={consumerProtection.publisher}
      title={`How to file a solar complaint in ${state.name}`}
      lede={consumerProtection.summary}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [pageSchema, { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://solarcomplaint.com/" },
        { "@type": "ListItem", position: 2, name: "States", item: "https://solarcomplaint.com/resources" },
        { "@type": "ListItem", position: 3, name: state.name, item: pageSchema.url },
      ] }] }).replace(/</g, "\\u003c") }} />
      <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/resources">States</Link><span aria-current="page">{state.name}</span></nav>

      <section id="consumer-protection" className="state-source-lead" aria-labelledby="consumer-protection-title">
        <h2 id="consumer-protection-title">Where to file</h2>
        <a className="state-filing-link" href={consumerProtection.url} target="_blank" rel="noreferrer">{consumerProtection.title}</a>
        {state.code === "CA" && <p>For installation or contractor disputes, check the <a href="https://www.cslb.ca.gov/Consumers/Filing_A_Complaint/" target="_blank" rel="noreferrer">Contractors State License Board’s complaint instructions</a>.</p>}
        {state.code === "MN" && <>
          <h3>Why is the loan larger than the cash quote?</h3>
          <p>Compare the cash price and the amount financed for the same equipment. List any down payment, extra work and fees separately. If a gap remains, ask the lender for a written breakdown. Include both versions of the price with your Minnesota complaint.</p>
          <p>See <a href="#solar-case-title">what Minnesota alleged about dealer fees</a> and review <Link href="/goodleap/states/minnesota">Minnesota’s solar financing lawsuit and lender records</Link>.</p>
        </>}
        {state.code === "NY" && <>
          <h3>What did you agree to sign?</h3>
          <p>If you expected a quote and received a loan agreement, save the original invitation, the completed contract and the electronic signing history. Compare the dates and delivery addresses. In your New York complaint, identify the document you dispute and describe what the salesperson said it was.</p>
          <p>Read <a href="#solar-case-title">New York’s allegations in the Attyx lawsuit</a> and see <Link href="/research/solar-sales-financing-after-complaint">how to separate a sales issue from a financing dispute</Link>.</p>
        </>}
        {state.code === "VA" && <p><Link href="/goodleap/states/virginia">Virginia’s solar financing lawsuit and court records</Link></p>}
        {state.code === "IL" && <p>For a project in Illinois Shines, you can also <a href="https://illinoisshines.com/consumer-complaint-center/" target="_blank" rel="noreferrer">report a problem to the program</a> or review its complaint reports.</p>}
        {state.code === "MT" && <p><a href="https://dojmt.gov/wp-content/uploads/100-Consumer-Complaint-Form-1.pdf" target="_blank" rel="noreferrer">Download Montana’s consumer complaint form (PDF)</a> for mail or fax.</p>}
        <p className="state-source-note">Name the seller, installer and finance company. Give the date of each disputed charge or missed appointment and say what would resolve the problem. Attach the relevant contract pages, bills or messages. Keep a copy of your submission and its confirmation number.</p>
        <p><a href="#utility-bill">Problem with the electric bill or a missing credit?</a></p>
        <p><Link href="/guides/solar-complaint-record-checklist">Which records should I include?</Link></p>
        {sunrunHubState && <p><Link href="/research/sunrun-complaints-what-to-check">Sunrun complaints: common problems and how to file</Link></p>}
        {state.code === "MA" && <p><Link href="/guides/massachusetts-sunrun-complaint">Massachusetts Sunrun complaint center: filing routes and records to gather →</Link></p>}
      </section>

      <UtilityHelp code={state.code} />

      {currentEnforcementSources.length > 0 && (
        <section id="current-enforcement-sources" className="state-source-section" aria-labelledby="current-enforcement-sources-title">
          <div className="state-source-section-heading">
            <span>{String(currentEnforcementSources.length).padStart(2, "0")} source{currentEnforcementSources.length === 1 ? "" : "s"}</span>
            <h2 id="current-enforcement-sources-title">Enforcement records</h2>
          </div>
          <div className="state-source-grid">
            {currentEnforcementSources.map((item) => (
              <article key={item.id}>
                <span>Official {item.sourceType}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <small>{item.publisher} · Source dated {item.publishedAt}</small>
                <a href={item.url} target="_blank" rel="noreferrer">Read {item.title}</a>
                {state.code === "TX" && item.id === "tx-sunrun-solar-investigation-2026" && (
                  <Link href="/companies/sunrun">Browse related Sunrun investigations, lawsuits and settlements →</Link>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {displayedSolarCase && (
        <section id="solar-case" className="state-case-feature" aria-labelledby="solar-case-title">
          <div className="state-source-meta"><span>{displayedSolarCase.relevance}</span><span>{displayedSolarCase.caseType} · {displayedSolarCase.publishedAt}</span></div>
          <h2 id="solar-case-title">{displayedSolarCase.title}</h2>
          <p>{displayedSolarCase.summary}</p>
          <small>{displayedSolarCase.publisher} · Source dated {displayedSolarCase.publishedAt}</small>
          <a href={displayedSolarCase.url} target="_blank" rel="noreferrer">Read the source and case details</a>
          {state.code === "CT" && (
            <Link href="/cases/connecticut-attorney-general-sunrun-lawsuit">Read the SolarComplaint.com Connecticut Attorney General v. Sunrun case summary →</Link>
          )}
          {(state.code === "CT" || state.code === "MA") && (
            <Link href="/companies/sunrun">Browse Sunrun lawsuits, investigations and consumer resources →</Link>
          )}
        </section>
      )}

      {stateResources.length > 0 ? (
        <section id="state-sources" className="state-source-section" aria-labelledby="state-sources-title">
          <div className="state-source-section-heading">
            <span>{String(stateResources.length).padStart(2, "0")} additional sources</span>
            <h2 id="state-sources-title">Additional {state.name} sources</h2>
          </div>
          <div className="state-source-grid">
            {stateResources.map((item) => (
              <article key={item.id}>
                <span>{item.publisherType === "regulator" ? "State regulator" : "State government"}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <small>{item.publisher} · Verified {item.lastVerified}</small>
                <a href={item.url} target="_blank" rel="noreferrer">Read {item.title}</a>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {localRecords.length > 0 && (
        <section className="state-case-feature" aria-labelledby="local-records">
          <div className="state-source-meta"><span>Sunrun court and agency database</span><span>Updated {courtRecordsUpdated}</span></div>
          <h2 id="local-records">{state.name} court and agency records</h2>
          {localExample && <>
            <h3>{localExample.name}</h3>
            <p>{localExample.summary}</p>
            <small>{localExample.court} · {localExample.evidence}</small>
            <a href={localExample.sources[0][1]} target="_blank" rel="noreferrer">{localExample.sources[0][0]}</a>
          </>}
          {state.code === "MA" && <p><Link href="/research/massachusetts-solar-bill-section-113">Massachusetts solar bill and Section 113 | Compare proposed contract rules and homeowner complaints</Link></p>}
          <p>{localExample ? "The index also includes other types of disputes." : "The state filter includes all indexed matters, even those unrelated to residential solar sales."} A case can have several filings.</p>
          <Link href={recordsUrl}>View {localRecords.length} {state.name} {localRecords.length === 1 ? "record" : "records"} and available sources →</Link>
        </section>
      )}

      {relatedResearch.length > 0 && (
        <section id="related-research" className="state-source-section" aria-labelledby="related-research-title">
          <div className="state-source-section-heading">
            <span>{String(relatedResearch.length).padStart(2, "0")} related stor{relatedResearch.length === 1 ? "y" : "ies"}</span>
            <h2 id="related-research-title">Related research</h2>
          </div>
          <div className="state-source-grid">
            {relatedResearch.map((story) => (
              <article key={story.id}>
                <span>Solar Consumer Research</span>
                <h3><Link href={story.href}>{story.title}</Link></h3>
                <p>{story.deck}</p>
                <small>Published {story.publishedAt}</small>
                <Link href={story.href}>Read the story →</Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {titanBankruptcy && (
        <section id="titan-solar-power" className="state-case-feature" aria-labelledby="titan-solar-power-title">
          <div className="state-source-meta"><span>Official bankruptcy source</span><span>Chapter 7 · June 2024</span></div>
          <h2 id="titan-solar-power-title">Titan Solar Power resources for {state.name}</h2>
          <p>The U.S. Bankruptcy Court for the District of Arizona lists <strong>{titanBankruptcy.debtorName}</strong> as an associated Titan debtor under case <strong>{titanBankruptcy.caseNumber}</strong>. The listing identifies the state-named debtor; it does not determine the status of any individual customer&apos;s contract, loan, warranty, or bankruptcy claim.</p>
          <small>U.S. Bankruptcy Court for the District of Arizona</small>
          <a href={titanBankruptcyCourtUrl} target="_blank" rel="noreferrer">View the official Titan bankruptcy case hub</a>
          <Link href="/cases/titan-solar-power/warranty-after-bankruptcy">Titan Solar Power warranty after bankruptcy →</Link>
          <Link href="/cases/titan-solar-power">Titan Solar Power closure and bankruptcy tracker →</Link>
        </section>
      )}

      <div className="state-page-links">
        <Link href="/research">Browse featured research →</Link>
        <Link href="/resources">Choose another state →</Link>
        <Link href="/federal-resources">Browse federal resources →</Link>
        <Link href="/guides">Browse consumer guides →</Link>
      </div>
    </InfoPage>
  );
}
