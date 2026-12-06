import type { NextConfig } from "next";
import { contentSecurityPolicy } from "./src/lib/contentSecurityPolicy";
import { stories } from "./src/i18n/dictionaries/en/stories";
import { STORIES_PATH } from "./src/lib/storyPaths";

/* success stories moved out of News on 5 December 2026: every old story
   URL, in every language and as markdown, redirects permanently (the query
   string, with utm_* and click ids, travels; Next keeps it) */
const STORY_SLUGS = stories.items.map((story) => story.slug.replace(/[^a-z0-9-]/g, "")).join("|");
const LANG_PREFIXES = "pt-br|de|fr|hr";

const isProd = process.env.NODE_ENV === "production";

/* CSP only ships in production so dev HMR keeps working. Verify tracking
   against a production build: a tag firing is not proof its SDK or beacon
   passed CSP. Vendor allowlists live in one regression-tested module. */

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  ...(isProd ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
];

const nextConfig: NextConfig = {
  /* self-contained server bundle for the Docker deploy */
  output: "standalone",
  poweredByHeader: false,

  /* the root layout sits under app/[lang], so the 404 is
     app/global-not-found.tsx (docs: file-conventions/not-found) */
  experimental: { globalNotFound: true },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  /* Markdown for AI assistants (src/lib/markdown.ts): every key page at
     its URL plus ".md" (/index.md for the homepage). Requests that ask for
     markdown with Accept: text/markdown are routed in src/proxy.ts, which
     runs before these rewrites and owns the page URLs (language routing). */
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/index.md", destination: "/markdown" },
        { source: "/:path(.+)\\.md", destination: "/markdown/:path" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },

  /* one canonical host: www collapses onto the apex */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.checkgrow.com" }],
        destination: "https://checkgrow.com/:path*",
        permanent: true,
      },
      { source: `/news/:slug(${STORY_SLUGS})`, destination: `${STORIES_PATH}/:slug`, permanent: true },
      { source: `/:lang(${LANG_PREFIXES})/news/:slug(${STORY_SLUGS})`, destination: `/:lang${STORIES_PATH}/:slug`, permanent: true },
      { source: `/news/:file((?:${STORY_SLUGS})\\.md)`, destination: `${STORIES_PATH}/:file`, permanent: true },
      { source: `/:lang(${LANG_PREFIXES})/news/:file((?:${STORY_SLUGS})\\.md)`, destination: `/:lang${STORIES_PATH}/:file`, permanent: true },
      { source: "/tutorials", destination: "/news", permanent: true },
      // Only article routes redirect; /tutorials/<slug>/<asset> media URLs stay intact.
      { source: "/tutorials/:slug", destination: "/news/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
