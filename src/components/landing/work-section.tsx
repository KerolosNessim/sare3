"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/get-dictionary";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The template's work/case-study section. sare3 has no published case studies,
 * client names or years in the repo, so the same layout carries the five real
 * services from docs/BRAND.md instead. Filter counts are computed from the list.
 */
export function WorkSection({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("all");
  const items = dict.work.items;
  const count = (key: string) =>
    key === "all" ? items.length : items.filter((item) => item.group === key).length;
  const shown = active === "all" ? items : items.filter((item) => item.group === active);

  return (
    <section id="services" className="border-y border-olive/40 bg-surface/30">
      <div className="mx-auto max-w-site px-6 py-20 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold text-lime">{dict.work.eyebrow}</p>
          <h2 className="mt-3 font-display text-[34px] leading-[1.25] font-bold md:text-[42px]">
            {dict.work.title}
          </h2>
          <p className="mt-4 text-[15px] text-muted">{dict.work.body}</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {dict.work.filters.map((f) => {
            const on = f.key === active;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-[14px] font-semibold transition-colors ${
                  on
                    ? "border-lime bg-lime text-night"
                    : "border-olive text-ink/85 hover:border-lime/70 hover:text-lime"
                }`}
              >
                {f.label}
                <span className={`text-[12px] ${on ? "text-night/70" : "text-muted"}`}>
                  {count(f.key)}
                </span>
              </button>
            );
          })}
        </div>

        <div id="work" className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((item) => (
              <motion.a
                key={item.title}
                href="#contact"
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.26, ease }}
                className="group flex flex-col justify-between rounded-card border border-olive/60 bg-night p-6 transition-colors hover:border-lime/60"
              >
                <div>
                  <p className="flex items-center gap-2 text-[12px] font-semibold text-muted">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />
                    {item.tag}
                  </p>
                  <h3 className="mt-4 text-[21px] font-bold">{item.title}</h3>
                  <p className="mt-2 text-[14px] text-muted">{item.body}</p>
                </div>
                <span
                  aria-hidden
                  className="mt-8 flex h-11 w-11 shrink-0 self-start aspect-square items-center justify-center rounded-full border border-olive text-ink transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-night"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:rotate-180">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
