import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import Skyline from "@/components/Skyline";
import { getDict, isLocale } from "@/lib/i18n";

const icons = [
  <path key="a" d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-6h6v6" />,
  <path key="b" d="M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0" />,
  <path key="c" d="M9 12l2 2 4-4M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6z" />,
  <path key="d" d="M13 2L4 14h7l-1 8 9-12h-7z" />,
];

const typeIcons = [
  <path key="a" d="M4 21V9l8-6 8 6v12M9 21v-6h6v6" />,
  <path key="b" d="M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2" />,
  <path key="c" d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-5h6v5" />,
  <path key="d" d="M3 21V11h6v10M9 21V6h6v15M15 21V13h6v8" />,
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "26px 26px" }} aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-24">
          <div className="rise">
            <p className="eyebrow !text-amber-beacon">{d.hero.eyebrow}</p>
            <h1 className="mt-4 text-[2.4rem] font-semibold leading-[1.08] !text-white sm:text-5xl lg:text-[3.6rem]">{d.hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{d.hero.lead}</p>
            <ul className="mt-7 space-y-3">
              {d.hero.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[1.02rem] font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-beacon text-navy-950">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <Skyline className="mt-10 hidden h-auto w-full max-w-md lg:block" label={d.hero.skylineAlt} />
          </div>

          <div className="rise rounded-3xl bg-paper p-6 text-ink shadow-2xl shadow-black/30 sm:p-8" style={{ animationDelay: "0.12s" }} id="aanvraag">
            <h2 className="text-2xl sm:text-[1.7rem]">{d.hero.formTitle}</h2>
            <p className="mb-5 mt-1.5 text-[0.95rem] text-slate-text">{d.hero.formSub}</p>
            <LeadForm locale={locale} dict={d} compact idPrefix="hero" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section aria-label={d.hero.statsLabel} className="border-b border-line bg-white">
        <dl className="container-x grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
          {d.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-2 text-center md:border-r md:border-line md:last:border-0">
              <dt className="order-2 mt-1 text-sm text-slate-text">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* WHY */}
      <section id="waarom" className="py-16 sm:py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">{d.why.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{d.why.title}</h2>
            <p className="mt-4 text-lg text-slate-text">{d.why.lead}</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.why.items.map((it, i) => (
              <article key={it.title} className="rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-navy-900/5">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-amber-soft text-amber-deep">
                  <Icon>{icons[i]}</Icon>
                </div>
                <h3 className="text-xl">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-text">{it.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="hoe-het-werkt" className="bg-paper-2 py-16 sm:py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">{d.how.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{d.how.title}</h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {d.how.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-white p-6 shadow-sm">
                <span className="font-display text-5xl font-semibold text-amber-beacon/90" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 text-xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-text">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Link href={`/${locale}/contact`} className="btn-dark">{d.cta.button}</Link>
          </div>
        </div>
      </section>

      {/* TYPES */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">{d.types.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{d.types.title}</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {d.types.items.map((it, i) => (
              <article key={it.title} className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-canal-soft text-canal">
                  <Icon>{typeIcons[i]}</Icon>
                </div>
                <div>
                  <h3 className="text-xl">{it.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-text">{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{d.faq.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{d.faq.title}</h2>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line">
            {d.faq.items.map((it) => (
              <details key={it.q} className="group px-6 py-5 open:bg-paper/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {it.q}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-text">{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-16 text-center text-white sm:py-20">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl !text-white sm:text-4xl">{d.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{d.cta.text}</p>
          <Link href={`/${locale}/contact`} className="btn-primary mt-8">{d.cta.button}</Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
