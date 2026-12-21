"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import type { LandingContent } from "@/content/landing";

const ease = [0.22, 1, 0.36, 1] as const;

export function WorkSection({ content }: { content: LandingContent }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("all");
  const work = content.work;
  const shown = active === "all" ? work.items : work.items.filter((i) => i.group === active);

  return (
    <section id="services" className="border-y border-olive/40 bg-surface/30">
      <div className="mx-auto max-w-site px-6 py-20 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold text-lime-ink">{work.eyebrow}</p>
          <h2 className="mt-3 font-display text-[34px] leading-[1.25] font-bold md:text-[42px]">
            {work.title}
          </h2>
        </Reveal>

        <div className="mt-9 flex flex-wrap justify-center gap-2">
          {work.filters.map((f) => {
            const on = f.key === active;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-[14px] font-semibold transition-colors ${
                  on
                    ? "border-lime bg-lime text-on-lime"
                    : "border-olive text-ink/85 hover:border-lime/70 hover:text-lime-ink"
                }`}
              >
                {f.label}
                <span className={`text-[12px] ${on ? "text-on-lime/70" : "text-muted"}`}>{f.count}</span>
              </button>
            );
          })}
        </div>

        <div id="work" className="mt-12 grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <div className="dot-grid relative flex aspect-square w-full items-center justify-center rounded-full border border-olive bg-night">
              <a
                href="#contact"
                className="rounded-pill bg-lime px-5 py-2.5 text-[14px] font-bold text-on-lime transition-colors hover:bg-lime-hover"
              >
                {work.thumb.label}
              </a>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((item, i) => (
                <motion.a
                  key={`${item.client}-${item.year}-${i}`}
                  href="#contact"
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.26, ease }}
                  className="group flex flex-col overflow-hidden rounded-card border border-olive/60 bg-night transition-colors hover:border-lime/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-[12px] font-semibold text-muted">
                      <span>{item.client}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="mt-3 text-[19px] font-bold">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-muted">{item.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-pill border border-olive/70 px-2.5 py-1 text-[12px] font-semibold text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <span
                      aria-hidden
                      className="mt-5 flex h-10 w-10 shrink-0 self-start items-center justify-center rounded-full border border-olive text-ink transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-on-lime"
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
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
