import Image from "next/image";
import { SITE_URL } from "@/lib/seo";
import { publishedStories } from "@/lib/successStories";
import { STORIES_PATH, storyPath } from "@/lib/storyPaths";
import { tutorialDate } from "@/lib/tutorials";
import { TestimonialSlider } from "@/components/sections/CaseStudies";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { langOf, pageMetadata } from "@/i18n/metadata";
import { setRequestLang } from "@/i18n/server";
import { localeInfo, localePath } from "@/i18n/config";
import { plural } from "@/i18n/format";
import { LocalLink as Link } from "@/i18n/client";
import styles from "@/components/tutorials/Tutorials.module.css";
import newsStyles from "@/components/news/News.module.css";

/* Growth marketing success stories: the customer testimonials from the
   homepage first, then every published story as a card (newest first).
   Each story lives at /growth-marketing-success-stories/<slug>. */

const image = "/features/backgrounds/13-brand-indigo-bloom.webp";

export async function generateMetadata({ params }: PageProps<"/[lang]/growth-marketing-success-stories">) {
  const lang = langOf((await params).lang);
  const t = getDictionary(lang).stories.page;
  return pageMetadata(lang, {
    path: STORIES_PATH,
    title: t.meta.title,
    description: t.meta.description,
    markdown: `${STORIES_PATH}.md`,
    extra: {
      openGraph: { type: "website", images: [{ url: image, alt: t.name }] },
      twitter: { images: [image] },
    },
  });
}

export default async function SuccessStoriesPage({ params }: PageProps<"/[lang]/growth-marketing-success-stories">) {
  const lang = langOf((await params).lang);
  setRequestLang(lang);
  const dict = getDictionary(lang);
  const t = dict.stories.page;
  const stories = [...publishedStories(dict.stories.items)].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage",
    name: t.name, description: t.meta.description, url: `${SITE_URL}${localePath(lang, STORIES_PATH)}`,
    mainEntity: { "@type": "ItemList", itemListElement: stories.map((story, index) => ({
      "@type": "ListItem", position: index + 1, url: `${SITE_URL}${localePath(lang, storyPath(story.slug))}`, name: story.title,
    })) },
  };
  return (
    <>
      <div className={`wrap ${styles.index}`}>
        <header className={styles.indexHeader}>
          <div className="text-label text-muted">{t.label}</div>
          <h1 className="mt-6">{t.heading}</h1>
          <p>{t.intro}</p>
        </header>

        <section aria-label={t.testimonialsLabel}>
          <Reveal immediate>
            <TestimonialSlider copy={dict.home.caseStudies} studies={dict.testimonials.items} />
          </Reveal>
        </section>

        <section aria-labelledby="stories-list-title" className="mt-24">
          <div className={styles.listHeading}>
            <h2 id="stories-list-title">{t.listTitle}</h2>
            <p>{plural(lang, stories.length, t.count)}</p>
          </div>
          <div className={styles.grid}>
            {stories.map((story, index) => (
              <article key={story.slug}>
                <Link href={storyPath(story.slug)} className={styles.card}>
                  <div className={story.coverFit === "contain" ? `${styles.cover} ${newsStyles.coverContain}` : styles.cover}>
                    <Image src={story.hero.src} alt="" fill loading={index < 3 ? "eager" : "lazy"} sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 400px" />
                  </div>
                  <h3>{story.title}</h3>
                  <div className={styles.meta}><strong>{story.kicker}</strong><time dateTime={story.publishedAt}>{tutorialDate(story.publishedAt, localeInfo[lang].tag)}</time></div>
                  <p className={styles.cardDescription}>{story.description}</p>
                  <span className={styles.readLink}>{dict.news.readLink["success-stories"]} <span aria-hidden>↗</span></span>
                </Link>
              </article>
            ))}
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </div>
      <FinalCta />
    </>
  );
}
