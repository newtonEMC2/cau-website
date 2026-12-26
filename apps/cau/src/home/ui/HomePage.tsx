import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { PizzaArt } from "@/shared/ui/pizza/Pizza";
import { BuilderSection } from "./home-page/sections/BuilderSection";
import { DaySection } from "./home-page/sections/DaySection";
import { DoorSection } from "./home-page/sections/DoorSection";
import { MenuSection } from "./home-page/sections/MenuSection";
import { ParadeSection } from "./home-page/sections/ParadeSection";
import { TakeawaySection } from "./home-page/sections/TakeawaySection";
import { VisitSection } from "./home-page/sections/VisitSection";

export default function HomePage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <>
      <PizzaArt />
      <DoorSection t={t} />
      <BuilderSection t={t.home.builder} />
      <ParadeSection t={t.home} />
      <MenuSection t={t.home} />
      <DaySection t={t} />
      <VisitSection t={t} />
      <TakeawaySection lang={lang} t={t.home.takeaway} />
    </>
  );
}
