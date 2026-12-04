"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import type { Dict, Locale } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/(nl|en)/, "") || "";

  const links = [
    { href: `/${locale}#hoe-het-werkt`, label: dict.nav.how },
    { href: `/${locale}#waarom`, label: dict.nav.why },
    { href: `/${locale}/over-ons`, label: dict.nav.about },
    { href: `/${locale}#faq`, label: dict.nav.faq },
  ];

  const LangSwitch = () => (
    <div role="group" aria-label={dict.nav.language} className="inline-flex overflow-hidden rounded-full border border-navy-900/20 text-sm font-semibold">
      {(["nl", "en"] as Locale[]).map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={`/${l}${rest}`}
            scroll={false}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => setOpen(false)}
            className={`px-3.5 py-1.5 uppercase transition-colors ${active ? "bg-navy-900 text-white" : "text-navy-900 hover:bg-navy-900/5"}`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Link href={`/${locale}`} aria-label={dict.nav.home} className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={dict.nav.mainNav} className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[0.95rem] font-medium text-navy-900/80 transition-colors hover:text-navy-900">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch />
          <Link href={`/${locale}/contact`} className="btn-primary !px-5 !py-2.5 !text-[0.95rem]">
            {dict.nav.cta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-navy-900/20 text-navy-900"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label={dict.nav.mobileNav} className="container-x flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3.5 text-lg font-medium text-navy-900"
              >
                {l.label}
              </Link>
            ))}
            <Link href={`/${locale}/contact`} onClick={() => setOpen(false)} className="btn-primary mt-4">
              {dict.nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
