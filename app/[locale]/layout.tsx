import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, getDict, isLocale, locales } from "@/lib/i18n";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#0F2A43", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.meta.title, template: `%s | ${d.meta.siteName}` },
    description: d.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { nl: "/nl", en: "/en", "x-default": "/nl" },
    },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      siteName: d.meta.siteName,
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDict(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Huurbaken",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-mark.svg`,
    description: dict.meta.description,
    legalName: "Huurbaken GmbH",
    address: { "@type": "PostalAddress", streetAddress: "Musterstraße 12", postalCode: "10117", addressLocality: "Berlin", addressCountry: "DE" },
    location: {
      "@type": "Place",
      name: "Huurbaken – kantoor Nederland",
      address: { "@type": "PostalAddress", streetAddress: "Voorbeeldstraat 12", postalCode: "1012 AB", addressLocality: "Amsterdam", addressCountry: "NL" },
    },
    areaServed: { "@type": "Country", name: "Netherlands" },
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded-full bg-amber-beacon px-5 py-3 font-semibold text-navy-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          {dict.nav.skip}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
