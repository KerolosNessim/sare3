import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import type { LandingContent } from "@/content/landing";

/** The template's testimonial block. Quote, name, role and avatar are in the content file. */
export function Testimonial({ content }: { content: LandingContent }) {
  const t = content.testimonial;

  return (
    <section className="mx-auto max-w-site px-6 py-20 md:py-24">
      <Reveal>
        <figure className="rounded-card border border-olive bg-olive/20 px-6 py-14 text-center md:px-16">
          <blockquote className="mx-auto max-w-3xl text-[24px] leading-[1.5] font-semibold md:text-[32px]">
            «{t.quote}»
          </blockquote>
          <figcaption className="mt-10 flex flex-col items-center gap-3">
            <span className="relative h-16 w-16 overflow-hidden rounded-full border border-olive bg-night">
              <Image
                src={t.avatar}
                alt={t.avatarAlt}
                fill
                unoptimized
                sizes="64px"
                className="object-cover"
              />
            </span>
            <p className="text-[15px] font-bold">{t.name}</p>
            <p className="text-[13px] text-muted">{t.role}</p>
          </figcaption>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="prev"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-olive text-ink transition-colors hover:border-lime hover:text-lime-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rotate-180 rtl:rotate-0">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="text-[13px] font-semibold text-muted">{t.counter}</span>
            <button
              type="button"
              aria-label="next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-olive text-ink transition-colors hover:border-lime hover:text-lime-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:rotate-180">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}
