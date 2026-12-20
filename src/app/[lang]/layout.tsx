import type { Metadata } from "next";
import { Aref_Ruqaa, IBM_Plex_Sans_Arabic } from "next/font/google";
import { lang } from "next/root-params";
import { locales, dirOf, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

// Headlines >= 36px only (brand rule).
const ruqaa = Aref_Ruqaa({
  weight: "700",
  subsets: ["arabic", "latin"],
  variable: "--font-ruqaa",
  display: "swap",
});

const plex = IBM_Plex_Sans_Arabic({
  weight: ["400", "600", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-plex",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((l) => ({ lang: l }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.meta.title, description: dict.meta.description };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await lang();
  const valid = locale && hasLocale(locale) ? locale : "ar";

  return (
    <html
      lang={valid}
      dir={dirOf(valid)}
      className={`${ruqaa.variable} ${plex.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
