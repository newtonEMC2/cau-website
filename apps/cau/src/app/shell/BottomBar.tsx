import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { Icon } from "@/shared/ui/Icon";

/** Phones only: the three things most visitors come for, always within reach of the thumb. */
export function BottomBar({ t }: { t: Dictionary }) {
  const actions = [
    { href: restaurant.menu.url, icon: "menu", label: t.nav.menu },
    { href: restaurant.directionsHref, icon: "directions", label: t.nav.directions },
    { href: restaurant.phone.href, icon: "phone", label: t.nav.call },
  ] as const;

  return (
    <nav aria-label={t.nav.shortcuts} className="bottom-bar">
      {actions.map(({ href, icon, label }) => (
        <a
          key={icon}
          href={href}
          className="flex flex-col items-center justify-center gap-1 text-xs font-semibold last:bg-gold last:text-wine-950"
        >
          <Icon name={icon} />
          {label}
        </a>
      ))}
    </nav>
  );
}
