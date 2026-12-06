"use client";

/* The small signs on the "Why Checkgrow" cards (Difference.tsx):

     growth-brain  three circles flipping between AI models (one brain,
                   any model)
     learning      three circles flipping between people (your team)
     self-host     an "AI Sovereignty" badge with the EU flag

   Every ~1.8 s one random circle turns over to something not on show.
   The first frame is fixed, so server and client render the same; the
   flipping starts on the client, only while the card is on screen, and
   never with reduced motion. The circles are decoration (aria-hidden):
   the card's text already says what they show. */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import type { DifferentiatorId } from "@/lib/differentiators";

const MODELS = [
  "/brand-icons/models/claude.svg",
  "/brand-icons/models/chatgpt.svg",
  "/brand-icons/models/gemini.svg",
  "/brand-icons/models/perplexity.svg",
  "/brand-icons/models/qwen.svg",
] as const;

const FACES = [1, 2, 3, 4, 5, 6].map((n) => `/people/faces/face-${n}.webp`);

const SLOTS = 3;
const FLIP_MS = 1800;

function FlipStack({ pool, kind }: { pool: readonly string[]; kind: "logo" | "face" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState<string[]>(() => pool.slice(0, SLOTS));

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => {
      setShown((current) => {
        const hidden = pool.filter((item) => !current.includes(item));
        if (!hidden.length) return current;
        const slot = Math.floor(Math.random() * SLOTS);
        const next = [...current];
        next[slot] = hidden[Math.floor(Math.random() * hidden.length)];
        return next;
      });
    }, FLIP_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduced, pool]);

  return (
    <div ref={ref} aria-hidden className="flex items-center" style={{ perspective: 400 }}>
      {shown.map((src, slot) => (
        <span
          key={slot}
          className={`relative block size-10 shrink-0 rounded-full ring-2 ring-surface ${slot > 0 ? "-ml-2.5" : ""}`}
          style={{ zIndex: SLOTS - slot }}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={src}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
              className={`absolute inset-0 flex items-center justify-center overflow-hidden rounded-full ${kind === "logo" ? "bg-white" : "bg-raised"}`}
              style={{ backfaceVisibility: "hidden" }}
            >
              {kind === "logo" ? (
                <Image src={src} alt="" width={22} height={22} className="size-5.5" unoptimized />
              ) : (
                <Image src={src} alt="" fill sizes="40px" className="object-cover" />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </div>
  );
}

export function DifferenceVisual({ id, badge }: { id: DifferentiatorId; badge: string }) {
  if (id === "growth-brain") return <FlipStack pool={MODELS} kind="logo" />;
  if (id === "learning") return <FlipStack pool={FACES} kind="face" />;
  return (
    <span className="inline-flex min-h-10 items-center gap-2 self-start rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-[#141414]">
      <Image src="/brand-icons/eu-flag.svg" alt="" width={24} height={24} className="size-6" unoptimized aria-hidden />
      {badge}
    </span>
  );
}
