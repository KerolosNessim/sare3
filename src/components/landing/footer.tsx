import { Logo } from "@/components/logo";
import type { Locale } from "@/i18n/config";
import type { LandingContent } from "@/content/landing";

export function Footer({ locale, content }: { locale: Locale; content: LandingContent }) {
  const footer = content.footer;

  return (
    <footer className="border-t border-olive/50">
      <div className="mx-auto max-w-site px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <Logo locale={locale} width={128} />
            <p className="mt-5 max-w-xs text-[14px] text-muted">{footer.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {footer.socials.map((s) => (
                <span
                  key={s}
                  className="rounded-pill border border-olive/60 px-3 py-1 text-[12px] text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[13px] font-semibold text-muted">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-semibold">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-lime-ink">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[13px] font-semibold text-muted">{footer.contact.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-ink/80">
              <li dir="ltr" className="text-start">
                {footer.contact.phone}
              </li>
              <li dir="ltr" className="text-start">
                {footer.contact.email}
              </li>
              <li>{footer.contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-olive/40 pt-6 text-[13px] text-muted">
          <p>{footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
