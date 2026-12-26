import type { Metadata } from "next";
import { indexedPages, pagePath, type PageKey } from "@/app/routes";
import { restaurant } from "@/shared/config/restaurant";
import { getDictionary } from "@/shared/i18n/dictionary";
import { locales, type Locale } from "@/shared/i18n/locales";

/** The page in every language, with English for visitors who speak none of them. */
export function languageAlternates(page: PageKey): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, pagePath(page, locale)])),
    "x-default": pagePath(page, "en"),
  };
}

export function buildPageMetadata(page: PageKey, lang: Locale): Metadata {
  const { title, description } = pageTexts(page, lang);
  const url = pagePath(page, lang);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: { title, description, url, siteName: restaurant.fullName, locale: lang, type: "website" },
    robots: indexedPages.includes(page) ? undefined : { index: false },
  };
}

function pageTexts(page: PageKey, lang: Locale) {
  const t = getDictionary(lang);
  const texts = {
    home: t.home.meta,
    takeaway: t.takeaway.meta,
    contact: t.contact.meta,
    legalNotice: t.legal.notice.meta,
    privacy: t.legal.privacy.meta,
  } satisfies Record<PageKey, { title: string; description: string }>;
  return texts[page];
}
