import type { courtRecords } from "../../../lib/sunrun-court-records";
import styles from "./records.module.css";

type RecordEntry = (typeof courtRecords)[number];

export function FilingDetails({ record, expanded = false }: { record: RecordEntry; expanded?: boolean }) {
  const { evidenceNotes, filings, listedFilings } = record;
  if (!evidenceNotes?.length && !filings?.length && !listedFilings?.length) return null;
  return (
    <details className={styles.recordGuide} open={expanded}>
      <summary>{filings?.length ? "Filings and exhibits" : evidenceNotes?.length ? "Evidence notes" : "Docket references"}</summary>
      {evidenceNotes?.map(note => <p key={note}>{note}</p>)}
      {filings?.length ? <ul>
        {filings.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
      </ul> : null}
      {listedFilings?.length ? <>
        <p><strong>Listed on the docket or cited in a filing.</strong> Separate copies were unavailable for this review.</p>
        <ul>{listedFilings.map(item => <li key={item}>{item}</li>)}</ul>
      </> : null}
    </details>
  );
}
