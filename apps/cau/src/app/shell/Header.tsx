import Link from "next/link";
import { pagePath, type PageKey } from "@/app/routes";
import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { ActionLink } from "@/shared/ui/ActionLink";
import { LanguagePicker } from "./LanguagePicker";
import { MobileNav } from "./MobileNav";

interface HeaderProps {
  lang: Locale;
  page: PageKey | null;
  t: Dictionary;
}

const linkClasses =
  "relative grid h-11 place-items-center font-semibold after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100";

export function Header({ lang, page, t }: HeaderProps) {
  const links = [
    { page: "takeaway", label: t.nav.takeaway },
    { page: "contact", label: t.nav.contact },
  ] as const;

  return (
    <header className="site-header">
      <Link href={pagePath("home", lang)} aria-label={`${restaurant.fullName}, ${t.nav.home}`} className="seal">
        <span aria-hidden>
          <small>El</small>
          Cau
        </span>
      </Link>

      <nav aria-label={t.nav.label} className="ml-auto hidden md:block">
        <ul className="flex gap-8">
          <li>
            <a href={restaurant.menu.url} className={linkClasses}>
              {t.nav.menu}
            </a>
          </li>
          {links.map((link) => (
            <li key={link.page}>
              <Link
                href={pagePath(link.page, lang)}
                aria-current={link.page === page ? "page" : undefined}
                className={linkClasses}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <LanguagePicker lang={lang} page={page} label={t.nav.language} className="ml-auto md:ml-4" />

      <ActionLink href={restaurant.phone.href} icon="phone" className="hidden md:inline-flex">
        {t.nav.call}
      </ActionLink>

      <MobileNav
        labels={{ open: t.nav.open, close: t.nav.close, nav: t.nav.label }}
        links={[
          { href: pagePath("home", lang), label: t.nav.home },
          { href: restaurant.menu.url, label: t.nav.menu },
          ...links.map((link) => ({ href: pagePath(link.page, lang), label: link.label })),
        ]}
      />
    </header>
  );
}
