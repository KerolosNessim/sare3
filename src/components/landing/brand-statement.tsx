import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The template puts a customer testimonial here. sare3 has no published
 * testimonial, so this slot carries the brand promise from docs/BRAND.md.
 */
export function BrandStatement({ dict }: { dict: Dictionary }) {
  return (
    <section className="mx-auto max-w-site px-6 py-20 md:py-28">
      <Reveal>
        <figure className="dot-grid relative overflow-hidden rounded-card border border-olive bg-olive/20 px-6 py-14 text-center md:px-14 md:py-20">
          <blockquote className="font-display text-[36px] leading-[1.3] font-bold md:text-[56px]">
            «{dict.statement.quote}»
          </blockquote>
          <figcaption className="mt-7">
            <p className="mx-auto max-w-2xl text-[15px] text-muted">{dict.statement.note}</p>
            <div className="mt-9 flex flex-col items-center gap-2">
              <Image
                src="/logo/sari3-mark-on-light.svg"
                alt=""
                width={48}
                height={48}
                unoptimized
                className="w-12"
              />
              <p className="text-[14px] font-bold">{dict.statement.signature}</p>
              <p className="text-[13px] text-muted">{dict.statement.role}</p>
            </div>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
