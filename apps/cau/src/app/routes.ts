import { locales, type Locale } from "@/shared/i18n/locales";

/** Every page and its slug in each language. Home has none. */
const slugs = {
  home: { ca: "", es: "", en: "" },
  takeaway: { ca: "per-emportar", es: "para-llevar", en: "takeaway" },
  contact: { ca: "contacte", es: "contacto", en: "contact" },
  legalNotice: { ca: "avis-legal", es: "aviso-legal", en: "legal-notice" },
  privacy: { ca: "privacitat", es: "privacidad", en: "privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof slugs;
export type InnerPageKey = Exclude<PageKey, "home">;

export const indexedPages: readonly PageKey[] = ["home", "takeaway", "contact"];

const innerPages = Object.keys(slugs).filter(
  (page): page is InnerPageKey => page !== "home",
);

export function pagePath(page: PageKey, lang: Locale): string {
  const slug = slugs[page][lang];
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

export function findInnerPage(
  lang: Locale,
  slug: readonly string[],
): InnerPageKey | undefined {
  return innerPages.find((page) => slugs[page][lang] === slug.join("/"));
}

export function innerPageParams(): { lang: Locale; slug: string[] }[] {
  return locales.flatMap((lang) =>
    innerPages.map((page) => ({ lang, slug: [slugs[page][lang]] })),
  );
}
