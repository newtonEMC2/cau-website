import { restaurant } from "@/shared/config/restaurant";
import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { ActionLink } from "@/shared/ui/ActionLink";
import { HolidayHours } from "@/shared/ui/HolidayHours";
import { OpeningStatus, TodayHours } from "@/shared/ui/OpeningStatus";
import { TownMap } from "@/shared/ui/TownMap";
import { WeekHours } from "@/shared/ui/WeekHours";

export default function ContactPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const { address, phone, instagram } = restaurant;

  return (
    <>
      <section className="bg-wine-900 pt-28 pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="display-xl text-gold">{t.contact.title}</h1>
          <OpeningStatus labels={t.hours} className="mt-6 text-xl sm:text-3xl" />
          <TodayHours labels={t.hours} className="mt-1 text-lg opacity-80 sm:text-xl" />

          <div className="mt-14 grid gap-x-20 gap-y-14 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl leading-none font-bold sm:text-5xl">{t.hours.regular}</h2>
              <WeekHours labels={t.hours} className="mt-5 border-b border-current/20 text-lg" />
            </div>
            <HolidayHours labels={t.hours} />
          </div>
        </div>
      </section>

      <TownMap alt={t.contact.mapAlt} label={t.nav.directions} className="h-[60svh] min-h-96 lg:h-[85svh]" />

      <section className="bg-cream py-20 text-wine-900 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-14 px-5 sm:px-8 md:grid-cols-3">
          <div className="reveal">
            <h2 className="font-display text-5xl leading-none font-bold">{t.contact.address}</h2>
            <address className="mt-4 text-lg not-italic">
              {address.street}
              <br />
              {address.postalCode} {address.town}
              <br />
              {address.province}
            </address>
            <ActionLink href={restaurant.directionsHref} icon="directions" variant="ink" className="mt-6">
              {t.nav.directions}
            </ActionLink>
          </div>
          <div className="reveal">
            <h2 className="font-display text-5xl leading-none font-bold">{t.contact.phone}</h2>
            <p className="mt-4 max-w-[30ch] text-lg">{t.contact.phoneText}</p>
            <ActionLink href={phone.href} icon="phone" variant="ink" className="mt-6">
              {phone.label}
            </ActionLink>
          </div>
          <div className="reveal">
            <h2 className="font-display text-5xl leading-none font-bold">{t.contact.instagram}</h2>
            <p className="mt-4 max-w-[30ch] text-lg">{t.contact.instagramText}</p>
            <ActionLink href={instagram.href} variant="ink" className="mt-6">
              {instagram.label}
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
