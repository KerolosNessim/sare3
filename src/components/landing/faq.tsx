"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/get-dictionary";

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-site px-6 py-16 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <h2 className="font-display text-[34px] leading-[1.25] font-bold md:text-[40px]">
            {dict.faq.title}
          </h2>
          <p className="mt-4 max-w-sm text-[15px] text-muted">{dict.faq.body}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center rounded-btn bg-lime px-5 py-3 text-[15px] font-bold text-night transition-colors hover:bg-lime-hover"
            >
              {dict.faq.primary}
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-btn border border-olive px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-lime hover:text-lime"
            >
              {dict.faq.secondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="divide-y divide-olive/50 border-y border-olive/50">
            {dict.faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-start"
                  >
                    <span className="text-[17px] font-bold">{item.q}</span>
                    <span
                      aria-hidden
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen ? "border-lime bg-lime text-night" : "border-olive text-ink"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                        <path
                          d={isOpen ? "M6 12h12" : "M12 6v12M6 12h12"}
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="body"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pe-12 text-[15px] text-muted">{item.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
