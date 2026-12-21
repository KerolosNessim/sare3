import { Logo } from "@/components/logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-olive/50">
      <div className="mx-auto max-w-site px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo locale={locale} width={128} />
            <p className="mt-5 max-w-sm text-[14px] text-muted">{dict.footer.tagline}</p>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-muted">{dict.footer.navTitle}</p>
            <ul className="mt-4 space-y-2.5 text-[14px] font-semibold">
              {dict.footer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-muted">{dict.footer.servicesTitle}</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-ink/80">
              {dict.strip.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-olive/40 pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.rights}</p>
          <div className="flex items-center gap-4">
            {dict.footer.socials.map((s) => (
              <span key={s} className="rounded-pill border border-olive/60 px-3 py-1">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
