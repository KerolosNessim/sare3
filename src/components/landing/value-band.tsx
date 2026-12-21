"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/get-dictionary";

const ease = [0.22, 1, 0.36, 1] as const;

export function ValueBand({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();

  return (
    <section id="how" className="mx-auto max-w-site px-6 py-20 md:py-24">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <Reveal>
          <h2 className="max-w-xl font-display text-[34px] leading-[1.25] font-bold md:text-[42px]">
            {dict.value.title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-md text-[15px] text-muted md:ms-auto">{dict.value.body}</p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal delay={0.05}>
          <div className="flex h-full flex-col justify-between rounded-card border border-olive/60 bg-surface p-7">
            <p className="text-[13px] font-semibold tracking-wide text-muted">
              {dict.value.stepsLabel}
            </p>
            <ol className="mt-6 flex items-center gap-3">
              {dict.value.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime text-[13px] font-bold text-night">
                      {i + 1}
                    </span>
                    <span className="text-[15px] font-semibold">{step}</span>
                  </span>
                  {i < dict.value.steps.length - 1 ? (
                    <span aria-hidden className="h-px w-6 bg-olive md:w-8" />
                  ) : null}
                </li>
              ))}
            </ol>
            <div className="relative mt-8 h-1.5 w-full rounded-pill bg-olive/70">
              <motion.div
                className="h-full rounded-pill bg-lime"
                initial={reduce ? undefined : { width: "10%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={reduce ? undefined : { duration: 1.4, ease }}
              />
              <span
                aria-hidden
                className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ink"
                style={{ insetInlineStart: "calc(100% - 5px)" }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="dot-grid relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-card border border-olive bg-olive/20 p-7">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-display text-[30px] leading-tight font-bold">
                  {dict.value.panelTitle}
                </p>
                <p className="mt-2 max-w-xs text-[14px] text-muted">{dict.value.panelNote}</p>
              </div>
              <Image
                src="/logo/sari3-mark-on-light.svg"
                alt=""
                width={64}
                height={64}
                unoptimized
                className="hidden w-16 shrink-0 opacity-90 sm:block"
              />
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex h-14 w-14 items-center justify-center self-start rounded-full bg-lime text-night transition-colors hover:bg-lime-hover"
              aria-label={dict.hero.primary}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5 rtl:rotate-180">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
