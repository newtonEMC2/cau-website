import Link from "next/link";
import { pagePath, type PageKey } from "@/app/routes";
import { localeNames, locales, type Locale } from "@/shared/i18n/locales";

interface LanguagePickerProps {
  lang: Locale;
  page: PageKey | null;
  label: string;
  className?: string;
}

/** Opens this same page in another language. */
export function LanguagePicker({ lang, page, label, className = "" }: LanguagePickerProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pagePath(page ?? "home", locale)}
              hrefLang={locale}
              lang={locale}
              aria-label={localeNames[locale]}
              aria-current={locale === lang ? "true" : undefined}
              className="grid h-11 min-w-9 place-items-center text-sm font-semibold uppercase opacity-65 transition-opacity hover:opacity-100 aria-current:underline aria-current:decoration-gold aria-current:decoration-2 aria-current:underline-offset-6 aria-current:opacity-100"
            >
              {locale}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
