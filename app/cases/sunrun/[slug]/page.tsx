import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "../../../../components/info-page";
import { caseGuides, guidePath, guideRecords } from "../../../../lib/sunrun-case-guides";
import { courtRecordsPath } from "../../../../lib/sunrun-court-records";
import { FilingDetails } from "../../sunrun-court-records/filing-details";
import styles from "../../sunrun-court-records/records.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseGuides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  const guide = caseGuides.find(item => item.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, slug } = await getGuide(params);
  const url = guidePath(slug);
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export default async function CaseGuide({ params }: Props) {
  const guide = await getGuide(params);
  const records = guideRecords(guide);
  return (
    <InfoPage eyebrow="Sunrun court records" title={guide.heading} lede={guide.description}
      shareHref={guidePath(guide.slug)} className={styles.page}>
      <nav className={styles.indexLinks} aria-label="Sunrun research">
        <Link href={courtRecordsPath}>Search all Sunrun court records</Link>
        <Link href="/companies/sunrun">Sunrun lawsuits and settlements</Link>
      </nav>
      <section className="info-section">
        <h2>{guide.question}</h2>
        <p>{guide.detail}</p>
        <p>{guide.context}</p>
        <nav className={styles.indexLinks} aria-label="Jump to a case">
          {records.map(record => <a key={record.id} href={"#" + record.id}>{record.name}</a>)}
        </nav>
      </section>
      <div className={styles.list}>
        {records.map(record => (
          <article className={styles.card} id={record.id} key={record.id}>
            <p className={styles.meta}>{record.historicalVivint && (record.dockets.length ? "Historical Vivint Solar case · " : "Historical Vivint Solar agency record · ")}{record.state} · {record.evidence}
              {record.eventDate && <> · {record.eventLabel && record.eventLabel + " "}<time dateTime={record.eventDate}>{record.eventDate}</time></>}
            </p>
            <h2>{record.name}</h2>
            <p>{record.court}{record.dockets.length > 0 && <><br />{record.dockets.join(" · ")}</>}</p>
            <p>{record.summary}{record.partyNote && " " + record.partyNote}</p>
            <ul className={styles.sources}>
              {record.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
              {record.related && <li><Link href={record.related}>Read the reporting on {record.name}</Link></li>}
            </ul>
            <FilingDetails record={record} />
          </article>
        ))}
      </div>
      <p>These are selected records. Allegations are not findings. Check the docket for later activity.</p>
      <Link href={courtRecordsPath}>Search by docket, state or issue</Link>
    </InfoPage>
  );
}
