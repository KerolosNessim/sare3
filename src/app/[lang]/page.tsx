import { Header } from "@/components/header";
import { Hero } from "@/components/landing/hero";
import { ServiceStrip } from "@/components/landing/service-strip";
import { ValueBand } from "@/components/landing/value-band";
import { WorkSection } from "@/components/landing/work-section";
import { Testimonial } from "@/components/landing/testimonial";
import { Faq } from "@/components/landing/faq";
import { BlogCards } from "@/components/landing/blog-cards";
import { CtaBand } from "@/components/landing/cta-band";
import { Footer } from "@/components/landing/footer";
import { landing } from "@/content/landing";
import { getLocale } from "@/i18n/get-dictionary";

export default async function Home() {
  const locale = await getLocale();
  const content = landing[locale];

  return (
    <>
      <Header locale={locale} content={content} />
      <main>
        <Hero content={content} />
        <ServiceStrip content={content} />
        <ValueBand content={content} />
        <WorkSection content={content} />
        <Testimonial content={content} />
        <Faq content={content} />
        <BlogCards content={content} />
        <CtaBand content={content} />
      </main>
      <Footer locale={locale} content={content} />
    </>
  );
}
