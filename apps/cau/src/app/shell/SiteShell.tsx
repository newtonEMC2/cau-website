import type { ReactNode } from "react";
import type { PageKey } from "@/app/routes";
import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { BottomBar } from "./BottomBar";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface SiteShellProps {
  lang: Locale;
  /** Null when the page doesn't exist: the language picker then goes to Home. */
  page: PageKey | null;
  children: ReactNode;
}

export function SiteShell({ lang, page, children }: SiteShellProps) {
  const t = getDictionary(lang);

  return (
    <>
      <a href="#content" className="skip-link">
        {t.nav.skip}
      </a>
      <Header lang={lang} page={page} t={t} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} t={t} />
      <BottomBar t={t} />
    </>
  );
}
