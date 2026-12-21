import { Reveal } from "@/components/motion/reveal";
import type { LandingContent } from "@/content/landing";

/** The template's three-card article row. Titles and excerpts are placeholders. */
export function BlogCards({ content }: { content: LandingContent }) {
  const blog = content.blog;

  return (
    <section className="mx-auto max-w-site px-6 pb-20 md:pb-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[24px] font-bold md:text-[28px]">{blog.title}</h2>
            <p className="mt-2 text-[15px] text-muted">{blog.body}</p>
          </div>
          <a href="#contact" className="text-[14px] font-semibold text-lime-ink hover:underline">
            {blog.more}
          </a>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {blog.items.map((card, i) => (
          <Reveal key={i} delay={0.05 * i}>
            <article className="flex h-full flex-col justify-between rounded-card border border-olive/60 bg-surface p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span aria-hidden className="block h-2 w-2 rounded-full bg-lime" />
                  <span className="text-[12px] text-muted">{card.read}</span>
                </div>
                <h3 className="mt-5 text-[20px] font-bold">{card.title}</h3>
                <p className="mt-2 text-[14px] text-muted">{card.body}</p>
              </div>
              <span
                aria-hidden
                className="mt-7 flex h-10 w-10 shrink-0 self-start aspect-square items-center justify-center rounded-full border border-olive text-ink"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:rotate-180">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
