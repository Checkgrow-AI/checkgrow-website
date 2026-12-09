/* Markdown versions of the key pages, for AI assistants and answer engines
   (GEO), in every language. Every page is served as markdown at its URL
   plus ".md" (/features.md, /de/features.md, /index.md and /de/index.md
   for the homepages) and to any request that sends Accept: text/markdown
   (src/proxy.ts). /llms.txt is the short map and /llms-full.txt all pages
   in one file; each language has its own (/de/llms.txt, /de/llms-full.txt).

   Everything is built from the same dictionaries the pages render, so the
   markdown cannot drift from the site; the connecting text is the
   `markdown` namespace. */

import { featuresOf } from "./features";
import { localizeUseCases, pathToUseCase } from "./useCases";
import { publishedStories, type StoryBlock } from "./successStories";
import { videoDuration } from "./tutorials";
import { buildNewsPosts, findNewsPost, newsPath, SECURITY_SLUG, type NewsFilter, type SecuritySection } from "./news";
import { STORIES_PATH, storyPath } from "./storyPaths";
import { APP_SIGNUP_URL } from "./startFree";
import type { Testimonial } from "./testimonials";
import { ANNUAL_DISCOUNT, buildPlans, comparisonRowsOf, comparisonTotal, lowestMonthly } from "./pricing";
import { differentiators as differentiatorsOf } from "./differentiators";
import { problemTools as problemToolsOf } from "./problemCards";
import { SITE_URL } from "./seo";
import { homeFaqItems, pricingQuestions } from "./faq";
import { salesTeamImage } from "./sales";
import { integrations } from "@/components/sections/Integrations";
import { VERTICALS } from "@/components/sections/VerticalsGrid";
import { localeInfo, localePath, locales, markdownUrl, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";

export type MarkdownPage = {
  /* the HTML page this mirrors, without a language prefix, e.g. "/features" ("/" for the homepage) */
  path: string;
  title: string;
  description: string;
  body: () => string;
};

export type MarkdownSite = {
  lang: Locale;
  pages: MarkdownPage[];
  getPage: (path: string) => MarkdownPage | undefined;
  render: (page: MarkdownPage) => string;
  llmsTxt: () => string;
  llmsFull: () => string;
};

const CONTACT_EMAIL = "bruno@checkgrow.com";
const TRUSTPILOT_URL = "https://www.trustpilot.com/review/checkgrow.com";

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");
const join = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join("\n\n");
const faq = (items: readonly { q: string; a: string }[]) => items.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
/* link labels drop a headline's closing full stop */
const label = (text: string) => text.replace(/\.$/, "");

function build(lang: Locale): MarkdownSite {
  const d = getDictionary(lang);
  const m = d.markdown;
  const tag = lang === "en" ? "en-GB" : localeInfo[lang].tag;

  /* the HTML page in this language; the English homepage keeps its bare origin */
  const url = (path: string) => {
    const p = localePath(lang, path);
    return `${SITE_URL}${p === "/" ? "" : p}`;
  };
  const mdLink = (text: string, path: string) => `[${label(text)}](${SITE_URL}${markdownUrl(lang, path)})`;
  const longDate = (iso: string) =>
    new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
  const euro = (value: number) =>
    lang === "en"
      ? `€${new Intl.NumberFormat("en-GB", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value)}`
      : new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
  const contactSalesUrl = url("/book-a-demo");

  /* every dataset, built the way the pages build it */
  const features = featuresOf(d.features);
  const useCases = localizeUseCases(d.useCases.items);
  const successStories = publishedStories(d.stories.items);
  const tutorials = d.tutorials.items;
  const newsPosts = buildNewsPosts({ news: d.news, tutorials: d.tutorials });
  const securityRelease = findNewsPost(newsPosts, SECURITY_SLUG)!;
  const securitySections: readonly SecuritySection[] = d.news.security.sections;
  const categoryLabel = (id: NewsFilter) => d.news.categoryLabels[id];
  const plans = buildPlans(d.pricing);
  const growthTeam = d.pricing.growthTeam;
  const comparisonRows = comparisonRowsOf(d.pricing.comparison.rows);
  const differentiators = differentiatorsOf(d.home.difference.items);
  const testimonials: readonly Testimonial[] = d.testimonials.items;
  const problemTools = problemToolsOf(d.home.problem.tools);
  const { hero: salesHero, modules: salesModules, pillars: salesPillars, controls: salesControls, faq: salesFaq } = d.sales;
  const salesCompany = { ...d.sales.team, image: { ...salesTeamImage, alt: d.sales.team.imageAlt } };

  const contact = () =>
    join(
      `## ${m.contact.title}`,
      list([fmt(m.contact.startFree, { url: APP_SIGNUP_URL }), fmt(m.contact.contactSales, { url: contactSalesUrl }), fmt(m.contact.email, { email: CONTACT_EMAIL }), fmt(m.contact.trustpilot, { url: TRUSTPILOT_URL })]),
    );

  /* ---------- Pricing ---------- */

  function pricingBody() {
    const plan = (p: (typeof plans)[number]) =>
      join(
        `### ${p.name}: ${p.monthly === null ? m.pricing.customPricing : fmt(m.pricing.perMonth, { amount: euro(p.monthly) })}`,
        `${p.audience}. ${p.description}`,
        p.monthly !== null && fmt(m.pricing.billedAnnually, { monthly: euro(p.monthly * (1 - ANNUAL_DISCOUNT)), yearly: euro(p.monthly * 12 * (1 - ANNUAL_DISCOUNT)) }),
        list(p.specs.map((s) => `${s.label}: ${s.value}${s.note ? ` (${s.note})` : ""}`)),
        `${fmt(m.pricing.service, { title: p.service.title })}${p.service.body ? ` ${p.service.body}` : ""}${p.service.team ? ` ${fmt(m.pricing.roles, { roles: growthTeam.map((g) => g.role).join(", ") })}` : ""}`,
        `${p.inheritance}:\n\n${list(p.includes)}`,
        fmt(m.pricing.getStarted, { cta: p.cta.label, url: p.cta.href.startsWith("/") ? url(p.cta.href) : p.cta.href, note: p.ctaNote }),
      );
    return join(
      m.pricing.intro,
      `## ${m.pricing.plansTitle}`,
      ...plans.map(plan),
      `## ${m.pricing.replacesTitle}`,
      fmt(m.pricing.replacesIntro, { total: euro(comparisonTotal) }),
      [
        `| ${m.pricing.table.categoryHeading} | ${m.pricing.table.tools} | ${m.pricing.table.price} | ${m.pricing.table.inCheckgrow} |`,
        "| --- | --- | --- | --- |",
        ...comparisonRows.map((r) => `| ${r.cat} | ${r.tools} | ${fmt(m.pricing.table.perMonth, { amount: euro(r.monthly) })} | ${r.cg}: ${r.cgNote} |`),
      ].join("\n"),
      `## ${m.pricing.questionsTitle}`,
      faq(pricingQuestions(d.faq)),
    );
  }

  /* ---------- Homepage ---------- */

  function homeBody() {
    const h = m.home;
    return join(
      h.intro,
      h.positioning,
      `## ${h.problemTitle}`,
      h.problemBody,
      problemTools.map((t) => `- **${t.name}** (${t.state}): ${t.bullets.join("; ")}.`).join("\n"),
      `## ${h.shiftTitle}`,
      d.home.verticals.body,
      list(VERTICALS.map((id) => `**${d.home.verticals.items[id].title}**: ${d.home.verticals.items[id].description}`)),
      `## ${h.whyTitle}`,
      differentiators.map((x) => `### ${x.label}\n\n**${x.title}** ${x.body}`).join("\n\n"),
      `## ${h.featuresTitle}`,
      features.map((f) => `- **${f.name}: ${f.title}** ${f.scenario}`).join("\n"),
      fmt(h.everyFeature, { link: mdLink(h.featuresLink, "/features") }),
      `## ${h.customersTitle}`,
      testimonials
        .map((t) => `> ${t.quote}\n>\n> ${t.person}, ${t.attribution ?? `${t.role}, ${t.company}`}${t.metrics?.length ? ` (${t.metrics.join(", ")})` : ""}`)
        .join("\n\n"),
      fmt(h.caseStudies, { link: mdLink(h.successStoriesLink, STORIES_PATH) }),
      `## ${h.useCasesTitle}`,
      useCases.map((u) => `- ${mdLink(u.title, pathToUseCase(u.slug))}: ${u.description}`).join("\n"),
      `## ${h.integrationsTitle}`,
      list(integrations.map((i) => `${i.name}: ${d.home.integrations.roles[i.id]}${"href" in i ? ` (${i.href})` : ""}`)),
      `## ${h.whoTitle}`,
      list(h.who),
      `## ${h.pricingTitle}`,
      plans.map((p) => `- **${p.name}** (${p.monthly === null ? h.custom : fmt(h.perMonth, { amount: euro(p.monthly) })}): ${p.description}`).join("\n"),
      fmt(h.fullPlans, { link: mdLink(h.pricingLink, "/pricing") }),
      `## ${h.faqTitle}`,
      faq(homeFaqItems(d.faq)),
      fmt(h.everyQuestion, { link: mdLink(h.faqLink, "/faq") }),
      contact(),
    );
  }

  /* ---------- Sales ---------- */

  function salesBody() {
    return join(
      salesHero.intro,
      fmt(m.sales.startFree, { url: APP_SIGNUP_URL, sales: contactSalesUrl }),
      `## ${m.sales.modulesTitle}`,
      ...salesModules.map((mod, i) =>
        join(
          `### ${i + 1}. ${mod.name}: ${mod.title}`,
          mod.intro,
          mod.functions.map((f, j) => `${i * 3 + j + 1}. **${f.title}.** ${f.body}`).join("\n"),
        ),
      ),
      `## ${m.sales.whyTitle}`,
      m.sales.whyBody,
      salesPillars.map((p) => `- **${p.title}:** ${p.body}`).join("\n"),
      `## ${m.sales.enterpriseTitle}`,
      salesControls.map((c) => `- **${c.title}:** ${c.body}`).join("\n"),
      `## ${salesCompany.title}`,
      ...salesCompany.body,
      `## ${m.sales.faqTitle}`,
      faq(salesFaq),
      contact(),
    );
  }

  /* ---------- FAQ, features, use cases ---------- */

  function faqBody() {
    return join(m.faq.intro, ...d.faq.categories.map((c) => join(`## ${c.title}`, c.intro, faq(c.items))), contact());
  }

  function featuresBody() {
    return join(
      m.features.intro,
      features
        .map((f) =>
          join(
            `## ${f.name}: ${f.title}`,
            f.scenario,
            f.body,
            list(f.points),
            f.steps.map((s, i) => `${i + 1}. **${s.label}.** ${s.caption}`).join("\n"),
          ),
        )
        .join("\n\n"),
      contact(),
    );
  }

  function useCasesBody() {
    return join(m.useCases.intro, useCases.map((u) => `- ${mdLink(u.title, pathToUseCase(u.slug))} (${u.feature}) ${u.description}`).join("\n"));
  }

  function caseBody(u: (typeof useCases)[number]) {
    const c = m.useCase;
    const proof = u.proof.filter((p) => successStories.some((s) => s.slug === p.slug));
    const related = u.related.map((slug) => useCases.find((r) => r.slug === slug)).filter((r) => r !== undefined);
    return join(
      fmt(c.meta, { feature: u.feature, date: longDate(u.updatedAt) }),
      u.lede,
      `## ${c.inShortTitle}`,
      list(u.inShort),
      fmt(c.builtFor, { audiences: u.builtFor.join(", "), worksWithLabel: u.worksWithLabel, tools: u.worksWith.map((w) => w.name).join(", ") }),
      `## ${fmt(c.problemTitle, { title: u.problem.title })}`,
      u.problem.body,
      `> ${u.problem.quote.text}\n>\n> ${u.problem.quote.author}`,
      `## ${c.howTitle}`,
      u.steps.map((s, i) => `### ${i + 1}. ${s.title}\n\n${s.body}`).join("\n\n"),
      `### ${u.see.title}\n\n${u.see.body}`,
      `## ${c.outcomeTitle}`,
      u.outcomes.map((o) => `- **${o.title}:** ${o.body}`).join("\n"),
      `> ${u.testimonial.text}\n>\n> ${u.testimonial.author}`,
      proof.length > 0 && join(`## ${c.proofTitle}`, proof.map((p) => `- ${mdLink(p.company, storyPath(p.slug))}: ${p.line}`).join("\n")),
      `## ${c.faqTitle}`,
      faq(u.faq),
      related.length > 0 && join(`## ${c.relatedTitle}`, related.map((r) => `- ${mdLink(r.title, pathToUseCase(r.slug))}`).join("\n")),
      contact(),
    );
  }

  /* ---------- News ---------- */

  function newsBody() {
    return join(
      m.news.intro,
      newsPosts.map((p) => `- ${mdLink(p.title, newsPath(p.slug))} (${categoryLabel(p.category)}, ${longDate(p.publishedAt)}) ${p.description}`).join("\n"),
    );
  }

  /* ---------- Success stories ---------- */

  function storiesBody() {
    const c = m.stories;
    const newestFirst = [...successStories].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return join(
      c.intro,
      `## ${c.storiesTitle}`,
      newestFirst.map((s) => `- ${mdLink(s.title, storyPath(s.slug))} (${s.kicker}, ${longDate(s.publishedAt)}) ${s.description}`).join("\n"),
      `## ${c.testimonialsTitle}`,
      testimonials
        .map((t) => `> ${t.quote}\n>\n> ${t.person}, ${t.attribution ?? `${t.role}, ${t.company}`}${t.metrics?.length ? ` (${t.metrics.join(", ")})` : ""}`)
        .join("\n\n"),
      contact(),
    );
  }

  function storyBlock(block: StoryBlock): string {
    switch (block.type) {
      case "p":
        return block.text;
      case "callout":
        return `> ${block.text}\n>\n> ${block.cite}`;
      case "stats":
        return list(block.items.map((s) => `**${s.value}** ${s.label}`));
      case "figure":
        return join(
          `![${block.image.alt}](${SITE_URL}${block.image.src})`,
          block.variant === "card" && list(block.stats.map((s) => `**${s.value}** ${s.label}`)),
          `*${block.caption}*`,
        );
      case "gallery":
        return join(...block.images.map((image) => `![${image.alt}](${SITE_URL}${image.src})`), `*${block.caption}*`);
    }
  }

  function storyBody(s: (typeof successStories)[number]) {
    const c = m.story;
    return join(
      fmt(c.meta, { kicker: s.kicker, date: longDate(s.publishedAt) }),
      list(s.heroStats.map((stat) => `**${stat.value}** ${stat.label}`)),
      !!s.takeaways?.length && join(`## ${c.takeawaysTitle}`, list(s.takeaways)),
      `## ${fmt(c.aboutTitle, { company: s.company })}`,
      s.about.summary,
      list(s.about.facts.map((f) => `${f.label}: ${f.value}`)),
      fmt(c.featuresUsed, { features: s.features.join(", ") }),
      s.lead,
      ...s.sections.map((section) => join(`## ${section.label}: ${section.title}`, ...section.blocks.map(storyBlock))),
      s.statement && `> ${s.statement.text}\n>\n> ${s.statement.cite}`,
      s.faq.length > 0 && join(`## ${c.faqTitle}`, faq(s.faq)),
      s.footnote && `*${s.footnote}*`,
      contact(),
    );
  }

  function tutorialBody(t: (typeof tutorials)[number]) {
    const c = m.tutorial;
    return join(
      fmt(c.meta, { category: t.category, date: longDate(t.publishedAt) }),
      t.introduction,
      `**${c.beforeYouStart}** ${t.prerequisites}`,
      `## ${c.videosTitle}`,
      list(t.videos.map((v) => `[${v.title}](${SITE_URL}${v.src}) (${videoDuration(v.durationSeconds)}): ${v.description}`)),
      `## ${c.stepsTitle}`,
      t.steps.map((s, i) => `### ${i + 1}. ${s.title}\n\n${s.body}`).join("\n\n"),
      `## ${c.takeawayTitle}`,
      t.takeaway,
      contact(),
    );
  }

  function securityBody() {
    return join(
      fmt(m.security.meta, { date: longDate(securityRelease.publishedAt) }),
      ...securitySections.map((section) =>
        join(
          `## ${section.title}`,
          section.introduction,
          list(section.changes.map((c) => `**${c.label}.** ${c.detail}`)),
          section.table &&
            join(
              `*${section.table.caption}*`,
              [`| ${section.table.columns.join(" | ")} |`, "| --- | --- |", ...section.table.rows.map((r) => `| ${r.join(" | ")} |`)].join("\n"),
            ),
          section.note && `*${section.note}*`,
        ),
      ),
      `*${m.security.disclaimer}*`,
    );
  }

  /* ---------- Registry ---------- */

  const P = m.pages;
  const pages: MarkdownPage[] = [
    { path: "/", title: P.home.title, description: P.home.description, body: homeBody },
    { path: "/sales", title: P.sales.title, description: P.sales.description, body: salesBody },
    { path: "/faq", title: P.faq.title, description: P.faq.description, body: faqBody },
    { path: "/pricing", title: P.pricing.title, description: d.pricing.meta.description, body: pricingBody },
    { path: "/features", title: P.features.title, description: P.features.description, body: featuresBody },
    { path: "/use-cases", title: P.useCases.title, description: P.useCases.description, body: useCasesBody },
    ...useCases.map((u) => ({ path: pathToUseCase(u.slug), title: u.title, description: u.description, body: () => caseBody(u) })),
    { path: STORIES_PATH, title: P.stories.title, description: P.stories.description, body: storiesBody },
    ...successStories.map((s) => ({ path: storyPath(s.slug), title: s.title, description: s.description, body: () => storyBody(s) })),
    { path: "/news", title: P.news.title, description: P.news.description, body: newsBody },
    ...tutorials.map((t) => ({ path: newsPath(t.slug), title: t.title, description: t.description, body: () => tutorialBody(t) })),
    { path: newsPath(securityRelease.slug), title: securityRelease.title, description: securityRelease.description, body: securityBody },
  ];
  const getPage = (path: string) => pages.find((page) => page.path === path);

  /* the full markdown document for one page */
  const render = (page: MarkdownPage) => `# ${page.title}\n\n> ${page.description}\n\n${fmt(m.source, { url: url(page.path) })}\n\n${page.body()}\n`;

  /* /llms.txt for this language: the short map (https://llmstxt.org) */
  function llmsTxt() {
    const L = m.llms;
    const link = (page: MarkdownPage) => `- ${mdLink(page.title, page.path)}: ${page.description}`;
    const byPrefix = (prefix: string) => pages.filter((p) => p.path.startsWith(prefix) && p.path !== prefix.replace(/\/$/, ""));
    const llmsHref = (l: Locale, file = "llms.txt") => `${SITE_URL}${localeInfo[l].prefix ? `/${localeInfo[l].prefix}` : ""}/${file}`;
    return (
      join(
        "# Checkgrow",
        `> ${fmt(L.intro, { from: euro(lowestMonthly) })}`,
        list(L.facts.map((fact) => fmt(fact, { homeMd: markdownUrl(lang, "/") }))),
        `## ${L.keyPagesTitle}`,
        ["/", "/pricing", "/sales", "/faq", "/features", "/use-cases", STORIES_PATH, "/news"].map((p) => link(getPage(p)!)).join("\n"),
        `## ${L.useCasesTitle}`,
        byPrefix("/use-cases/").map(link).join("\n"),
        `## ${L.successStoriesTitle}`,
        successStories.map((s) => link(getPage(storyPath(s.slug))!)).join("\n"),
        `## ${L.tutorialsTitle}`,
        [...tutorials.map((t) => newsPath(t.slug)), newsPath(securityRelease.slug)].map((p) => link(getPage(p)!)).join("\n"),
        `## ${L.languagesTitle}`,
        `${L.languagesIntro}\n\n${list(locales.filter((l) => l !== lang).map((l) => `[${localeInfo[l].name}](${llmsHref(l)}): ${SITE_URL}${markdownUrl(l, "/")}`))}`,
        `## ${L.optionalTitle}`,
        list([
          `[${L.fullContent}](${llmsHref(lang, "llms-full.txt")}): ${L.fullContentNote}`,
          `[${L.startFree}](${APP_SIGNUP_URL})`,
          `[${L.contactSales}](${contactSalesUrl})`,
          `[${L.sitemap}](${SITE_URL}/sitemap.xml)`,
        ]),
      ) + "\n"
    );
  }

  /* /llms-full.txt for this language: every page, in order, in one document */
  const llmsFull = () => pages.map(render).join("\n---\n\n");

  return { lang, pages, getPage, render, llmsTxt, llmsFull };
}

const sites = new Map<Locale, MarkdownSite>();
/* one markdown site per language, built once */
export function markdownSite(lang: Locale): MarkdownSite {
  if (!sites.has(lang)) sites.set(lang, build(lang));
  return sites.get(lang)!;
}
