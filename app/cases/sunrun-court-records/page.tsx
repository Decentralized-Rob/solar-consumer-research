import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../../../components/info-page";
import { courtRecords, courtRecordsDescription, courtRecordsPath, courtRecordsTitle, courtRecordsUpdated, filterCourtRecords } from "../../../lib/sunrun-court-records";
import styles from "./records.module.css";

export const metadata: Metadata = {
  title: courtRecordsTitle,
  description: courtRecordsDescription,
  alternates: { canonical: courtRecordsPath },
  openGraph: { title: courtRecordsTitle, description: courtRecordsDescription, url: courtRecordsPath, type: "website", images: [{url: "/og.png", width: 1200, height: 630}] },
  twitter: { card: "summary_large_image", title: courtRecordsTitle, description: courtRecordsDescription, images: ["/og.png"] },
};

const fields = [["state","State"],["topic","Issue"],["evidence","Evidence type"]] as const;
type Filters = { q?:string|string[]; state?:string|string[]; topic?:string|string[]; evidence?:string|string[] };
function readText(value: string|string[]|undefined) {
  return typeof value === "string" ? value.trim().slice(0,120) : "";
}
const formatDate = (date: string) => new Intl.DateTimeFormat("en-US",{dateStyle:"long", timeZone:"UTC"}).format(new Date(date));

export default async function SunrunCourtRecordsPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const params = await searchParams;
  const q = readText(params.q);
  const options = fields.map(([field,label]) => ({ field,label,choices:[...new Set(courtRecords.map(r=>r[field]))].sort() }));
  const selected = Object.fromEntries(options.map(({field,choices})=>{const v=readText(params[field]);return [field,choices.some(choice=>choice===v)?v:""];}));
  const results = filterCourtRecords({q,...selected});
  return (
    <InfoPage eyebrow="Court and enforcement records" title="Sunrun Legal Record" lede={["Search Sunrun lawsuits, court filings, and regulatory records across the United States. The index links to publicly available complaints, motions, court orders, and enforcement actions.","Look up a case by name or docket number, or filter by state, issue, or record type. Case summaries distinguish what the parties alleged or argued from what a court or regulator decided."]}>
      <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/companies/sunrun">Sunrun research</Link><span aria-current="page">Court records</span></nav>
      <p className={styles.meta}>{courtRecords.length} indexed records · {new Set(courtRecords.map(r=>r.state)).size} states · Index updated <time dateTime={courtRecordsUpdated}>{formatDate(courtRecordsUpdated)}</time></p>
      <form action={courtRecordsPath} method="get" role="search" aria-label="Search Sunrun court and complaint records" className={styles.form}>
        <label htmlFor="court-query">Case name, docket number or keyword</label>
        <p id="court-search-tip" className={styles.meta}>{"Word variations can return different results. Try “forged” and “forgery” separately."}</p>
        <div className={styles.search}><input type="search" id="court-query" name="q" defaultValue={q} maxLength={120} placeholder="Arbitration, forged signature or 1:24-cv-11462" aria-describedby="court-search-tip court-search-help" /><button type="submit">Search</button></div>
        <p id="court-search-help" className={styles.meta}>Search case entries and selected source excerpts. Open the source links to read the full documents.</p>
        <fieldset className={styles.facets}><legend>Filter records</legend>
          {options.map(({field,label,choices})=><label key={field}>{label}<select name={field} defaultValue={selected[field]}><option value="">All</option>{choices.map(option=><option key={option} value={option}>{option}</option>)}</select></label>)}
        </fieldset>
        <Link href={courtRecordsPath}>Clear search and filters</Link>
      </form>
      <section aria-labelledby="court-results">
        <h2 id="court-results">{results.length} of {courtRecords.length} records</h2>
        {results.length ? <div className={styles.list}>{results.map(r=><article className={styles.card} id={r.id} key={r.id} aria-labelledby={r.id+"-name"}>
          <p className={styles.meta}>{r.state} · {r.topic} · {r.evidence}</p>
          <h3 id={r.id+"-name"}><Link href={courtRecordsPath+"#"+r.id}>{r.name}</Link></h3>
          <p>{r.court}{r.dockets.length ? <><br/><strong>Docket {r.dockets.length===1?"number":"numbers"}:</strong> {r.dockets.join(" · ")}</> : null}
          {r.eventDate ? <><br/><strong>Record cited:</strong> <time dateTime={r.eventDate}>{formatDate(r.eventDate)}</time></> : null}</p>
          <p>{r.summary}</p>
          {r.sourceExcerpt ? <figure>
            <blockquote cite={r.sourceExcerpt.url}><p>{r.sourceExcerpt.text}</p></blockquote>
            <figcaption><a href={r.sourceExcerpt.url}>{r.sourceExcerpt.label}</a></figcaption>
          </figure> : null}
          {r.sources.length || r.related ? <ul className={styles.sources}>{r.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}
          {r.related ? <li><Link href={r.related}>Related SolarComplaint reporting</Link></li> : null}</ul> : null}
        </article>)}</div> : <p>No matching records. Try a shorter term or clear one of the filters.</p>}
      </section>
      <section id="methodology"><h2>How to read this index</h2>
        <p>This index combines reviewed decisions, public docket references, and anonymized regulatory archive topics. It is not a count of distinct lawsuits or all complaints against Sunrun. Related dockets may represent one dispute. Dates describe the cited records and do not necessarily reflect the latest events.</p>
        <p><strong>Court order</strong> cites a filed decision, order, or court-approved agreement. <strong>Court filing</strong> identifies a pleading, notice, or other filed document rather than a ruling. <strong>Tentative ruling</strong> is the court’s proposed action, not a verified final order. <strong>Official agency record</strong> cites a government announcement or record. <strong>Docket reference</strong> or <strong>Docket only</strong> identifies a source to consult, not a verified outcome. <strong>Regulatory archive summary</strong> records a topic, not an individual complaint or an adjudication. Allegations are not findings, and a settlement is not a court ruling on liability.</p>
        <p><Link href="/methodology">Editorial methodology</Link> · <Link href="/corrections">Request a correction</Link></p>
      </section>
    </InfoPage>
  );
}
