import { Header } from "@/components/header";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function Home() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main>
        <section className="mx-auto max-w-site px-6 py-24">
          <h1 className="max-w-3xl font-display text-5xl leading-[1.25] font-bold md:text-6xl">
            {dict.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-[17px] text-muted">{dict.hero.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-btn bg-lime px-6 py-3 font-bold text-night hover:bg-lime-hover"
            >
              {dict.hero.primary}
            </a>
            <a
              href="#work"
              className="rounded-btn border-[1.5px] border-olive px-6 py-3 font-semibold hover:border-lime"
            >
              {dict.hero.secondary}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
