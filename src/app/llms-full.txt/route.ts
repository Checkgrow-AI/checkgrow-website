import { markdownSite } from "@/lib/markdown";

/* Every page in markdown, in one file, in English; every language has its
   own at /<prefix>/llms-full.txt. */
export const dynamic = "force-static";

export function GET() {
  return new Response(markdownSite("en").llmsFull(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Language": "en" } });
}
