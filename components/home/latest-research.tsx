import Link from "next/link";
import { TrackedLink, TrackedImpression } from "../tracked-link";
import { getLatestEditorialStories } from "../../lib/editorial-directory";
import styles from "./latest-research.module.css";

export function LatestResearchSection() {
  const [lead, ...others] = getLatestEditorialStories(3);
  return (
    <>
      <section className={`home-wrap ${styles.courtFeatureWrap}`} aria-labelledby="home-court-index-title">
        <div className={styles.courtFeature}>
          <p className={styles.label}>Independent solar consumer research</p>
          <h1 id="home-court-index-title">Solar complaints, court records, and consumer help</h1>
          <p className={styles.intro}>Find public court and agency records, research solar companies, and see where to file a complaint.</p>
          <div className={styles.actions}>
            <Link className={styles.courtFeatureLink} href="/cases/sunrun-court-records">Search Sunrun court records</Link>
            <Link className={styles.stateHelpLink} href="#start">Find complaint help by state</Link>
          </div>
        </div>
      </section>
      <section className={`home-wrap ${styles.section}`} aria-label="Latest stories">
        <div className="editorial-section-heading">
          <h2>Latest stories</h2>
          <Link href="/stories">All stories</Link>
        </div>
        <TrackedImpression placement="homepage_story" />
        <div className={styles.topGrid}>
          <article className={styles.lead}>
            <p className={styles.label}>{lead.section} · <time dateTime={lead.date}>{lead.date}</time></p>
            <h3><TrackedLink href={lead.href} placement="homepage_story">{lead.title}</TrackedLink></h3>
            <p>{lead.summary}</p>
          </article>
          <div className={styles.storyList}>
            {others.map(story => <article key={story.href} className={styles.story}>
              <p className={styles.label}>{story.section} · <time dateTime={story.date}>{story.date}</time></p>
              <h3><TrackedLink href={story.href} placement="homepage_story">{story.title}</TrackedLink></h3>
            </article>)}
          </div>
        </div>
      </section>
    </>
  );
}
