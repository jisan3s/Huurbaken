import type { MetadataRoute } from "next";
import { SITE_URL, locales } from "@/lib/i18n";

const paths = ["", "/over-ons", "/contact", "/privacy", "/bedrijfsgegevens"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) =>
    paths.map((p) => ({
      url: `${SITE_URL}/${l}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}${p}`])) },
    }))
  );
}
