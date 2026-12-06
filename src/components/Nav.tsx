"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStableVh } from "@/lib/useStableVh";
import { LocalLink as Link, useLocalePath, useT } from "@/i18n/client";
import { LanguageSelector } from "@/components/LanguageSelector";
import { StartFreeLink } from "@/components/StartFreeLink";
import { STORIES_PATH } from "@/lib/storyPaths";

/* page links keep a homepage section (sectionId) for the scroll progress
   line, so on the homepage each one still fills while its section scrolls */
const links = [
  { href: "#platform", key: "platform" },
  { href: "#solution", key: "solution" },
  { href: STORIES_PATH, key: "stories", sectionId: "stories" },
  { href: "/features", key: "features", sectionId: "use-cases" },
  { href: "/pricing", key: "pricing", sectionId: "pricing" },
] as const;

/* overLight: the header stays transparent so the hero light can reach the
   top of the window; the scrolled pill keeps its own glass background */
export function Nav({ homePage = true, overLight = false }: { homePage?: boolean; overLight?: boolean }) {
  /* English pages are served from /en internally (src/proxy.ts); compare
     against the visible, unprefixed path */
  const pathname = usePathname().replace(/^\/en(?=\/|$)/, "") || "/";
  const common = useT("common");
  const t = common.nav;
  const lp = useLocalePath();
  /* a section page is current on its own URL and on its articles */
  const isCurrent = (href: string) => href.startsWith("/") && (pathname === lp(href) || pathname.startsWith(`${lp(href)}/`));
  const linkHref = (href: string) => !homePage && href.startsWith("#") ? `/${href}` : href;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { vhRef: stableVhRef } = useStableVh();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, []);

  /* each desktop link carries a purple line that fills while the user
     scrolls through its section (a link's range runs to the next link's
     section, so the page always maps onto exactly one filling line) */
  useEffect(() => {
    if (!homePage) return;
    const ids = links.map((l) => ("sectionId" in l ? l.sectionId : l.href.slice(1)) as string).concat("waitlist");
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const probe =
        window.scrollY + (stableVhRef.current || window.innerHeight) * 0.5;
      for (let i = 0; i < links.length; i++) {
        const el = progressRefs.current[i];
        const sec = document.getElementById(ids[i]);
        const next = document.getElementById(ids[i + 1]);
        if (!el || !sec) continue;
        const top = sec.offsetTop;
        const end = next ? next.offsetTop : top + sec.offsetHeight;
        const p = Math.min(1, Math.max(0, (probe - top) / Math.max(1, end - top)));
        el.style.transform = `scaleX(${p})`;
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [homePage, stableVhRef]);

  /* scrolled: the bar compresses into a floating glassy pill; back at the
     top it relaxes into the plain full-width header. The mobile dropdown
     keeps the relaxed form so its panel can attach cleanly. */
  const pill = scrolled && !open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${overLight && !open ? "bg-transparent" : "bg-canvas"}`}>
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${
          pill
            ? "mt-3 w-[calc(100%-24px)] max-w-5xl rounded-full bg-surface/90 shadow-soft ring-1 ring-line backdrop-blur-xl"
            : "mt-0 w-full max-w-full rounded-none bg-transparent ring-0" +
              (open ? " bg-canvas" : "")
        }`}
      >
        <nav
          className={`flex items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${
            pill ? "h-13 px-5 sm:px-6" : "wrap h-16"
          }`}
        >
        <Link
          href={homePage ? "/" : "/#top"}
          aria-label={t.homeLabel}
          className="shrink-0"
          onClick={(e) => {
            if (!homePage) return;
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Image
            src="/brand/logos/wordmark-light.svg"
            alt="Checkgrow"
            width={152}
            height={27}
            priority
            className={`w-auto transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${
              pill ? "h-5.5" : "h-6.5"
            }`}
          />
        </Link>
        <div
          className={`hidden items-center transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] lg:flex ${
            pill ? "gap-6" : "gap-8"
          }`}
        >
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={linkHref(l.href)}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className="relative whitespace-nowrap text-sm text-muted transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground"
            >
              {t.links[l.key]}
              <span
                aria-hidden
                ref={(el) => {
                  progressRefs.current[i] = el;
                }}
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-[#6373FF]"
                style={{ transform: isCurrent(l.href) ? "scaleX(1)" : "scaleX(0)" }}
              />
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelector compact={pill} />
          <Link
            href="/book-a-demo"
            aria-current={isCurrent("/book-a-demo") ? "page" : undefined}
            className="hidden min-h-11 shrink-0 items-center whitespace-nowrap px-1 text-sm text-muted transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground xl:inline-flex"
          >
            {common.cta.contactSales}
          </Link>
          <StartFreeLink
            location="nav"
            className={`hidden shrink-0 items-center whitespace-nowrap rounded-full border border-[#6373FF] bg-transparent text-sm font-medium text-accent transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-brand-strong hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6373FF] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:inline-flex ${
              pill ? "min-h-11 px-5" : "min-h-11 px-6"
            }`}
          />
          <button
            type="button"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-md lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-foreground transition-transform duration-200 ${open ? "top-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 bg-foreground transition-transform duration-200 ${open ? "bottom-1 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
        </nav>
      </div>
      {open && (
        <div className="border-t border-line bg-canvas px-6 pb-6 pt-4 lg:hidden">
          <StartFreeLink
            location="nav-menu"
            onClick={() => setOpen(false)}
            className="mb-4 flex min-h-12 items-center justify-center rounded-full border border-[#6373FF] bg-transparent text-sm font-medium text-accent transition-colors duration-200 hover:bg-brand-strong hover:text-white active:bg-brand-strong active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6373FF] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          />
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={linkHref(l.href)}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-line text-base text-foreground aria-[current=page]:text-accent"
              >
                {t.links[l.key]}
              </Link>
            ))}
            <Link
              href="/book-a-demo"
              aria-current={isCurrent("/book-a-demo") ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-line text-base text-foreground aria-[current=page]:text-accent"
            >
              {common.cta.contactSales}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
