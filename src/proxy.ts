import { NextResponse, type NextRequest } from "next/server";
import { localeInfo, locales } from "@/i18n/config";
import { STORIES_PATH } from "@/lib/storyPaths";

/* Language routing (docs/i18n.md). Pages live under app/[lang]:

     /de/pricing, /fr/…, /pt-br/…  served as they are
     /pricing (English)             rewritten to /en/pricing internally;
                                    the visible URL never changes
     /en/…                          served as English; its canonical is the
                                    unprefixed URL. Deliberately no redirect:
                                    Next re-enters the proxy with internal
                                    /en/… paths (e.g. while rendering a 404)

   Every page request carries x-cg-lang, so app/global-not-found.tsx can
   answer in the visitor's language.

   The query string always travels unchanged (utm_*, click ids). No
   language detection, no redirect by browser language, no cookies.

   Markdown for AI assistants: a page requested with Accept: text/markdown
   is answered from /markdown (lib/markdown.ts), in its language.
   The ".md" URLs are rewritten in next.config.ts; they contain a dot, so
   this proxy never sees them. */

const PREFIXES = new Set(locales.map((l) => localeInfo[l].prefix).filter(Boolean));
const MARKDOWN_PAGES = /^\/(pricing|sales|faq|features|use-cases(\/[^/]+)?|news(\/[^/]+)?|growth-marketing-success-stories(\/[^/]+)?)?$/;
/* News in any language, for the old success-stories filter */
const NEWS_LISTING = /^(\/(?:pt-br|de|fr|hr))?\/news\/?$/;

const withLang = (request: NextRequest, segment: string) => {
  const headers = new Headers(request.headers);
  headers.set("x-cg-lang", segment);
  return { request: { headers } };
};

/* the page's language as an HTTP header too (Content-Language), for
   crawlers that read headers before markup */
const TAG_OF = new Map<string, string>([["en", "en"], ...locales.map((l) => [localeInfo[l].prefix, localeInfo[l].tag] as [string, string])]);
const withContentLanguage = (response: NextResponse, segment: string) => {
  response.headers.set("Content-Language", TAG_OF.get(segment) ?? "en");
  return response;
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  /* success stories left News (lib/storyPaths.ts): the old filter URL
     /news?category=success-stories moves permanently to the stories page,
     in the same language; every other query value (utm_*, click ids) stays */
  const news = pathname.match(NEWS_LISTING);
  if (news && url.searchParams.get("category") === "success-stories") {
    url.searchParams.delete("category");
    url.pathname = `${news[1] ?? ""}${STORIES_PATH}`;
    return NextResponse.redirect(url, 301);
  }

  const first = pathname.split("/")[1] ?? "";
  if (first === "en" || PREFIXES.has(first)) {
    /* a translated page asked for as markdown (AI assistants) */
    const rest = pathname.slice(first.length + 1) || "/";
    if (PREFIXES.has(first) && /text\/markdown/.test(request.headers.get("accept") ?? "") && MARKDOWN_PAGES.test(rest)) {
      url.pathname = `/markdown/${first}${rest === "/" ? "" : rest}`;
      return NextResponse.rewrite(url);
    }
    return withContentLanguage(NextResponse.next(withLang(request, first)), first);
  }
  /* a prefix typed in another case, e.g. /DE/pricing or /pt-BR */
  if (PREFIXES.has(first.toLowerCase())) {
    url.pathname = `/${first.toLowerCase()}${pathname.slice(first.length + 1)}`;
    return NextResponse.redirect(url, 308);
  }

  if (/text\/markdown/.test(request.headers.get("accept") ?? "") && MARKDOWN_PAGES.test(pathname)) {
    url.pathname = `/markdown${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return withContentLanguage(NextResponse.rewrite(url, withLang(request, "en")), "en");
}

export const config = {
  /* pages only: no API routes, build assets, markdown, or any file */
  matcher: ["/((?!api|_next|markdown|.*\\..*).*)"],
};
