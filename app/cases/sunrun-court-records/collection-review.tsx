import Link from "next/link";
import { ctCollectionReview as review, courtRecordsPath } from "../../../lib/sunrun-court-records";
import styles from "./records.module.css";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const cash = (cents: number) => usd.format(cents / 100);
const date = (s: string) => new Date(s).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });
const docketPath = (docket: string) => courtRecordsPath + "?q=" + encodeURIComponent(docket);
const collectionPath = courtRecordsPath + "?state=Connecticut&topic=Collections+by+Sunrun";

export function ConnecticutCollections({ expanded }: { expanded: boolean }) {
  const pct = Math.round(100 * review.noAppearanceCents / review.judgments);
  return (
    <details className={styles.review} id="ct-collections" open={expanded}>
      <summary>Connecticut collections · {review.cases} lawsuits, {review.matched} money judgments</summary>
      <div className={styles.reviewBody}>
        <p>Sunrun sought <strong>{cash(review.claims)}</strong> in the {review.cases} Connecticut collection suits SCR reviewed through December 30, 2026. The dockets do not show how much Sunrun collected.</p>
        <h3>What the court awarded</h3>
        <p>In the {review.matched} cases with money judgments, Sunrun sought <strong>{cash(review.matchedClaims)}</strong>. The court awarded <strong>{cash(review.judgments)}</strong> in those same cases, including awarded costs and excluding later interest. The parties agreed to {review.byAgreement} judgments. The court entered the other {review.afterDefault} after defaults and hearings on damages.</p>
        <p>{review.noAppearanceJudgments} of the {review.afterDefault} judgments after default followed a failure to appear. They totaled <strong>{cash(review.noAppearanceCents)}</strong>, or {pct}% of the dollars awarded. The remaining default judgment followed a failure to plead.</p>
        <p>A default did not always lead to a money judgment. Of {review.defaults} suits with a default at some point, {review.closedAfterDefault} later ended in withdrawal, dismissal or nonsuit.</p>
        <h3>Who had an attorney on file?</h3>
        <p>Each docket listed one defendant. The court’s appearance section showed the following on December 30. These entries cannot establish whether someone received legal advice outside court.</p>
        <ul className={styles.appearances}>{review.appearance.map(({label,count}) =>
          <li key={label}><Link href={collectionPath + "&q=" + encodeURIComponent(label)}>{label} ({count})</Link></li>
        )}</ul>
        <h3>Three judgments also appeared in foreclosure filings</h3>
        <p>Lenders reported Sunrun liens recorded {new Intl.ListFormat("en-US").format(review.liens.map(l => String(l.days)))} days after the corresponding judgments. The matching amounts total <strong>{cash(review.lienCents)}</strong> and are already included in the judgment total.</p>
        <ul className={styles.liens}>{review.liens.map(l =>
          <li key={l.record.id}>
            <div><Link href={docketPath(l.record.dockets[0])}>{l.record.name}</Link> <strong>{cash(l.amountCents)}</strong></div>
            <p>Judgment on {date(l.record.eventDate!)}. The lender reported a lien recorded on {date(l.recorded)} ({l.days} days later).</p>
            <Link href={docketPath(l.foreclosure.dockets[0])}>{l.foreclosure.name}</Link>{" · "}
            <a href={l.complaintUrl}>Complaint, p. {l.page}</a>
          </li>
        )}</ul>
        <p>The complaint in FBT-CV25-6147124-S also mentions costs without stating an amount. SCR counted only the matching $20,000. These filings do not establish that the solar debts caused the foreclosures or that the liens remain outstanding.</p>
        <Link href={collectionPath + "#court-results"}>See all {review.cases} collection cases and sources</Link>
      </div>
    </details>
  );
}

export function PairedRecord({ id }: { id: string }) {
  const pair = review.liens.find(l => l.record.id === id || l.foreclosureId === id);
  if (!pair) return null;
  const other = pair.record.id === id ? pair.foreclosure : pair.record;
  return <p className={styles.tip}>Matching {pair.record.id === id ? "foreclosure filing" : "collection judgment"} · <Link href={docketPath(other.dockets[0])}>{other.name}</Link></p>;
}
