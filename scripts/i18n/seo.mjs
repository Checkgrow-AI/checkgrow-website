/* SEO and GEO audit, every page in every language (docs/i18n.md).

     node scripts/i18n/seo.mjs <baseUrl> [--site=https://checkgrow.com]

   Reads <baseUrl>/sitemap.xml, fetches every page (no browser) and checks:

   errors (exit 1)
     status 200 · <html lang> matches the language · one <title> · a meta
     description · a self-referencing absolute canonical · hreflang for
     every language plus x-default, all reciprocal · og:locale matches ·
     og:url equals the canonical · exactly one non-empty <h1> · JSON-LD
     parses and its inLanguage matches · not noindex · a markdown version
     (rel=alternate type=text/markdown) that answers 200 · no duplicate
     titles or descriptions within a language · the sitemap's alternates
     equal the page's · every language has robots-allowed llms.txt whose
     links answer 200
   warnings
     title over 65 or under 15 characters · description over 170 or under
     70 · images without alt

   --site is the canonical origin used in absolute URLs (production), so a
   local server can be audited: its URLs are mapped back to <baseUrl>. */

const base = process.argv[2];
const site = (process.argv.find((a) => a.startsWith("--site=")) ?? "--site=https://checkgrow.com").slice(7);
if (!base) {
  console.error("usage: seo.mjs <baseUrl> [--site=https://checkgrow.com]");
  process.exit(1);
}

