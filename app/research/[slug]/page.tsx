import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { InfoPage } from "../../../components/info-page";
import Link from "next/link";
import { getResearchArticle, researchArticles } from "../../../content/research";
import { buildResearchMetadata, buildResearchStructuredData, researchEyebrow } from "../../../lib/research-article";

type ResearchPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Array.from(researchArticles.keys(), (slug) => ({ slug }));
}

export async function generateMetadata({ params }: ResearchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResearchArticle(slug);
  if (!article) return {};
  const { story, config } = article;

  return buildResearchMetadata({
    story,
    seoTitle: story.seoTitle,
    seoDescription: story.seoDescription,
    socialDescription: story.socialDescription,
    twitterDescription: story.twitterDescription,
    twitterTitle: config.twitterTitle ?? story.twitterTitle,
    imageAlt: config.imageAlt,
  });
}

export default async function ResearchArticlePage({ params }: ResearchPageProps) {
  const { slug } = await params;
  const article = getResearchArticle(slug);
  if (slug === "sunrun-parra-roof-arbitration") permanentRedirect("/research/sunrun-california-roof-arbitration");
  if (slug === "sunrun-mishler-roofing-lawsuit") permanentRedirect("/research/sunrun-connecticut-roofing-lawsuit");
  if (!article) notFound();
  const { story, config, Body } = article;

  const structuredData = buildResearchStructuredData({
    story,
    seoDescription: config.schemaDescription ?? story.seoDescription,
    schemaHeadline: config.schemaHeadline ?? story.schemaHeadline,
    mentions: config.mentions,
    breadcrumbLabel: config.breadcrumbLabel,
    sources: config.sources,
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <InfoPage currentStoryHref={story.href} className="research-story-page" eyebrow={researchEyebrow(story)} title={story.displayTitle ?? story.title} lede={story.lede ?? story.deck}
      byline={<p className="page-updated">{story.author ? <>By {story.authorSlug ? <Link href={`/authors/${story.authorSlug}`}>{story.author}</Link> : story.author} · </> : null}Published <time dateTime={story.datePublished}>{story.publishedAt}</time></p>}>
      {story.tldr && <section className="info-section case-notice" aria-label="Article summary">
        <p><strong>TL;DR:</strong> {story.tldr}</p>
      </section>}
      <Body />
      {story.updateSummary && story.dateModified > story.datePublished && <section className="info-section" aria-label="What’s new">
        <p><strong>What’s new:</strong> {story.updateSummary}</p>
      </section>}
    </InfoPage>
  </>;
}
