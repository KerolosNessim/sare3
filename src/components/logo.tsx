import Image from "next/image";
import type { Locale } from "@/i18n/config";

// Brand rule: always use the SVG files as-is, never re-type the name in a font.
const files = {
  ar: { src: "/logo/sari3-ar-on-dark.svg", w: 2830, h: 1127, alt: "سريع" },
  en: { src: "/logo/sari3-en-on-dark.svg", w: 4082, h: 952, alt: "Sari3" },
} as const;

export function Logo({ locale, width = 140 }: { locale: Locale; width?: number }) {
  const f = files[locale];
  return (
    <Image
      src={f.src}
      alt={f.alt}
      width={width}
      height={Math.round((width * f.h) / f.w)}
      unoptimized
      priority
    />
  );
}
