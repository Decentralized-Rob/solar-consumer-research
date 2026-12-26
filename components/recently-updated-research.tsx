import Link from "next/link";
import { getRecentlyUpdatedResearchStories } from "../lib/research-stories";

export function RecentlyUpdatedResearch() {
  const stories = getRecentlyUpdatedResearchStories();
  if (!stories.length) return null;
  return (
    <section className="info-section" aria-labelledby="recently-updated-title">
      <h2 id="recently-updated-title">Recently updated research</h2>
      <p>Previously published investigations with substantial new evidence or analysis.</p>
      <ul>
        {stories.map(story => (
          <li key={story.id}>
            <Link href={story.href}>{story.title}</Link>{" "}
            <span className="page-updated">Updated <time dateTime={story.dateModified}>{story.dateModified}</time></span>
            <p>{story.updateSummary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
