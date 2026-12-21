import { Header } from "@/components/header";
import { Hero } from "@/components/landing/hero";
import { ServiceStrip } from "@/components/landing/service-strip";
import { ValueBand } from "@/components/landing/value-band";
import { WorkSection } from "@/components/landing/work-section";
import { BrandStatement } from "@/components/landing/brand-statement";
import { Faq } from "@/components/landing/faq";
import { TaskCards } from "@/components/landing/task-cards";
import { CtaBand } from "@/components/landing/cta-band";
import { Footer } from "@/components/landing/footer";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function Home() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main>
        <Hero dict={dict} />
        <ServiceStrip dict={dict} />
        <ValueBand dict={dict} />
        <WorkSection dict={dict} />
        <BrandStatement dict={dict} />
        <Faq dict={dict} />
        <TaskCards dict={dict} />
        <CtaBand dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
