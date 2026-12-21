import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The template's client-logo strip. sare3 has no client wordmarks to show and we
 * do not invent any, so the same slot carries the service list from the brand doc.
 */
export function ServiceStrip({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-y border-olive/40">
      <div className="mx-auto flex max-w-site flex-col gap-4 px-6 py-7 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-[13px] font-semibold text-muted">{dict.strip.label}</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] font-semibold text-ink/85">
          {dict.strip.items.map((item, i) => (
            <li key={item} className="flex items-center gap-8">
              <span>{item}</span>
              {i < dict.strip.items.length - 1 ? (
                <span aria-hidden className="h-1 w-1 rounded-full bg-lime/70" />
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
