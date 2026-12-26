import { restaurant } from "@/shared/config/restaurant";
import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { ActionLink } from "@/shared/ui/ActionLink";
import { HolidayHours } from "@/shared/ui/HolidayHours";
import { OpeningStatus } from "@/shared/ui/OpeningStatus";
import { Pizza, PizzaArt } from "@/shared/ui/pizza/Pizza";
import { PizzaBox } from "@/shared/ui/pizza/PizzaBox";
import { WeekHours } from "@/shared/ui/WeekHours";

export default function TakeawayPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const { takeaway } = t;
  const stepLinks = [
    { href: restaurant.menu.url, label: t.home.menu.cta },
    { href: restaurant.phone.href, label: restaurant.phone.label },
    { href: restaurant.directionsHref, label: t.nav.directions },
  ];

  return (
    <>
      <PizzaArt />
      <section className="kraft pt-28 pb-20 sm:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h1 className="display-xl text-tomato">{takeaway.title}</h1>
            <p className="mt-5 max-w-[30ch] text-xl leading-snug sm:text-2xl">{takeaway.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href={restaurant.phone.href} icon="phone" variant="ink">
                {restaurant.phone.label}
              </ActionLink>
              <ActionLink href={restaurant.menu.url} icon="menu" variant="outline">
                {t.home.menu.cta}
              </ActionLink>
            </div>
          </div>
          <div className="box-opens-on-load">
            <PizzaBox slogan={takeaway.title}>
              <Pizza toppings={["onion", "mushroom", "mince"]} className="box-pizza" />
            </PizzaBox>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 text-wine-900 sm:py-28">
        <ol className="mx-auto grid max-w-7xl gap-x-12 gap-y-14 px-5 sm:px-8 md:grid-cols-3">
          {takeaway.steps.map((step, i) => (
            <li key={step.title} className="reveal">
              <span aria-hidden className="font-display text-[7rem] leading-[0.8] font-bold text-ember">
                {i + 1}
              </span>
              <h2 className="mt-5 font-display text-5xl leading-none font-bold">{step.title}</h2>
              <p className="mt-3 max-w-[32ch] text-lg">{step.text}</p>
              <a
                href={stepLinks[i].href}
                className="mt-2 inline-block py-2 font-bold text-tomato underline decoration-2 underline-offset-4 hover:text-wine-900"
              >
                {stepLinks[i].label}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-wine-900 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-x-20 gap-y-14 px-5 sm:px-8 lg:grid-cols-2">
          <div className="reveal">
            <h2 className="display-lg text-gold">{takeaway.when}</h2>
            <OpeningStatus labels={t.hours} className="mt-5 text-xl" />
            <WeekHours labels={t.hours} className="mt-6 border-b border-current/20 text-lg" />
          </div>
          <HolidayHours labels={t.hours} className="reveal" />
        </div>
      </section>
    </>
  );
}
