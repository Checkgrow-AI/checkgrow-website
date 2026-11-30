import { markdownSite } from "@/lib/markdown";

/* The short markdown map of the site for AI assistants (llmstxt.org), in
   English; every language has its own at /<prefix>/llms.txt. */
export const dynamic = "force-static";

export function GET() {
  return new Response(markdownSite("en").llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Language": "en" } });
}
