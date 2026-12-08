/* The shift, as a static grid (light-sections test): every vertical of
   the platform as an outlined card, icon · name · one line, then the
   Start for free call to action. Copy: home.shift (label, title) and
   home.verticals (body, items keyed by the ids below). */

import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { StartFreeLink } from "@/components/StartFreeLink";
import { getT } from "@/i18n/server";

export const VERTICALS = [
  "integrations", "projects", "calendar", "campaigns", "social", "content",
  "website", "sales", "outreach", "competitors", "insights", "chat",
] as const;

/* line icons, 24 × 24, drawn with currentColor */
const ICONS: Record<(typeof VERTICALS)[number], ReactNode> = {
  integrations: <><path d="M9 7V3M15 7V3" /><path d="M7 7h10v4a5 5 0 0 1-10 0V7Z" /><path d="M12 16v5" /></>,
  projects: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M15 4v16" /><path d="M5.5 8h1.5M11 8h2M11 11h2M17 8h1.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" /></>,
  campaigns: <><path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1Z" /><path d="M18 9a4 4 0 0 1 0 6" /><path d="M8 14l1 5h2.5" /></>,
  social: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /></>,
  content: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>,
  website: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  sales: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  outreach: <><path d="M21 3 10 14" /><path d="M21 3l-6.5 18-4.5-7-7-4.5L21 3Z" /></>,
  competitors: <><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="3" /></>,
  insights: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  chat: <><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10Z" /><path d="M12 7.5l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9.9-1.9Z" /></>,
};

export function VerticalsGrid() {
  const shift = getT("home").shift;
  const t = getT("home").verticals;
  return (
    <section id="the-shift" aria-labelledby="shift-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-label text-muted">{shift.label}</p>
          <h2 id="shift-title" className="text-h1 mt-6 text-balance">
            {shift.title.first}<br />{shift.title.second}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.body}</p>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {VERTICALS.map((id, i) => (
            <li key={id}>
              <Reveal delay={0.03 * (i % 4)} className="h-full">
                <article className="flex h-full flex-col rounded-card p-6 ring-1 ring-line transition-colors duration-200 hover:ring-control-line">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-foreground">
                    {ICONS[id]}
                  </svg>
                  <h3 className="mt-6 text-xl leading-snug">{t.items[id].title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.items[id].description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <StartFreeLink
            location="verticals"
            className="inline-flex min-h-12 items-center rounded-full bg-foreground px-8 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
