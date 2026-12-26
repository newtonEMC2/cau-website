import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { ActionLink } from "@/shared/ui/ActionLink";
import { HolidayHours } from "@/shared/ui/HolidayHours";
import { OpeningStatus } from "@/shared/ui/OpeningStatus";
import { TownMap } from "@/shared/ui/TownMap";
import { WeekHours } from "@/shared/ui/WeekHours";

export function VisitSection({ t }: { t: Dictionary }) {
  const { address } = restaurant;

  return (
    <section className="bg-wine-900" aria-labelledby="visit-title">
      <TownMap alt={t.contact.mapAlt} label={t.nav.directions} className="h-[70svh] min-h-96 lg:h-[88svh]" />

      <div className="mx-auto grid max-w-7xl gap-x-20 gap-y-14 px-5 py-20 sm:px-8 lg:grid-cols-2">
        <div className="reveal">
          <h2 id="visit-title" className="display-lg text-gold">
            {t.home.visit.title}
          </h2>
          <p className="mt-5 max-w-[36ch] text-xl leading-snug">{t.home.visit.text}</p>
          <address className="mt-6 text-xl font-bold not-italic">
            {address.street}
            <br />
            {address.postalCode} {address.town}
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href={restaurant.directionsHref} icon="directions">
              {t.nav.directions}
            </ActionLink>
            <ActionLink href={restaurant.reviewsHref} variant="outline">
              {t.home.visit.reviews}
            </ActionLink>
          </div>
        </div>

        <div className="reveal">
          <h3 className="font-display text-4xl leading-none font-bold sm:text-5xl">{t.hours.regular}</h3>
          <OpeningStatus labels={t.hours} className="mt-4 text-xl" />
          <WeekHours labels={t.hours} className="mt-5 border-b border-current/20 text-lg" />
        </div>

        <HolidayHours labels={t.hours} className="reveal lg:col-span-2" />
      </div>
    </section>
  );
}
