import Image from "next/image";
import type { Locale } from "@/i18n/config";

// Brand rule: always use the SVG files as-is, never re-type the name in a font.
// The wordmark colour is baked into each SVG, so one file per theme is rendered
// and CSS shows the matching one (see globals.css). Dark is the default.
const files = {
  ar: {
    onDark: { src: "/logo/sari3-ar-on-dark.svg", w: 2830, h: 1127 },
    onLight: { src: "/logo/sari3-ar-on-light.svg", w: 2830, h: 1127 },
    alt: "سريع",
  },
  en: {
    onDark: { src: "/logo/sari3-en-on-dark.svg", w: 4082, h: 952 },
    onLight: { src: "/logo/sari3-en-on-light.svg", w: 4082, h: 952 },
    alt: "Sari3",
  },
} as const;

export function Logo({ locale, width = 140 }: { locale: Locale; width?: number }) {
  const f = files[locale];
  return (
    <>
      <Image
        src={f.onDark.src}
        alt={f.alt}
        width={width}
        height={Math.round((width * f.onDark.h) / f.onDark.w)}
        unoptimized
        priority
        className="theme-on-dark"
      />
      <Image
        src={f.onLight.src}
        alt=""
        aria-hidden
        width={width}
        height={Math.round((width * f.onLight.h) / f.onLight.w)}
        unoptimized
        className="theme-on-light"
      />
    </>
  );
}
