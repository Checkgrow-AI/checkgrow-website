import { markdownSite } from "@/lib/markdown";
import { defaultLocale, localeInfo, locales, type Locale } from "@/i18n/config";

/* Markdown versions of the key pages, in every language. Public URLs are
   the page URL plus ".md" (/pricing.md, /de/pricing.md; /index.md and
   /de/index.md for the homepages) or any page requested with
   Accept: text/markdown; next.config.ts and src/proxy.ts route both here.
   Prerendered at build time. */
export const dynamicParams = false;

const prefixOf = (l: Locale) => localeInfo[l].prefix;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    markdownSite(lang).pages.flatMap((page) => {
      const segments = page.path === "/" ? [] : page.path.slice(1).split("/");
      if (!prefixOf(lang)) return [{ path: segments }];
      /* a translated homepage answers at /de/index.md and /de.md */
      return page.path === "/" ? [{ path: [prefixOf(lang), "index"] }, { path: [prefixOf(lang)] }] : [{ path: [prefixOf(lang), ...segments] }];
    }),
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/markdown/[[...path]]">) {
  const segments = [...((await params).path ?? [])];
  const lang = locales.find((l) => prefixOf(l) && prefixOf(l) === segments[0]) ?? defaultLocale;
  if (lang !== defaultLocale) segments.shift();
  if (segments.length === 1 && segments[0] === "index") segments.pop();
  const site = markdownSite(lang);
  const page = site.getPage(`/${segments.join("/")}`);
  if (!page) return new Response("Not found\n", { status: 404 });
  return new Response(site.render(page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": localeInfo[lang].tag,
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}
