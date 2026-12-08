"use client";

/* The first light space after the hero (light-sections test): the screen
   the hero's light takeover leaves behind holds one centred phrase,
   "Welcome to Checkgrow"; a little more scroll and it gives way to the
   second, the product in one line. A tall block with a pinned centre;
   both phrases are scroll-driven, so scrolling back plays them back. */

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useT } from "@/i18n/client";

export function LightWelcome() {
  const t = useT("home").hero.welcome;
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  /* 0 when the block enters at the bottom, 1 when its end leaves the pin */
  // i18n-allow: scroll offsets, not copy
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  /* computed in JS (function transforms): motion would otherwise hand
     opacity to a native scroll timeline, which misreads this page's
     scroller and leaves the phrases invisible */
  const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  const move = reduced ? 0 : 28;
  const firstOpacity = useTransform(p, (v) => ramp(v, 0.12, 0.34) * (1 - ramp(v, 0.58, 0.68)));
  const firstY = useTransform(p, (v) => (1 - ramp(v, 0.12, 0.34)) * move - ramp(v, 0.58, 0.68) * move);
  const secondOpacity = useTransform(p, (v) => ramp(v, 0.66, 0.8));
  const secondY = useTransform(p, (v) => (1 - ramp(v, 0.66, 0.8)) * move);
  return (
    /* the pinned stage is 40% of the screen, centred, so when it lets go
       the logos follow close below the last phrase */
    <div ref={ref} className="light-welcome relative h-[190vh]">
      <div className="sticky top-[30svh] grid h-[40svh] place-items-center px-6 text-center">
        <motion.h2 style={{ opacity: firstOpacity, y: firstY }} className="text-display col-start-1 row-start-1 text-balance">
          {t.title}
        </motion.h2>
        <motion.p style={{ opacity: secondOpacity, y: secondY }} className="text-h1 col-start-1 row-start-1 mx-auto max-w-4xl text-balance">
          {t.line}
        </motion.p>
      </div>
    </div>
  );
}
