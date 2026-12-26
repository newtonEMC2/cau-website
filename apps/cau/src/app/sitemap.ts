import type { MetadataRoute } from "next";
import { indexedPages, pagePath } from "@/app/routes";
import { languageAlternates } from "@/app/seo/page-metadata";
import { siteUrl } from "@/shared/config/site-url";
import { locales } from "@/shared/i18n/locales";

const absolute = (path: string) => new URL(path, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPages.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(page)).map(([locale, path]) => [locale, absolute(path)]),
    );
    return locales.map((lang) => ({ url: absolute(pagePath(page, lang)), alternates: { languages } }));
  });
}
