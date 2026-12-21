"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import type { LandingContent } from "@/content/landing";

const ease = [0.22, 1, 0.36, 1] as const;

export function ValueBand({ content }: { content: LandingContent }) {
  const reduce = useReducedMotion();
  const value = content.value;

  return (
    <section id="how" className="mx-auto max-w-site px-6 py-20 md:py-24">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <Reveal>
          <h2 className="max-w-xl font-display text-[34px] leading-[1.25] font-bold md:text-[42px]">
            {value.title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-md text-[15px] text-muted md:ms-auto">{value.body}</p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="dot-grid flex h-full min-h-[260px] flex-col justify-between rounded-card bg-ink p-7 text-night">
            <p className="text-[13px] font-semibold tracking-wide text-on-lime/60">{value.panel.label}</p>
            <div className="flex items-center justify-between gap-6">
              <p className="font-display text-[26px] leading-tight font-bold">{value.panel.cta}</p>
              <button
                type="button"
                aria-label={value.panel.cta}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-lime text-on-lime transition-colors hover:bg-lime-hover"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5 rtl:rotate-180">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
            <div className="relative mt-6 h-1.5 w-full rounded-pill bg-night/15">
              <motion.div
                className="h-full rounded-pill bg-lime"
                initial={reduce ? undefined : { width: "10%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={reduce ? undefined : { duration: 1.4, ease }}
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="flex h-full min-h-[260px] flex-col justify-between rounded-card border border-olive/60 bg-surface p-7">
            <div>
              <p dir="ltr" className="text-[42px] font-bold whitespace-nowrap text-lime-ink">{value.stat.value}</p>
              <p className="mt-1 text-[14px] text-muted">{value.stat.label}</p>
            </div>
            <div className="mt-8 flex items-center gap-2">
              {value.stat.avatars.map((src, i) => (
                <span
                  key={src}
                  className="relative h-10 w-10 overflow-hidden rounded-full border border-olive bg-night"
                  style={{ marginInlineStart: i === 0 ? 0 : "-0.6rem" }}
                >
                  <Image
                    src={src}
                    alt={value.stat.avatarsAlt}
                    fill
                    unoptimized
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ))}
              <span className="text-[13px] font-semibold text-muted ms-2">{value.stat.more}</span>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
