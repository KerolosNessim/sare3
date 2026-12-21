"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "./logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other: Locale = locale === "ar" ? "en" : "ar";
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: dict.nav.services },
    { href: "#work", label: dict.nav.work },
    { href: "#how", label: dict.nav.how },
    { href: "#faq", label: dict.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-olive/50 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-6 py-3.5">
        <Link href={`/${locale}`} aria-label={locale === "ar" ? "سريع" : "Sari3"} className="shrink-0">
          <Logo locale={locale} width={138} />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink/90 transition-colors hover:text-lime">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            className="hidden text-[14px] font-semibold text-muted transition-colors hover:text-ink sm:block"
          >
            {dict.nav.switchLabel}
          </Link>
          <a
            href="#contact"
            className="hidden rounded-pill border border-olive px-5 py-2.5 text-[14px] font-bold text-ink transition-colors hover:border-lime hover:text-lime sm:block"
          >
            {dict.nav.start}
          </a>
          <a
            href="#contact"
            aria-label={dict.nav.contact}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-lime text-night transition-colors hover:bg-lime-hover"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
              <path
                d="M4 6h16v12H4z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={dict.nav.menu}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-olive text-ink lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-olive/50 lg:hidden"
          >
            <nav className="mx-auto flex max-w-site flex-col gap-1 px-6 py-4 text-[15px] font-semibold">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-btn px-2 py-3 text-ink/90 hover:bg-surface hover:text-lime"
                >
                  {l.label}
                </a>
              ))}
              <Link
                href={`/${other}`}
                hrefLang={other}
                lang={other}
                className="rounded-btn px-2 py-3 text-muted hover:bg-surface hover:text-ink"
              >
                {dict.nav.switchLabel}
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
