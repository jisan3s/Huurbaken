import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getDict(locale).privacy.title,
    alternates: { canonical: `/${locale}/privacy`, languages: { nl: "/nl/privacy", en: "/en/privacy" } },
  };
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <article className="container-x max-w-3xl py-14 sm:py-20">
      <h1 className="text-4xl sm:text-5xl">{d.privacy.title}</h1>
      <p className="mt-2 text-sm text-slate-text">{d.privacy.updated}</p>
      <p className="mt-6 rounded-xl bg-amber-soft p-4 text-ink">{d.privacy.intro}</p>
      {d.privacy.sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-2xl">{s.title}</h2>
          <p className="mt-2 leading-relaxed text-slate-text">{s.text}</p>
        </section>
      ))}
    </article>
  );
}
