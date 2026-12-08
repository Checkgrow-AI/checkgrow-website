/* Production CSP: keep the existing protections, but permit the vendors
   actually configured in GTM-WZ5LH56L. CSP permission is NOT user consent;
   the CMP and GTM consent gates must still control when tags execute.

   Google requirements: https://developers.google.com/tag-platform/security/guides/csp
   Regional host list: https://www.google.com/supported_domains (2026-11-04).
   CSP cannot express google.<TLD>. Host-only sources inherit HTTPS from the
   production page and keep the header below common proxy buffer limits.
   These regional hosts are permitted for beacons only, never for scripts. */
export const googleMeasurementHosts = [
  "www.google.com", "www.google.ad", "www.google.ae", "www.google.com.af", "www.google.com.ag", "www.google.al",
  "www.google.am", "www.google.co.ao", "www.google.com.ar", "www.google.as", "www.google.at", "www.google.com.au",
  "www.google.az", "www.google.ba", "www.google.com.bd", "www.google.be", "www.google.bf", "www.google.bg",
  "www.google.com.bh", "www.google.bi", "www.google.bj", "www.google.com.bn", "www.google.com.bo", "www.google.com.br",
  "www.google.bs", "www.google.bt", "www.google.co.bw", "www.google.by", "www.google.com.bz", "www.google.ca",
  "www.google.cd", "www.google.cf", "www.google.cg", "www.google.ch", "www.google.ci", "www.google.co.ck",
  "www.google.cl", "www.google.cm", "www.google.cn", "www.google.com.co", "www.google.co.cr", "www.google.com.cu",
  "www.google.cv", "www.google.com.cy", "www.google.cz", "www.google.de", "www.google.dj", "www.google.dk",
  "www.google.dm", "www.google.com.do", "www.google.dz", "www.google.com.ec", "www.google.ee", "www.google.com.eg",
  "www.google.es", "www.google.com.et", "www.google.fi", "www.google.com.fj", "www.google.fm", "www.google.fr",
  "www.google.ga", "www.google.ge", "www.google.gg", "www.google.com.gh", "www.google.com.gi", "www.google.gl",
  "www.google.gm", "www.google.gr", "www.google.com.gt", "www.google.gy", "www.google.com.hk", "www.google.hn",
  "www.google.hr", "www.google.ht", "www.google.hu", "www.google.co.id", "www.google.ie", "www.google.co.il",
  "www.google.im", "www.google.co.in", "www.google.iq", "www.google.is", "www.google.it", "www.google.je",
  "www.google.com.jm", "www.google.jo", "www.google.co.jp", "www.google.co.ke", "www.google.com.kh", "www.google.ki",
  "www.google.kg", "www.google.co.kr", "www.google.com.kw", "www.google.kz", "www.google.la", "www.google.com.lb",
  "www.google.li", "www.google.lk", "www.google.co.ls", "www.google.lt", "www.google.lu", "www.google.lv",
  "www.google.com.ly", "www.google.co.ma", "www.google.md", "www.google.me", "www.google.mg", "www.google.mk",
  "www.google.ml", "www.google.com.mm", "www.google.mn", "www.google.com.mt", "www.google.mu", "www.google.mv",
  "www.google.mw", "www.google.com.mx", "www.google.com.my", "www.google.co.mz", "www.google.com.na", "www.google.com.ng",
  "www.google.com.ni", "www.google.ne", "www.google.nl", "www.google.no", "www.google.com.np", "www.google.nr",
  "www.google.nu", "www.google.co.nz", "www.google.com.om", "www.google.com.pa", "www.google.com.pe", "www.google.com.pg",
  "www.google.com.ph", "www.google.com.pk", "www.google.pl", "www.google.pn", "www.google.com.pr", "www.google.ps",
  "www.google.pt", "www.google.com.py", "www.google.com.qa", "www.google.ro", "www.google.ru", "www.google.rw",
  "www.google.com.sa", "www.google.com.sb", "www.google.sc", "www.google.se", "www.google.com.sg", "www.google.sh",
  "www.google.si", "www.google.sk", "www.google.com.sl", "www.google.sn", "www.google.so", "www.google.sm",
  "www.google.sr", "www.google.st", "www.google.com.sv", "www.google.td", "www.google.tg", "www.google.co.th",
  "www.google.com.tj", "www.google.tl", "www.google.tm", "www.google.tn", "www.google.to", "www.google.com.tr",
  "www.google.tt", "www.google.com.tw", "www.google.co.tz", "www.google.com.ua", "www.google.co.ug", "www.google.co.uk",
  "www.google.com.uy", "www.google.co.uz", "www.google.com.vc", "www.google.co.ve", "www.google.co.vi", "www.google.com.vn",
  "www.google.vu", "www.google.ws", "www.google.rs", "www.google.co.za", "www.google.co.zm", "www.google.co.zw",
  "www.google.cat",
] as const;

