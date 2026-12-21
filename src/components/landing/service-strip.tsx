import { ClientMark } from "@/components/landing/client-logos";
import type { LandingContent } from "@/content/landing";

/** The client-logo strip. Marks are drawn in client-logos.tsx, names in the content file. */
export function ServiceStrip({ content }: { content: LandingContent }) {
  return (
    <section className="border-y border-olive/40">
      <div className="mx-auto flex max-w-site flex-col gap-5 px-6 py-7 md:flex-row md:items-center md:justify-between">
        <p className="shrink-0 text-[13px] font-semibold text-muted">{content.trust.label}</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {content.trust.logos.map((logo) => (
            <li
              key={logo.slug}
              className="flex items-center gap-2.5 text-muted transition-colors hover:text-ink"
            >
              <ClientMark slug={logo.slug} className="h-6 w-6 shrink-0" />
              <span className="text-[16px] font-semibold tracking-tight whitespace-nowrap">
                {logo.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
