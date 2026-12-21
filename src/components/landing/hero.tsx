"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { LandingContent } from "@/content/landing";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ content }: { content: LandingContent }) {
  const reduce = useReducedMotion();
  const hero = content.hero;
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease },
        };

  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto grid max-w-site gap-14 px-6 pt-14 pb-20 md:pt-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
        <div>
          <motion.h1
            {...rise(0)}
            className="font-display text-[40px] leading-[1.2] font-bold md:text-[52px] lg:text-[58px]"
          >
            {hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p {...rise(0.1)} className="mt-6 max-w-lg text-[17px] text-muted">
            {hero.subtitle}
          </motion.p>

          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-btn bg-lime px-6 py-3.5 font-bold text-on-lime transition-colors hover:bg-lime-hover"
            >
              {hero.primary}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180" />
            </a>
            <a
              href="#work"
              className="text-[15px] font-semibold text-ink underline decoration-olive decoration-2 underline-offset-8 transition-colors hover:decoration-lime"
            >
              {hero.secondary}
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          <motion.div {...rise(0.14)} className="col-span-12 flex items-center justify-center sm:col-span-7">
            <div className="relative flex aspect-square w-full items-center justify-center rounded-full border border-olive bg-surface/70">
              <Image
                src="/logo/sari3-icon-circle.svg"
                alt=""
                width={160}
                height={160}
                unoptimized
                className="w-[42%]"
              />
              <a
                href="#work"
                aria-label={hero.circleCta}
                className="absolute -bottom-1 -left-1 flex h-14 w-14 items-center justify-center rounded-full bg-lime text-on-lime transition-colors hover:bg-lime-hover"
              >
                <ArrowIcon className="h-5 w-5 rtl:rotate-180" />
              </a>
            </div>
          </motion.div>

          <motion.div
            {...rise(0.22)}
            className="col-span-12 flex flex-col justify-between rounded-card border border-olive/60 bg-surface p-6 sm:col-span-5"
          >
            <p dir="ltr" className="text-[34px] font-bold whitespace-nowrap text-lime-ink">{hero.stat.value}</p>
            <p className="mt-1 text-[14px] text-muted">{hero.stat.label}</p>
            <div className="relative mt-5 h-1.5 w-full rounded-pill bg-olive/70">
              <motion.div
                className="h-full rounded-pill bg-lime"
                initial={reduce ? undefined : { width: 0 }}
                animate={{ width: `${hero.stat.progress}%` }}
                transition={reduce ? undefined : { duration: 1.1, delay: 0.4, ease }}
              />
              <span
                aria-hidden
                className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ink"
                style={{ insetInlineStart: `calc(${hero.stat.progress}% - 5px)` }}
              />
            </div>
          </motion.div>

          <motion.div
            {...rise(0.3)}
            className="col-span-12 rounded-card border border-olive/60 bg-night p-6"
          >
            <p className="text-[15px] font-bold">{hero.chart.label}</p>
            <div className="mt-5 flex h-24 items-end gap-2">
              {hero.chart.bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t-[4px] bg-lime/80"
                  initial={reduce ? undefined : { height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={reduce ? undefined : { duration: 0.7, delay: 0.45 + i * 0.07, ease }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
