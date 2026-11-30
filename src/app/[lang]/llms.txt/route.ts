import { markdownSite } from "@/lib/markdown";
import { localeInfo, locales, segmentOf } from "@/i18n/config";
import { langOf } from "@/i18n/metadata";

/* /llms.txt in one language (/de/llms.txt, /fr/llms.txt...): the same as the English
   /llms.txt, built from that language's dictionary (lib/markdown.ts). */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((l) => ({ lang: segmentOf(l) }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/llms.txt">) {
  const lang = langOf((await params).lang);
  return new Response(markdownSite(lang).llmsTxt(), {
    // i18n-allow: HTTP header values, not copy
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Language": localeInfo[lang].tag },
  });
}
