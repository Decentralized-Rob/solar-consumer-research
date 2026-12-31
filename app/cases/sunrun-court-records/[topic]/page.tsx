import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "../../../../components/info-page";
import { courtTopics, hasAgreedMotion, hasArbitrationClause, hasArbitrationRequest, recordReference, residentialGroup, topicPath } from "../../../../lib/court-topics";
import { courtRecords, courtRecordsPath, recordHref } from "../../../../lib/sunrun-court-records";
import styles from "../records.module.css";

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return courtTopics.map(({ slug }) => ({ topic: slug }));
}

async function getTopic({ params }: Props) {
  const { topic } = await params;
  return courtTopics.find(item => item.slug === topic) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await getTopic(props);
  const url = topicPath(slug);
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export default async function CourtTopicPage(props: Props) {
  const { slug, title, matches } = await getTopic(props);
  const records = courtRecords.filter(matches);
  const homes = records.filter(r => r.group === residentialGroup).length;
  const groupBy = slug === "collections" ? "state" : "group";
  const groups = [...new Set(records.map(r => r[groupBy]))].sort();
  const lede = {
    arbitration: `Sunrun requested arbitration in ${homes} of the ${courtRecords.filter(r => r.group === residentialGroup).length} residential suits against it in this index. Another ${records.length - homes} requests appear in individual suits where the residential connection is unclear.`,
    collections: `Sunrun filed ${records.length} contract suits in this index. Of those files, ${records.filter(hasArbitrationClause).length} contain an identified arbitration clause and ${records.filter(r => r.notice).length} include an itemized deactivation notice.`,
    "disputed-signatures": `The index flags ${records.length} records involving signatures or consent. These include ${homes} residential suits against Sunrun. In ${records.filter(hasArbitrationRequest).length} of the flagged records, Sunrun also requested arbitration.`,
  }[slug];

  return (
    <InfoPage eyebrow="Court and enforcement records" title={title} lede={lede} shareHref={topicPath(slug)} className={styles.page}>
      <nav className={styles.indexLinks} aria-label="Explore court records">
        <Link href={courtRecordsPath}>Search all records</Link>
        {courtTopics.filter(t => t.slug !== slug).map(t => <Link key={t.slug} href={topicPath(t.slug)}>{t.label}</Link>)}
      </nav>
      <section className="info-section">
        <h2>How to read these records</h2>
        {slug === "arbitration" && <p>We count explicit demands in answers and motions involving Sunrun, including {records.filter(hasAgreedMotion).length} agreed motions at filing. We exclude contract language alone and requests made solely by other parties. Check the order to see how the court ruled. Disputes that went straight to private arbitration may never appear in court.</p>}
        {slug === "collections" && <p>Open a notice and compare the electricity balance and the make-whole charge with the amount claimed in the complaint. Check the judgment separately to see what the court awarded. A clause in the agreement alone does not establish that anyone asked for arbitration.</p>}
        {slug === "disputed-signatures" && <p>Start with the filing to see which document or permission was disputed. Look for a ruling or an agency action before drawing conclusions. A dispute alone does not establish forgery. Historical Vivint Solar matters are identified separately. The Illinois archive summary has no published correspondence.</p>}
        <p>Each entry counts once here, even if several dockets are linked. Topics overlap. These figures describe only the records in <Link href={courtRecordsPath + "#methodology"}>our index</Link>. Select a reference for the record and available sources.</p>
      </section>
      {groups.map(group => {
        const rows = records.filter(r => r[groupBy] === group);
        return (
          <section className="info-section" key={group}>
            <h2>{group} ({rows.length})</h2>
            <ul className={styles.references}>
              {rows.map(r => (
                <li key={r.id}>
                  <Link prefetch={false} href={recordHref(r)}>{r.state} · {recordReference(r)}</Link>
                  {r.historicalVivint && " · Historical Vivint Solar"}
                  {slug === "collections" && r.notice && " · Itemized notice"}
                  {slug === "collections" && hasArbitrationClause(r) && " · Arbitration clause"}
                  {slug === "disputed-signatures" && hasArbitrationRequest(r) && " · Arbitration request"}
                  {slug === "arbitration" && hasAgreedMotion(r) && " · Agreed motion"}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </InfoPage>
  );
}
