import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import type { LandingContent } from "@/content/landing";

/** The template's three-card article row. Titles, dates and covers are in the content file. */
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
            <article className="group flex h-full flex-col overflow-hidden rounded-card border border-olive/60 bg-surface">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-night">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 text-[12px] text-muted">
                    <span>{card.date}</span>
                    <span className="flex items-center gap-1.5">
                      <span aria-hidden className="block h-2 w-2 rounded-full bg-lime" />
                      {card.read}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[20px] leading-snug font-bold">{card.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-muted">{card.body}</p>
                </div>
                <span
                  aria-hidden
                  className="mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-olive text-ink transition-colors group-hover:border-lime group-hover:text-lime-ink"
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
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
