import { Reveal } from "@/components/Reveal";
import { differentiators } from "@/lib/differentiators";
import { DifferenceVisual } from "@/components/sections/DifferenceVisuals";
import { getT } from "@/i18n/server";
import { StartFreeLink } from "@/components/StartFreeLink";

export function Difference() {
  const t = getT("home").difference;
  return (
    <section id="why-checkgrow" aria-labelledby="why-checkgrow-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className="text-label text-muted">{t.label}</p>
          <h2 id="why-checkgrow-title" className="text-h1 mt-6 text-balance">
            {t.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {t.body}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {differentiators(t.items).map((d, i) => (
            <Reveal key={d.id} delay={0.06 * i} className="h-full">
              <article className="flex h-full flex-col rounded-card bg-surface p-7 ring-1 ring-line">
                <p className="text-label text-accent">{d.label}</p>
                <div className="mt-5 flex min-h-10 items-center">
                  <DifferenceVisual id={d.id} badge={t.sovereigntyBadge} />
                </div>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-balance">{d.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{d.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <StartFreeLink
            location="why-checkgrow"
            className="inline-flex min-h-12 items-center rounded-full bg-foreground px-7 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent"
          />
          <a href="#pricing" className="text-sm text-muted transition-colors duration-200 hover:text-foreground">
            {t.compare} <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
