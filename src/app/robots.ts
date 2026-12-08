import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/* Explicitly welcome the AI crawlers alongside classic search bots: being
   readable to LLMs is part of the distribution strategy, in every language
   (each has its own pages, markdown versions and /<prefix>/llms.txt). The
   API stays out of every index. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "bingbot",
  "meta-externalagent",
  "cohere-ai",
  "CCBot",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "Meta-ExternalFetcher",
  "GoogleOther",
  "Google-CloudVertexBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: "/api/",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
