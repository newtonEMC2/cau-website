import Link from "next/link";
import { pagePath } from "@/app/routes";
import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { WeekHours } from "@/shared/ui/WeekHours";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const { address, phone, instagram } = restaurant;

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-16 pb-10 sm:px-8 md:grid-cols-[1fr_1.3fr_1fr] md:gap-16">
        <address className="not-italic">
          <p>{address.street}</p>
          <p>
            {address.postalCode} {address.town}
          </p>
          <a href={phone.href} className="mt-3 inline-block py-1 text-2xl font-bold hover:text-gold">
            {phone.label}
          </a>
        </address>

        <WeekHours labels={t.hours} className="border-b border-current/20" />

        <ul className="grid content-start gap-1 md:justify-end md:text-right">
          <li>
            <a href={instagram.href} className="inline-block py-1.5 font-semibold hover:text-gold">
              {instagram.label}
            </a>
          </li>
          {(["legalNotice", "privacy"] as const).map((page) => (
            <li key={page}>
              <Link href={pagePath(page, lang)} className="inline-block py-1.5 opacity-80 hover:text-gold hover:opacity-100">
                {t.nav[page]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p aria-hidden className="footer-name">
        El Cau
      </p>
    </footer>
  );
}
