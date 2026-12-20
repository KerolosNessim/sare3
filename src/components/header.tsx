import Link from "next/link";
import { Logo } from "./logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other: Locale = locale === "ar" ? "en" : "ar";
  const links = [
    { href: "#services", label: dict.nav.services },
    { href: "#pricing", label: dict.nav.pricing },
    { href: "#work", label: dict.nav.work },
  ];

  return (
    <header className="border-b border-olive/60">
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-6 py-4">
        <Link href={`/${locale}`} aria-label={locale === "ar" ? "سريع" : "Sari3"}>
          <Logo locale={locale} />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] font-semibold md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink hover:text-lime">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            className="text-[15px] font-semibold text-muted hover:text-ink"
          >
            {dict.nav.switchLabel}
          </Link>
          <a
            href="#contact"
            className="rounded-btn bg-lime px-5 py-3 text-[15px] font-bold text-night hover:bg-lime-hover"
          >
            {dict.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
