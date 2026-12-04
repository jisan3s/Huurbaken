import Link from "next/link";
import { Logo } from "./Logo";
import type { Dict, Locale } from "@/lib/i18n";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed">{dict.footer.tagline}</p>
          <p className="mt-4 text-sm text-white/60">{dict.footer.address}</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] !text-white">{dict.footer.company}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li><Link className="hover:text-amber-beacon" href={`/${locale}#hoe-het-werkt`}>{dict.nav.how}</Link></li>
            <li><Link className="hover:text-amber-beacon" href={`/${locale}/over-ons`}>{dict.nav.about}</Link></li>
            <li><Link className="hover:text-amber-beacon" href={`/${locale}#faq`}>{dict.nav.faq}</Link></li>
            <li><Link className="hover:text-amber-beacon" href={`/${locale}/contact`}>{dict.nav.cta}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] !text-white">{dict.footer.legal}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li><Link className="hover:text-amber-beacon" href={`/${locale}/privacy`}>{dict.footer.privacy}</Link></li>
            <li><Link className="hover:text-amber-beacon" href={`/${locale}/bedrijfsgegevens`}>{dict.footer.companyInfo}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-sm text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Huurbaken. {dict.footer.rights}</p>
          <p>{dict.footer.fictional}</p>
        </div>
      </div>
    </footer>
  );
}
