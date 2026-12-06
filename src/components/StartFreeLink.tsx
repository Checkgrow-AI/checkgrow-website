"use client";

/* The "Start for free" call to action (lib/startFree.ts): a plain link to
   the app at ai.checkgrow.com that carries the visitor's campaign
   parameters. The server renders the bare URL; once the page runs, the
   href gains utm_* and ad click ids, and it is refreshed again on hover,
   focus and press, so a click, a middle-click, "open in new tab" and a
   copied link all keep the campaign.

   A click pushes start_free_click to the dataLayer with the CTA's place
   on the page (cta_location), so GTM can count sign-up intent per
   button. `note` adds the small "30-day free trial · No credit card"
   line underneath, for roomy placements such as the hero. */

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { readAttribution } from "@/lib/attribution";
import { APP_SIGNUP_URL, startFreeUrl } from "@/lib/startFree";
import { track } from "@/lib/track";
import { useT } from "@/i18n/client";

export function currentStartFreeUrl(): string {
  if (typeof window === "undefined") return APP_SIGNUP_URL;
  const { first, last } = readAttribution();
  return startFreeUrl(last ?? first, window.location.search);
}

export function StartFreeLink({
  location,
  className,
  children,
  note = false,
  noteClassName = "",
  onClick,
}: {
  /* where the button sits, for the dataLayer event (e.g. "hero", "nav") */
  location: string;
  className?: string;
  children?: ReactNode;
  note?: boolean;
  noteClassName?: string;
  onClick?: () => void;
}) {
  const t = useT("common").cta;
  const ref = useRef<HTMLAnchorElement>(null);
  const refresh = useCallback(() => {
    if (ref.current) ref.current.href = currentStartFreeUrl();
  }, []);
  useEffect(refresh, [refresh]);

  const link = (
    <a
      ref={ref}
      href={APP_SIGNUP_URL}
      data-cta="start-free"
      onMouseEnter={refresh}
      onFocus={refresh}
      onPointerDown={refresh}
      onClick={() => {
        refresh();
        track("start_free_click", { cta_location: location });
        onClick?.();
      }}
      className={className}
    >
      {children ?? t.startFree}
    </a>
  );
  if (!note) return link;
  return (
    <div className="flex flex-col items-start gap-2.5 max-sm:items-stretch">
      {link}
      <p className={`text-xs text-muted max-sm:text-center ${noteClassName}`}>{t.trialNote}</p>
    </div>
  );
}
