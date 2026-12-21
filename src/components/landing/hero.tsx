"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/i18n/get-dictionary";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();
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
      <div className="relative mx-auto grid max-w-site gap-14 px-6 pt-14 pb-20 md:pt-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 lg:pt-20">
        <div>
          <motion.h1
            {...rise(0)}
            className="font-display text-[40px] leading-[1.2] font-bold md:text-[54px] lg:text-[62px]"
          >
            {dict.hero.title}
          </motion.h1>

          <motion.p {...rise(0.1)} className="mt-6 max-w-xl text-[17px] text-muted">
            {dict.hero.subtitle}
          </motion.p>

          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-btn bg-lime px-6 py-3.5 font-bold text-night transition-colors hover:bg-lime-hover"
            >
              {dict.hero.primary}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180" />
            </a>
            <a
              href="#work"
              className="text-[15px] font-semibold text-ink underline decoration-olive decoration-2 underline-offset-8 transition-colors hover:decoration-lime"
            >
              {dict.hero.secondary}
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-7 gap-4">
          <motion.div
            {...rise(0.14)}
            className="relative col-span-7 flex items-center justify-center sm:col-span-3"
          >
            <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center rounded-full border border-olive bg-surface/70">
              <Image
                src="/logo/sari3-icon-circle.svg"
                alt=""
                width={160}
                height={160}
                unoptimized
                className="w-[46%]"
              />
              <a
                href="#work"
                aria-label={dict.hero.scroll}
                className="absolute bottom-1 -left-1 flex h-14 w-14 items-center justify-center rounded-full bg-lime text-night transition-colors hover:bg-lime-hover"
              >
                <ArrowIcon className="h-5 w-5 rtl:rotate-180" />
              </a>
            </div>
          </motion.div>

          <motion.div
            {...rise(0.22)}
            className="col-span-7 flex flex-col justify-center rounded-card border border-olive/60 bg-olive/25 p-6 sm:col-span-4"
          >
            <p className="text-[18px] font-bold">{dict.hero.packagesTitle}</p>
            <p className="mt-1.5 text-[14px] text-muted">{dict.hero.packagesNote}</p>
          </motion.div>

          <motion.div
            {...rise(0.3)}
            className="col-span-7 rounded-card border border-olive/60 bg-surface p-6 sm:col-span-7"
          >
            <p className="text-[12px] font-semibold tracking-wide text-muted">
              {dict.hero.exampleLabel}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[28px] font-bold whitespace-nowrap text-muted line-through decoration-lime/70 decoration-2">
                {dict.hero.before}
              </span>
              <ArrowIcon className="h-4 w-4 shrink-0 self-center text-muted rtl:rotate-180" />
              <span className="text-[28px] font-bold whitespace-nowrap text-lime">
                {dict.hero.after}
              </span>
            </div>
            <div className="relative mt-4 h-1.5 w-full rounded-pill bg-olive/70">
              <motion.div
                className="h-full rounded-pill bg-lime"
                initial={reduce ? undefined : { width: 0 }}
                animate={{ width: "72%" }}
                transition={reduce ? undefined : { duration: 1.1, delay: 0.5, ease }}
              />
              <span
                aria-hidden
                className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ink"
                style={{ insetInlineStart: "72%" }}
              />
            </div>
            <p className="mt-3 text-[13px] text-muted">{dict.hero.afterLabel}</p>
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
