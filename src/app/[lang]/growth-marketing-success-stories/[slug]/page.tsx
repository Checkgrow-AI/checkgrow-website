import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tutorialDate } from "@/lib/tutorials";
import { SITE_URL, jsonLdLanguage } from "@/lib/seo";
import { SuccessStoryArticle, SuccessStoryHero } from "@/components/news/SuccessStoryArticle";
import { StartFreeLink } from "@/components/StartFreeLink";
import { findStory, publishedStories, storySectionId, contentsLabel } from "@/lib/successStories";
import { STORIES_PATH, storyPath } from "@/lib/storyPaths";
import { getDictionary } from "@/i18n/dictionaries";
import { langOf, pageMetadata } from "@/i18n/metadata";
import { setRequestLang } from "@/i18n/server";
import { localeInfo, localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { LocalLink as Link } from "@/i18n/client";
import styles from "@/components/tutorials/Tutorials.module.css";

/* One success story (lib/successStories.ts). The article shell, its
   chrome copy (news.article, news.story) and its layout are the ones News
   articles use; only the section and the breadcrumb differ. */

export const dynamicParams = false;
/* every story exists in every language: slugs never translate */
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return publishedStories(getDictionary(langOf(params.lang)).stories.items).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/growth-marketing-success-stories/[slug]">): Promise<Metadata> {
  const { lang: segment, slug } = await params;
  const lang = langOf(segment);
  const dict = getDictionary(lang);
  const story = findStory(dict.stories.items, slug);
  if (!story) return {};
  const path = storyPath(story.slug);
  return pageMetadata(lang, {
    path,
    title: fmt(dict.stories.page.metaTitle, { title: story.title }),
    description: story.description,
    markdown: `${path}.md`,
    extra: {
      openGraph: {
        type: "article", publishedTime: story.publishedAt, authors: ["Checkgrow"], section: dict.stories.page.breadcrumb,
        images: [{ url: story.hero.src, alt: story.title }],
      },
      twitter: { images: [story.hero.src] },
    },
  });
}

export default async function SuccessStoryPage({ params }: PageProps<"/[lang]/growth-marketing-success-stories/[slug]">) {
  const { lang: segment, slug } = await params;
  const lang = langOf(segment);
  setRequestLang(lang);
  const dict = getDictionary(lang);
  const t = dict.news;
  const story = findStory(dict.stories.items, slug);
  if (!story) notFound();
  const categoryLabel = t.categoryLabels["success-stories"];
  /* absolute URL of a page in this language (the homepage stays SITE_URL) */
  const absolute = (path: string) => {
    const local = localePath(lang, path);
    return local === "/" ? SITE_URL : `${SITE_URL}${local}`;
  };
  const url = absolute(storyPath(story.slug));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", headline: story.title, description: story.description,
        mainEntityOfPage: url, url, datePublished: story.publishedAt,
        author: { "@type": "Organization", name: "Checkgrow", url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
        image: `${SITE_URL}${story.hero.src}`,
        articleSection: categoryLabel, inLanguage: jsonLdLanguage(lang),
        about: { "@type": "Organization", name: story.company },
        ...(story.keywords?.length ? { keywords: story.keywords.join(", ") } : {}),
        ...(story.takeaways?.length ? { abstract: story.takeaways.join(" ") } : {}),
      },
      {
        "@type": "FAQPage", "@id": `${url}#faq`,
        mainEntity: story.faq.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: t.article.breadcrumbHome, item: absolute("/") },
        { "@type": "ListItem", position: 2, name: dict.stories.page.breadcrumb, item: absolute(STORIES_PATH) },
        { "@type": "ListItem", position: 3, name: story.title, item: url },
      ] },
    ],
  };
  return (
    <article className={`wrap ${styles.article}`}>
      <nav aria-label={t.article.breadcrumbLabel}>
        <Link href={STORIES_PATH} className={styles.back}><span aria-hidden>←</span> {t.article.allStories}</Link>
      </nav>
      <header className={styles.articleHeader}>
        <div className={styles.meta}><strong>{categoryLabel}</strong><time dateTime={story.publishedAt}>{tutorialDate(story.publishedAt, localeInfo[lang].tag)}</time></div>
        <h1>{story.title}</h1>
        <p className={styles.subtitle}>{story.description}</p>
        <p className={styles.author}>{fmt(t.article.byline, { detail: story.kicker })}</p>
      </header>
      <SuccessStoryHero story={story} />
      <div className={styles.articleLayout}>
        <aside className={styles.contents}>
          <nav aria-label={t.article.contentsLabel}>
            <p>{t.article.contentsLabel}</p>
            <ul>
              {story.sections.map(section => <li key={section.label}><a href={`#${storySectionId(section.label)}`}>{contentsLabel(section.label, lang)}</a></li>)}
              <li><a href="#faq">{t.article.faqLink}</a></li>
            </ul>
          </nav>
        </aside>
        <div className={styles.reading}>
          <SuccessStoryArticle story={story} />
          <div className={styles.cta}>
            <StartFreeLink location="story-article" />
            <Link href={STORIES_PATH}>{t.article.allStories} <span aria-hidden>→</span></Link>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </article>
  );
}
