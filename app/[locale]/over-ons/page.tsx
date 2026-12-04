import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LogoMark } from "@/components/Logo";
import { getDict, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getDict(locale).about.title,
    alternates: { canonical: `/${locale}/over-ons`, languages: { nl: "/nl/over-ons", en: "/en/over-ons" } },
  };
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h1 className="text-4xl sm:text-5xl">{d.about.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-text">{d.about.lead}</p>
          </div>
          <div className="mx-auto grid aspect-square w-48 place-items-center rounded-[2.5rem] bg-navy-900 text-white sm:w-60" aria-hidden="true">
            <LogoMark className="h-28 w-28 text-white sm:h-36 sm:w-36" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {d.about.sections.map((s) => (
            <article key={s.title}>
              <h2 className="text-2xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-text">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {d.about.values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-xl text-canal">{v.title}</h3>
              <p className="mt-2 text-slate-text">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="container-x mt-10">
          <Link href={`/${locale}/contact`} className="btn-primary">{d.cta.button}</Link>
        </div>
      </section>
    </>
  );
}
