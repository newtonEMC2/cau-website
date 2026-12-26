import { lang as rootLang } from "next/root-params";
import { pagePath } from "@/app/routes";
import { SiteShell } from "@/app/shell/SiteShell";
import { restaurant } from "@/shared/config/restaurant";
import { getDictionary } from "@/shared/i18n/dictionary";
import { isLocale, primaryLocale } from "@/shared/i18n/locales";
import { ActionLink } from "@/shared/ui/ActionLink";

export default async function NotFound() {
  const requested = await rootLang();
  const lang = requested && isLocale(requested) ? requested : primaryLocale;
  const t = getDictionary(lang);

  return (
    <SiteShell lang={lang} page={null}>
      <section className="grid min-h-svh place-items-center content-center gap-8 px-5 pt-28 pb-20 text-center">
        <div aria-hidden className="den">
          <span className="den-eye" />
          <span className="den-eye" />
        </div>
        <div>
          <h1 className="display-lg text-gold">{t.notFound.title}</h1>
          <p className="mt-5 text-xl">{t.notFound.text}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <ActionLink href={pagePath("home", lang)}>{t.nav.home}</ActionLink>
          <ActionLink href={restaurant.menu.url} variant="outline">
            {t.nav.menu}
          </ActionLink>
          <ActionLink href={pagePath("contact", lang)} variant="outline">
            {t.nav.contact}
          </ActionLink>
        </div>
      </section>
    </SiteShell>
  );
}
