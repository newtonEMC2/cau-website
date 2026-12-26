import { ca, type Dictionary } from "./ca";
import { en } from "./en";
import { es } from "./es";
import type { Locale } from "./locales";

const dictionaries: Record<Locale, Dictionary> = { ca, es, en };

export type { Dictionary };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
