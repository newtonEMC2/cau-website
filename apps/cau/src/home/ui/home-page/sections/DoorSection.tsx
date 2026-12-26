import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { ActionLink } from "@/shared/ui/ActionLink";
import { Icon } from "@/shared/ui/Icon";
import { OpeningState } from "@/shared/ui/OpeningState";
import { OpeningStatus, OpeningWord, TodayHours } from "@/shared/ui/OpeningStatus";
import { RoomShell, RoomTables } from "../scenes/RoomScene";
import { DoorLeaf, StreetScene } from "../scenes/StreetScene";

/** The street, the door and, on scroll, the way in. Lit when the restaurant is open, dark when it isn't. */
export function DoorSection({ t }: { t: Dictionary }) {
  const { address, phone } = restaurant;

  return (
    <section className="door-track" aria-labelledby="hero-title">
      <OpeningState className="door-stage">
        <div className="scene-box room-layer room-shell">
          <RoomShell />
        </div>
        <div className="scene-box room-layer room-tables-far">
          <RoomTables depth={1.45} />
        </div>
        <div className="scene-box room-layer room-tables-near">
          <RoomTables depth={2.3} />
        </div>
        <div aria-hidden className="room-shade" />

        <div className="scene-box street">
          <StreetScene sign={<OpeningWord labels={t.hours} />} />
          <div className="doorway">
            <DoorLeaf side="left" />
            <DoorLeaf side="right" />
          </div>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-el">El</span> <span className="hero-cau">Cau</span>
            <span className="sr-only">. {t.home.hero.kind}</span>
          </h1>
          <p aria-hidden className="door-hint">
            {t.home.hero.scroll}
            <Icon name="down" className="size-4" />
          </p>
        </div>

        <div className="doorstep">
          <div>
            <p className="font-display text-xl leading-tight font-semibold text-gold sm:text-2xl">{t.home.hero.kind}</p>
            <OpeningStatus labels={t.hours} className="mt-1 text-lg" />
            <TodayHours labels={t.hours} className="opacity-80" />
          </div>
          <address className="not-italic">
            <a href={restaurant.directionsHref} className="inline-block hover:text-gold">
              {address.street}
              <span className="hidden sm:inline">
                <br />
                {address.postalCode} {address.town}
              </span>
            </a>
            <a href={phone.href} className="block font-bold hover:text-gold sm:mt-1 sm:text-xl">
              {phone.label}
            </a>
          </address>
          <div className="hidden justify-end gap-3 lg:flex">
            <ActionLink href={restaurant.menu.url} variant="outline" icon="menu">
              {t.nav.menu}
            </ActionLink>
            <ActionLink href={phone.href} icon="phone">
              {t.nav.call}
            </ActionLink>
          </div>
        </div>
      </OpeningState>

      <div className="room-copy">
        <h2 className="display-xl">{t.home.room.title}</h2>
        <p className="mt-6 max-w-[34ch] text-xl leading-snug text-balance sm:text-3xl">{t.home.room.text}</p>
      </div>
    </section>
  );
}
