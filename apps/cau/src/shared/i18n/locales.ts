export const locales = ["ca", "es", "en"] as const;

export type Locale = (typeof locales)[number];

export const primaryLocale: Locale = "ca";

export const localeNames: Record<Locale, string> = {
  ca: "Català",
  es: "Español",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
