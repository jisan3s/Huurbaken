import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, isLocale, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale).companyInfo;
  return { title: d.title, description: d.description, alternates: pageAlternates(locale, "/bedrijfsgegevens") };
}

export default async function CompanyInfo({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale).companyInfo;
  return (
    <article className="container-x max-w-3xl py-14 sm:py-20">
      <h1 className="text-4xl sm:text-5xl">{d.title}</h1>
      <p className="mt-6 rounded-xl bg-amber-soft p-4 text-ink">{d.intro}</p>
      <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
        {d.rows.map((r) => (
          <div key={r.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
            <dt className="text-sm font-semibold text-navy-900">{r.label}</dt>
            <dd className="text-slate-text">{r.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
