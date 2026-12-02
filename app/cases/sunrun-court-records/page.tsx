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
    <InfoPage eyebrow="Court and enforcement records" title="Sunrun Legal Record" lede="Search court cases, rulings and settlements. Find the docket and read what the source actually says.">
      <nav className="case-question-links" aria-label="Breadcrumb"><Link href="/companies/sunrun">Sunrun research</Link><span aria-current="page">Court records</span></nav>
      <p className={styles.meta}>{courtRecords.length} selected matters · {new Set(courtRecords.map(r=>r.state)).size} states · Index updated <time dateTime={courtRecordsUpdated}>{formatDate(courtRecordsUpdated)}</time></p>
      <form action={courtRecordsPath} method="get" role="search" aria-label="Search Sunrun court records" className={styles.form}>
        <label htmlFor="court-query">Case name, docket number or keyword</label>
        <div className={styles.search}><input type="search" id="court-query" name="q" defaultValue={q} maxLength={120} placeholder="Diaz or 1:24-cv-11462" /><button type="submit">Search</button></div>
        <fieldset className={styles.facets}><legend>Filter records</legend>
          {options.map(({field,label,choices})=><label key={field}>{label}<select name={field} defaultValue={selected[field]}><option value="">All</option>{choices.map(option=><option key={option} value={option}>{option}</option>)}</select></label>)}
        </fieldset>
        <Link href={courtRecordsPath}>Clear search and filters</Link>
      </form>
      <section aria-labelledby="court-results">
        <h2 id="court-results">{results.length} of {courtRecords.length} matters</h2>
        {results.length ? <div className={styles.list}>{results.map(r=><article className={styles.card} id={r.id} key={r.id} aria-labelledby={r.id+"-name"}>
          <p className={styles.meta}>{r.state} · {r.topic} · {r.evidence}</p>
          <h3 id={r.id+"-name"}><Link href={courtRecordsPath+"#"+r.id}>{r.name}</Link></h3>
          <p>{r.court}<br/><strong>Docket {r.dockets.length===1?"number":"numbers"}:</strong> {r.dockets.join(" · ")}
          {r.eventDate ? <><br/><strong>Record cited:</strong> <time dateTime={r.eventDate}>{formatDate(r.eventDate)}</time></> : null}</p>
          <p>{r.summary}</p>
          <ul className={styles.sources}>{r.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}
          {r.related ? <li><Link href={r.related}>Related SolarComplaint reporting</Link></li> : null}</ul>
        </article>)}</div> : <p>No matching cases. Try a shorter term or clear one of the filters.</p>}
      </section>
      <section id="methodology"><h2>How to read this index</h2>
        <p>This is a selection of reviewed public records, not a complete count of Sunrun lawsuits. Related state and federal dockets can share one entry. Dates describe the cited records and do not necessarily reflect the latest events.</p>
        <p><strong>Court order</strong> cites a filed decision, order, or court-approved agreement. <strong>Official agency record</strong> cites a government announcement or record. <strong>Docket only</strong> relies on a listing or status, not the underlying ruling. Allegations are not findings, and a settlement is not a court ruling on liability.</p>
        <p><Link href="/methodology">Editorial methodology</Link> · <Link href="/corrections">Request a correction</Link></p>
      </section>
    </InfoPage>
  );
}
