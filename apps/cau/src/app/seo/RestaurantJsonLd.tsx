import { pagePath } from "@/app/routes";
import { openingHours } from "@/shared/config/opening-hours";
import { restaurant } from "@/shared/config/restaurant";
import { siteUrl } from "@/shared/config/site-url";
import { groupWeek, type Interval } from "@/shared/domain/opening-hours";
import type { Locale } from "@/shared/i18n/locales";

const capitalise = (word: string) => word[0].toUpperCase() + word.slice(1);

/** Schema.org has no 24:00. */
const toSchemaTimes = ({ from, to }: Interval) => ({ opens: from, closes: to === "24:00" ? "23:59" : to });

const CLOSED_ALL_DAY = { opens: "00:00", closes: "00:00" };

export function RestaurantJsonLd({ lang }: { lang: Locale }) {
  const { address, geo } = restaurant;
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.fullName,
    url: new URL(pagePath("home", lang), siteUrl).href,
    telephone: restaurant.phone.e164,
    servesCuisine: ["Pizza", "Pasta"],
    hasMenu: restaurant.menu.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      postalCode: address.postalCode,
      addressLocality: address.town,
      addressRegion: address.province,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", ...geo },
    sameAs: [restaurant.instagram.href],
    openingHoursSpecification: groupWeek(openingHours.weekly).flatMap(({ days, intervals }) =>
      intervals.map((interval) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.map(capitalise),
        ...toSchemaTimes(interval),
      })),
    ),
    specialOpeningHoursSpecification: openingHours.special.flatMap(({ date, intervals }) =>
      (intervals.length > 0 ? intervals.map(toSchemaTimes) : [CLOSED_ALL_DAY]).map((times) => ({
        "@type": "OpeningHoursSpecification",
        validFrom: date,
        validThrough: date,
        ...times,
      })),
    ),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