const googleBeacons = [
  ...googleMeasurementHosts,
  "https://www.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://stats.g.doubleclick.net",
  "https://ad.doubleclick.net",
  "https://pagead2.googlesyndication.com",
];

/* GTM Preview mode (Tag Assistant): the debugger script, its badge styles,
   icon font and images. Without them the badge renders unstyled and the
   connection to the Tag Assistant window times out. Google-owned hosts;
   the site's own fonts stay self-hosted. Source: the CSP guide above,
   "Preview Mode". */
const gtmPreview = {
  script: ["https://tagmanager.google.com"],
  style: ["https://www.googletagmanager.com", "https://tagmanager.google.com", "https://fonts.googleapis.com"],
  img: ["https://ssl.gstatic.com", "https://www.gstatic.com"],
  font: ["https://fonts.gstatic.com", "data:"],
};

const socialBeacons = [
  "https://www.facebook.com",
  "https://px.ads.linkedin.com",
  "https://dc.ads.linkedin.com",
  "https://www.linkedin.com",
];

export const contentSecurityPolicy = Object.entries({
  "default-src": ["'self'"],
  "script-src": [
    "'self'", "'unsafe-inline'",
    "https://*.usercentrics.eu",
    "https://www.googletagmanager.com",
    "https://www.googleadservices.com",
    "https://www.google.com",
    "https://googleads.g.doubleclick.net",
    "https://connect.facebook.net",
    "https://snap.licdn.com",
    ...gtmPreview.script,
  ],
  "style-src": ["'self'", "'unsafe-inline'", ...gtmPreview.style],
  "img-src": [
    "'self'", "data:", "blob:",
    "https://*.usercentrics.eu",
    "https://*.google-analytics.com",
    "https://www.googletagmanager.com",
    ...gtmPreview.img,
    ...googleBeacons, ...socialBeacons,
  ],
  "font-src": ["'self'", "https://*.usercentrics.eu", ...gtmPreview.font],
  "media-src": ["'self'"],
  "connect-src": [
    "'self'",
    "https://*.usercentrics.eu",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://www.googletagmanager.com",
    "https://connect.facebook.net",
    ...googleBeacons, ...socialBeacons,
  ],
  // CMP, Google conversion frames, and Meta's larger-event POST fallback.
  "frame-src": ["'self'", "https://web.cmp.usercentrics.eu", "https://www.googletagmanager.com", "https://www.facebook.com/tr/"],
  "object-src": ["'none'"],
  "frame-ancestors": ["'none'"],
  "base-uri": ["'self'"],
  // Meta can POST to a hidden frame instead of using an image beacon.
  // Permit only that tracking path, not arbitrary external form targets.
  "form-action": ["'self'", "https://www.facebook.com/tr/"],
  "upgrade-insecure-requests": [],
}).map(([directive, sources]) => [directive, ...new Set(sources)].join(" ")).join("; ");
