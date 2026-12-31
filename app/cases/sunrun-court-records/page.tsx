import { courtTopics, directoryGroups, recordReference, topicPath } from "../../../lib/court-topics";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../../../components/info-page";
import { courtRecords, courtRecordStats, courtRecordsDescription, courtRecordsPath, courtRecordsTitle, courtRecordsUpdated, courtSortOptions, filterCourtRecords, firstPageCount, recordHref, reviewPagePath } from "../../../lib/sunrun-court-records";
import { caseGuides, guidePath } from "../../../lib/sunrun-case-guides";
import styles from "./records.module.css";
import { ConnecticutCollections, PairedRecord } from "./collection-review";
import { FilingDetails } from "./filing-details";
import { LegacyRecordAnchor } from "./legacy-record-anchor";

const metadata: Metadata = {
  title: courtRecordsTitle,
  description: courtRecordsDescription,
  alternates: { canonical: courtRecordsPath },
  openGraph: { title: courtRecordsTitle, description: courtRecordsDescription, url: courtRecordsPath, type: "website", images: [{url: "/og.png", width: 1200, height: 630}] },
  twitter: { card: "summary_large_image", title: courtRecordsTitle, description: courtRecordsDescription, images: ["/og.png"] },
};

const directory = directoryGroups.map(group => ({
  group, records: courtRecords.filter(r => r.group === group),
}));

const fields = [["state","State, territory or nationwide"],["topic","Issue"],["evidence","Evidence type"],["group","Record group"]] as const;
type Filters = { group?:string|string[]; finding?:string|string[]; sort?:string|string[]; q?:string|string[]; state?:string|string[]; topic?:string|string[]; evidence?:string|string[]; page?:string|string[] };

