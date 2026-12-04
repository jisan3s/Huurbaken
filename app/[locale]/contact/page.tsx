import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { getDict, isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getDict(locale).contactPage.title,
    alternates: { canonical: `/${locale}/contact`, languages: { nl: "/nl/contact", en: "/en/contact" } },
  };
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <section className="py-12 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <h1 className="text-4xl sm:text-5xl">{d.contactPage.title}</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-text">{d.contactPage.lead}</p>
          <div className="mt-8 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl">{d.form.title}</h2>
            <p className="mb-6 mt-1.5 text-slate-text">{d.form.sub}</p>
            <LeadForm locale={locale} dict={d} idPrefix="contact" />
          </div>
        </div>
        <aside className="h-fit rounded-3xl bg-navy-900 p-7 text-white lg:mt-[7.6rem]">
          <h2 className="text-2xl !text-white">{d.contactPage.sideTitle}</h2>
          <p className="mt-2 text-white/75">{d.contactPage.sideText}</p>
          <dl className="mt-6 space-y-4 text-[0.98rem]">
            <div><dt className="text-sm text-white/55">Tel</dt><dd className="font-semibold">+49 30 1234 5678</dd></div>
            <div><dt className="text-sm text-white/55">E-mail</dt><dd className="font-semibold">hallo@huurbaken.example</dd></div>
            <div><dt className="text-sm text-white/55">{d.footer.company}</dt><dd className="font-semibold">{d.footer.address}</dd></div>
            <div><dt className="text-sm text-white/55">{locale === "nl" ? "Bereikbaar" : "Open"}</dt><dd className="font-semibold">{d.contactPage.hours}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
