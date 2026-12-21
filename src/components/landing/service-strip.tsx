import type { LandingContent } from "@/content/landing";

/** The template's client-logo strip. Wordmarks are placeholders from src/content/landing.ts. */
export function ServiceStrip({ content }: { content: LandingContent }) {
  return (
    <section className="border-y border-olive/40">
      <div className="mx-auto flex max-w-site flex-col gap-5 px-6 py-7 md:flex-row md:items-center md:justify-between">
        <p className="shrink-0 text-[13px] font-semibold text-muted">{content.trust.label}</p>
        <ul className="flex flex-wrap items-center gap-3 md:gap-4">
          {content.trust.logos.map((logo, i) => (
            <li
              key={i}
              className="flex h-11 items-center rounded-btn border border-olive/60 px-6 text-[15px] font-semibold text-muted"
            >
              {logo}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