export async function generateMetadata({ searchParams }: { searchParams: Promise<Filters> }): Promise<Metadata> {
  const params = await searchParams;
  if (params.page !== "2" || [params.q, params.state, params.topic, params.evidence, params.group, params.finding].some(readText)) return metadata;
  const title = "Sunrun Court Records Archive | Lawsuits and Agency Actions";
  const description = "Browse the remaining Sunrun court filings, rulings and regulatory records. Find docket numbers and source documents across states and territories.";
  return {
    ...metadata, title, description,
    alternates: { canonical: reviewPagePath },
    openGraph: { ...metadata.openGraph, title, description, url: reviewPagePath },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
function readText(value: string|string[]|undefined) {
  return typeof value === "string" ? value.trim().slice(0,120) : "";
}
const money = new Intl.NumberFormat("en-US", {style:"currency", currency:"USD"});
const noticeRows = courtRecords.flatMap(r => r.notice ? [r.notice] : []);
const electricity = noticeRows.reduce((sum,n) => sum+n.electricityCents,0);
const makeWhole = noticeRows.reduce((sum,n) => sum+n.makeWholeCents,0);
const exhibitUrl = ({document, page}: {document:number;page:number}) =>
  "https://civilinquiry.jud.ct.gov/DocumentInquiry/DocumentInquiry.aspx?DocumentNo=" + document + "#page=" + page;
const formatDate = (date: string, timeZone = "UTC") => new Intl.DateTimeFormat("en-US",{dateStyle:"long", timeZone}).format(new Date(date));

export default async function SunrunCourtRecordsPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const params = await searchParams;
  const q = readText(params.q);
  const options: {field: keyof Filters; label: string; choices: string[]}[] = fields.map(([field,label]) => ({ field,label,choices:[...new Set(courtRecords.map(r=>r[field]))].sort() }));
  options.push({field:"finding", label:"Evidence or issue", choices:[...new Set(courtRecords.flatMap(r => r.findings))].sort()});
  const selected = Object.fromEntries(options.map(({field,choices})=>{const v=readText(params[field]);return [field,choices.some(choice=>choice===v)?v:""];}));
  const sort = courtSortOptions.find(option => option.value === readText(params.sort))?.value ?? "newest";
  const firstPage = sort === "newest" ? courtRecordsPath : courtRecordsPath + "?sort=" + sort;
  const secondPage = sort === "newest" ? reviewPagePath : reviewPagePath + "&sort=" + sort;
  const results = filterCourtRecords({q,...selected,sort});
  const searching = Boolean(q || Object.values(selected).some(Boolean));
  const more = !searching && params.page === "2" && results.length > firstPageCount;
  const showMore = !searching && !more && results.length > firstPageCount;
  const visible = searching ? results : more ? results.slice(firstPageCount) : results.slice(0, firstPageCount);
  const filtersActive = Object.values(selected).some(Boolean);
  return (
    <InfoPage eyebrow="Court and enforcement records" title="Sunrun Legal Record" showLegalNotice={false} className={styles.page} lede={["Search Sunrun lawsuits, court filings, and regulatory records across the United States. Find source links to complaints, motions, rulings, and enforcement actions.","Read what the parties alleged, what they argued, and what a court or regulator decided."]}>
      {(showMore || more) && <LegacyRecordAnchor
        ids={(more ? results.slice(0, firstPageCount) : results.slice(firstPageCount)).flatMap(r => r.legacyId ? [r.id, r.legacyId] : [r.id])}
        nextPage={more ? firstPage : secondPage}
      />}
      <p className={styles.meta}>{courtRecordStats.indexedRecords} indexed records · {courtRecordStats.jurisdictions} states and territories · Updated <time dateTime={courtRecordsUpdated}>{formatDate(courtRecordsUpdated)}</time></p>
      <p className={styles.meta}>{courtRecordStats.courtCaseEntries} court case entries (including {courtRecordStats.historicalVivint} historical Vivint Solar cases) · {courtRecordStats.regulatoryTopics} regulatory and investigative topics · {courtRecordStats.advertisingReviews} advertising self-regulation {courtRecordStats.advertisingReviews === 1 ? "review" : "reviews"}</p>
      <form action={courtRecordsPath} method="get" role="search" aria-label="Search Sunrun court and complaint records" className={styles.form}>
        <label htmlFor="court-query">Search court records</label>
        <p id="court-search-tip" className={styles.tip}>SCR omits customer names from these listings. Source links and original documents may identify the parties. Try similar words separately. “Forged” and “forgery” can return different results.</p>
        <div className={styles.search}><input type="search" id="court-query" name="q" defaultValue={q} maxLength={120} placeholder="Company, docket number, or keyword" aria-describedby="court-search-tip" /><button type="submit">Search</button></div>
        <div className={styles.sort}>
          <label htmlFor="court-sort">Sort by</label>
          <select id="court-sort" name="sort" defaultValue={sort} aria-describedby="court-sort-tip">
            {courtSortOptions.map(({value,label}) => <option key={value} value={value}>{label}</option>)}
          </select>
          <button type="submit">Apply sort</button>
        </div>
        <p id="court-sort-tip" className={styles.tip}>Date order uses the cited docket entry, document or announcement. The filing date shows when the federal case began.</p>
        <details className={styles.filterDetails} open={filtersActive || undefined}>
          <summary>Filters</summary>
          <fieldset className={styles.facets} aria-label="Filter court records">
            {options.map(({field,label,choices})=><label key={field}>{label}<select name={field} defaultValue={selected[field]}><option value="">All</option>{choices.map(option=><option key={option} value={option}>{option}</option>)}</select></label>)}
          </fieldset>
          <p className={styles.tip}>Each record belongs to one group. Evidence and issue labels can overlap. They describe the reviewed documents, including allegations. A missing label does not rule out other filings.</p>
          <button type="submit">Apply filters</button>
        </details>
        {searching && <Link className={styles.clear} href={firstPage}>Clear search and filters</Link>}
      </form>
      {!searching && (
        <nav className={styles.indexLinks} aria-label="Browse Sunrun lawsuits">
          {courtTopics.map(t => <Link key={t.slug} href={topicPath(t.slug)}>{t.label}</Link>)}
          {caseGuides.map(guide => <Link key={guide.slug} href={guidePath(guide.slug)}>{guide.label}</Link>)}
        </nav>
      )}
      {showMore && <details className={styles.review} id="docket-directory">
        <summary>Browse individual and contract cases by docket</summary>
        <div className={styles.reviewBody}>
          <p>Choose a state and reference to jump to the filing. Search above for companion dockets and other case types.</p>
          {directory.map(({ group, records }) => (
            <section key={group}>
              <h3>{group} ({records.length})</h3>
              <ul className={styles.directory}>
                {records.map(r => <li key={r.id}><Link prefetch={false} href={recordHref(r)}>{r.state} · {recordReference(r)}</Link></li>)}
              </ul>
            </section>
          ))}
        </div>
      </details>}
      {!searching && <details className={styles.review}>
        <summary>Compare the records by issue and filing party</summary>
        <div className={styles.reviewBody}>
          <p>Use the record group filter to separate individual claims from contract suits filed by Sunrun, foreclosures filed by other lenders, employment disputes and agency records. Each case counts once even when it has several docket numbers.</p>
          <p>Residential suits cover solar customers, people disputing consent and later owners. SCR did not verify title in every case. The separate group of individual suits with an uncertain residential link has less detail about the underlying transaction.</p>
          <p>For individual suits, SCR counts an explicit arbitration demand in an answer or a motion involving Sunrun, including agreed motions. Discussions, a contract clause alone and requests by other parties do not count. Court files cannot show how often disputes go directly to private arbitration.</p>
          <h3>What did Sunrun bill for?</h3>
          <p>In <Link href={courtRecordsPath+"?finding=Itemized+deactivation+notice"}>{noticeRows.length} itemized Connecticut deactivation notices</Link>, Sunrun listed {money.format(electricity/100)} for electricity and {money.format(makeWhole/100)} in contractual charges it called “make-whole.” Compare each notice with the amount sought in court. The total on a notice does not establish what a judge awarded or a customer paid.</p>
        </div>
      </details>}
      {(!searching || (!q && !selected.group && !selected.finding && !selected.evidence && (!selected.state || selected.state === "Connecticut") &&
        (selected.topic === "Collections by Sunrun" || selected.state === "Connecticut" && !selected.topic))) &&
        <ConnecticutCollections expanded={selected.topic === "Collections by Sunrun"} />}
      <section aria-labelledby="court-results">
        <h2 id="court-results">{searching ? `${results.length} ${results.length === 1 ? "result" : "results"}` : more ? `Records ${firstPageCount + 1}–${results.length} of ${results.length}` : `First ${visible.length} of ${results.length} records`}</h2>
        {visible.length ? <div className={styles.list}>{visible.map(r=><article className={styles.card} id={r.id} key={r.id} aria-labelledby={r.id+"-name"}>
          <p id={r.legacyId} className={styles.meta}>{r.historicalVivint && (r.dockets.length ? "Historical Vivint Solar case · " : "Historical Vivint Solar agency record · ")}{r.state} · {r.topic} · {r.evidence}</p>
          <h3 id={r.id+"-name"}><Link href={recordHref(r)}>{r.name}</Link></h3>
          <p>{r.court}{r.dockets.length ? <><br/><strong>Docket {r.dockets.length===1?"number":"numbers"}:</strong> {r.dockets.join(" · ")}</> : null}
          {r.caseReference ? <><br/><strong>Provider case reference:</strong> {r.caseReference}</> : null}
          {r.filedDate && <><br/><strong>{r.filingLabel ?? "Federal case filed"}:</strong> <time dateTime={r.filedDate}>{formatDate(r.filedDate)}</time></>}
          {r.priorNoticeDates && <><br/><strong>Earlier notices:</strong> {r.priorNoticeDates.map((date, index) =>
            <span key={date}>{index > 0 && " · "}<time dateTime={date}>{formatDate(date)}</time></span>)}</>}
          <br/><strong>{r.eventLabel ?? "Record cited"}:</strong> {r.eventDate ? <time dateTime={r.eventDate}>{formatDate(r.eventDate)}</time> : "Undated"}
          {sort === "added" && <><br/><strong>Added to index:</strong> <time dateTime={r.addedAt}>{formatDate(r.addedAt, "America/New_York")}</time></>}</p>
          <p className={styles.tip}>{r.group}{r.findings.length > 0 && " · " + r.findings.join(" · ")}</p>
          <p>{r.summary}{r.partyNote && " " + r.partyNote}</p>
          {r.reviewDetail && <p>{r.reviewDetail}{r.contract && <> <a href={exhibitUrl(r.contract)}>Agreement, PDF p. {r.contract.page}</a></>}</p>}
          {r.notice && <p><a href={exhibitUrl(r.notice)}>Deactivation notice, PDF p. {r.notice.page}</a> · Electricity {money.format(r.notice.electricityCents / 100)} · Make-whole {money.format(r.notice.makeWholeCents / 100)} · Total listed {money.format((r.notice.electricityCents + r.notice.makeWholeCents) / 100)}</p>}
          {r.evidence === "Regulatory archive summary" && <p className={styles.tip}>Source: Illinois Shines records obtained through a public records request. The underlying correspondence is unpublished.</p>}
          {r.sourceExcerpt ? <figure>
            <blockquote cite={r.sourceExcerpt.url}><p>{r.sourceExcerpt.text}</p></blockquote>
            <figcaption><a href={r.sourceExcerpt.url}>{r.sourceExcerpt.label}</a></figcaption>
          </figure> : null}
          {r.sources.length || r.related ? <ul className={styles.sources}>{r.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}
          {r.id === "case-massachusetts-2673cv00415" && <li><a href="https://www.mass.gov/info-details/how-to-search-court-dockets">Massachusetts court search instructions</a></li>}
          {(r.id === "case-new-jersey-bur-l-002649-26" || r.id === "case-new-jersey-bur-l-000722-23") && <li><a href="https://www.njcourts.gov/public/find-a-case/civil-and-foreclosure-public-access">New Jersey civil case search (account required)</a></li>}
          {r.related ? <li><Link href={r.related}>Related SolarComplaint reporting</Link></li> : null}</ul> : null}
          {r.id.startsWith("ca-cslb-") && <p className={styles.tip}>If a disclosure opens the <a href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx">California license search</a>, enter {r.id === "ca-cslb-n2026-142" ? "750184" : "750184 or 969975"} and open the complaint disclosure for that license.</p>}
          {r.collection && <p className={styles.tip}>Defendant on the {formatDate(r.collection.reviewedOn)} docket · {r.collection.appearance}</p>}
          <PairedRecord id={r.id} />
          <FilingDetails record={r} expanded={Boolean(q)} />
          {r.attachments?.length ? <details open={searching}>
            <summary>{r.evidence === "Official agency record" ? "Additional records" : "Additional exhibits"} ({r.attachments.length})</summary>
            <ul>{r.attachments.map(item => <li key={item}>{item}</li>)}</ul>
          </details> : null}
        </article>)}</div> : <p>No matching records. Try a shorter term or clear one of the filters.</p>}
        {(showMore || more) && <nav className={styles.pageBreak} aria-label="Court record pages">
          {showMore ? <Link className={styles.continue} href={secondPage}>See all {results.length - firstPageCount} remaining records</Link> : <Link className={styles.continue} href={firstPage}>Back to the first {firstPageCount} records</Link>}
          <Link href="/companies/sunrun">Sunrun Research</Link>
        </nav>}
      </section>
      <section id="methodology" className={styles.indexNotes} aria-label="About the court index">
        <p>These are selected records, not a complete list. Allegations are not court findings.</p>
        <details className={styles.recordGuide}>
          <summary>How to read this index</summary>
          <p>One dispute can have several docket numbers. Some cases name Sunrun as plaintiff. A docket may have newer activity than the record cited here. “Recently added” uses the date each entry first appeared in this index. Later edits keep the original date. A provider case reference is not an official court docket number.</p>
          <dl>
            <dt>Court order</dt><dd>A filed decision, order, or court-approved agreement.</dd>
            <dt>Court filing</dt><dd>A document filed in the case, not a ruling.</dd>
            <dt>Collections by Sunrun</dt><dd>Sunrun filed these suits. A default can precede a dismissal or withdrawal. A judgment records the amount awarded. The index does not track actual payments.</dd>
            <dt>Foreclosures naming Sunrun</dt><dd>Other parties filed these cases. Sunrun appears as a defendant. A reported judgment lien may overlap a collection judgment.</dd>
            <dt>Historical Vivint Solar case</dt><dd>These records concern Vivint Solar transactions before the acquisition. The original proceedings did not name Sunrun. Only entries with a court docket count toward the historical case total.</dd>
            <dt>Tentative ruling</dt><dd>A proposed decision, not a verified final order.</dd>
            <dt>Docket only or docket reference</dt><dd>A docket can list a filing date or a court action even when the full document is unavailable. A closure date alone does not explain how a dispute ended.</dd>
            <dt>Official agency record</dt><dd>A government record or announcement.</dd>
            <dt>Advertising self-regulation</dt><dd>The National Advertising Division of BBB National Programs reviews advertising claims. Its recommendations are separate from court decisions and government enforcement.</dd>
            <dt>Regulatory archive summary</dt><dd>An Illinois Shines topic may cover several notices. A notice raises a potential violation. A formal warning records a separate agency action.</dd>
          </dl>
          <p>A settlement is not a court ruling on liability.</p>
        </details>
        <nav className={styles.indexLinks} aria-label="Editorial information">
          <Link href="/methodology">Editorial methodology</Link>
          <Link href="/corrections">Request a correction</Link>
          <Link href="/disclaimer">Legal disclaimer</Link>
        </nav>
      </section>
    </InfoPage>
  );
}
