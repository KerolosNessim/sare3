import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/get-dictionary";

export function CtaBand({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="mx-auto max-w-site px-6 pb-16">
      <Reveal>
        <div className="dot-grid relative overflow-hidden rounded-card border border-olive bg-olive px-6 py-14 md:px-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-[34px] leading-[1.25] font-bold md:text-[46px]">
                {dict.cta.title}
              </h2>
              <p className="mt-3 max-w-lg text-[15px] text-ink/80">{dict.cta.body}</p>
            </div>
            {/* No contact channel exists in the repo yet (no email, phone or form
                endpoint), so this is the one CTA with no destination to send to.
                Wire it up as soon as there is one. */}
            <button
              type="button"
              className="inline-flex shrink-0 items-center gap-3 rounded-btn bg-lime px-6 py-4 text-[15px] font-bold text-night transition-colors hover:bg-lime-hover"
            >
              {dict.cta.primary}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4 rtl:rotate-180">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