const LOCALES = { "": { tag: "en", og: "en_GB", inLanguage: ["en-GB", "en"] }, "pt-br": { tag: "pt-BR", og: "pt_BR" }, de: { tag: "de", og: "de_DE" }, fr: { tag: "fr", og: "fr_FR" }, hr: { tag: "hr", og: "hr_HR" } };
const TAGS = Object.values(LOCALES).map((l) => l.tag).concat("x-default");
const local = (u) => u.replace(site, base);
const prefixOf = (path) => (path.match(/^\/(pt-br|de|fr|hr)(\/|$)/) ?? [])[1] ?? "";

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}  ${msg}`);
const warn = (where, msg) => warnings.push(`${where}  ${msg}`);

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i")) ?? [])[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function get(url) {
  const res = await fetch(url, { redirect: "manual", headers: { "User-Agent": "checkgrow-seo-audit" } });
  return { status: res.status, type: res.headers.get("content-type") ?? "", text: res.status === 200 ? await res.text() : "" };
}

/* ---------- sitemap ---------- */
const sitemapXml = (await get(`${base}/sitemap.xml`)).text;
const entries = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: (m[1].match(/<loc>([^<]+)<\/loc>/) ?? [])[1],
  alternates: Object.fromEntries([...m[1].matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((a) => [a[1], a[2]])),
}));
if (!entries.length) err("sitemap.xml", "no URLs");

/* ---------- pages ---------- */
const pages = new Map();
const queue = [...entries];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const e = queue.shift();
      const path = new URL(e.loc).pathname;
      const r = await get(local(e.loc));
      const h = r.text;
      const head = h.split("</head>")[0] ?? "";
      const links = [...head.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
      const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
      const meta = (key, val) => metas.find((t) => attr(t, key) === val);
      pages.set(e.loc, {
        path,
        status: r.status,
        lang: (h.match(/<html[^>]*\slang="([^"]+)"/) ?? [])[1],
        titles: [...head.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1])),
        description: decode(attr(meta("name", "description") ?? "", "content") ?? ""),
        robots: attr(meta("name", "robots") ?? "", "content") ?? "",
        canonical: attr(links.find((l) => attr(l, "rel") === "canonical") ?? "", "href"),
        hreflang: Object.fromEntries(links.filter((l) => attr(l, "rel") === "alternate" && /hreflang/i.test(l)).map((l) => [attr(l, "hrefLang") ?? attr(l, "hreflang"), attr(l, "href")])),
        markdown: attr(links.find((l) => attr(l, "type") === "text/markdown") ?? "", "href"),
        ogLocale: attr(meta("property", "og:locale") ?? "", "content"),
        ogUrl: attr(meta("property", "og:url") ?? "", "content"),
        h1: [...h.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, "")).trim()),
        jsonLd: [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
        imgsNoAlt: [...h.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\salt="/.test(m[0])).length,
        sitemapAlternates: e.alternates,
      });
    }
  }),
);

const markdownChecks = [];
for (const [loc, p] of pages) {
  const where = p.path;
  const L = LOCALES[prefixOf(p.path)];
  if (p.status !== 200) { err(where, `HTTP ${p.status}`); continue; }
  if (p.lang !== L.tag) err(where, `<html lang="${p.lang}">, expected ${L.tag}`);
  if (p.titles.length !== 1) err(where, `${p.titles.length} <title> elements`);
  const title = p.titles[0] ?? "";
  if (title.length > 65 || title.length < 15) warn(where, `title is ${title.length} characters: "${title.slice(0, 80)}"`);
  if (!p.description) err(where, "no meta description");
  else if (p.description.length > 170 || p.description.length < 70) warn(where, `description is ${p.description.length} characters`);
  if (/noindex/i.test(p.robots)) err(where, `robots meta "${p.robots}"`);
  if (p.canonical !== loc) err(where, `canonical ${p.canonical ?? "missing"}, expected ${loc}`);
  if (p.ogUrl !== loc) err(where, `og:url ${p.ogUrl ?? "missing"}, expected ${loc}`);
  if (p.ogLocale !== L.og) err(where, `og:locale ${p.ogLocale}, expected ${L.og}`);
  for (const t of TAGS) {
    if (!p.hreflang[t]) err(where, `hreflang ${t} missing`);
    else if (!p.hreflang[t].startsWith(site)) err(where, `hreflang ${t} is not absolute: ${p.hreflang[t]}`);
  }
  if (p.hreflang[L.tag] && p.hreflang[L.tag] !== loc) err(where, `hreflang ${L.tag} points to ${p.hreflang[L.tag]}, not this page`);
  for (const [t, href] of Object.entries(p.hreflang)) {
    if (t === "x-default") continue;
    const other = pages.get(href);
    if (!other) err(where, `hreflang ${t} → ${href} is not in the sitemap`);
    else if (other.hreflang[L.tag] !== loc) err(where, `hreflang ${t} → ${href} does not link back (reciprocity)`);
  }
  if (JSON.stringify(Object.entries(p.sitemapAlternates).sort()) !== JSON.stringify(Object.entries(p.hreflang).sort())) err(where, "sitemap alternates differ from the page's hreflang");
  if (p.h1.length !== 1 || !p.h1[0]) err(where, `${p.h1.length} <h1> elements${p.h1.length === 1 ? " (empty)" : ""}`);
  for (const raw of p.jsonLd) {
    let data;
    try { data = JSON.parse(raw); } catch { err(where, "JSON-LD does not parse"); continue; }
    const langs = [];
    (function walk(o) { if (o && typeof o === "object") { if (typeof o.inLanguage === "string" && o["@type"] !== "VideoObject") langs.push(o.inLanguage); Object.values(o).forEach(walk); } })(data);
    for (const v of langs) if (!(L.inLanguage ?? [L.tag]).includes(v)) err(where, `JSON-LD inLanguage "${v}", expected ${L.tag}`);
  }
  if (p.imgsNoAlt) warn(where, `${p.imgsNoAlt} <img> without alt`);
  /* every content page has a markdown version; the booking form does not */
  if (!p.markdown && !/\/book-a-demo$/.test(p.path)) err(where, "no markdown alternate (rel=alternate type=text/markdown)");
  else if (p.markdown) markdownChecks.push([where, p.markdown]);
}

/* duplicates within a language */
for (const prefix of Object.keys(LOCALES)) {
  const inLang = [...pages.values()].filter((p) => prefixOf(p.path) === prefix && p.status === 200);
  for (const key of ["titles", "description"]) {
    const seen = new Map();
    for (const p of inLang) {
      const v = key === "titles" ? p.titles[0] : p.description;
      if (!v) continue;
      if (seen.has(v)) err(p.path, `duplicate ${key === "titles" ? "title" : "description"} with ${seen.get(v)}`);
      else seen.set(v, p.path);
    }
  }
}

/* markdown versions answer */
await Promise.all(markdownChecks.map(async ([where, href]) => {
  const r = await get(local(href));
  if (r.status !== 200 || !/markdown/.test(r.type)) err(where, `markdown ${href} → HTTP ${r.status} ${r.type}`);
}));

/* robots.txt and llms.txt per language */
const robots = (await get(`${base}/robots.txt`)).text;
if (!/Sitemap:\s*\S+\/sitemap\.xml/i.test(robots)) err("robots.txt", "no Sitemap line");
if (/Disallow:\s*\/\s*$/m.test(robots)) err("robots.txt", "disallows everything for some agent");
for (const prefix of Object.keys(LOCALES)) {
  const path = `${prefix ? `/${prefix}` : ""}/llms.txt`;
  const r = await get(`${base}${path}`);
  if (r.status !== 200) { err(path, `HTTP ${r.status}`); continue; }
  const links = [...new Set([...r.text.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]).filter((u) => u.startsWith(site)))];
  await Promise.all(links.map(async (u) => {
    const x = await get(local(u));
    if (x.status !== 200) err(path, `link ${u} → HTTP ${x.status}`);
  }));
}

console.log(`${pages.size} pages in ${Object.keys(LOCALES).length} languages audited.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings.slice(0, 80)) console.log(`  ⚠ ${w}`);
  if (warnings.length > 80) console.log(`  … and ${warnings.length - 80} more`);
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  for (const e of errors.slice(0, 120)) console.log(`  ✗ ${e}`);
  process.exit(1);
}
console.log("\nSEO/GEO audit passed.");
