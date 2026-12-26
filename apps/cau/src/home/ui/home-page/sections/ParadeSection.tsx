import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { ActionLink } from "@/shared/ui/ActionLink";
import { Pizza } from "@/shared/ui/pizza/Pizza";
import type { Topping } from "@/shared/ui/pizza/toppings";

type PizzaKey = keyof Dictionary["home"]["parade"]["pizzas"];

const HOUSE_PIZZAS: { key: PizzaKey; toppings: Topping[] }[] = [
  { key: "cau", toppings: ["tuna", "onion"] },
  { key: "morunys", toppings: ["onion", "mushroom", "mince"] },
  { key: "busa", toppings: ["artichoke", "parmesan", "ham"] },
  { key: "rustica", toppings: ["bacon", "sobrassada", "egg"] },
  { key: "piteu", toppings: ["blackSausage", "mushroom", "mince", "egg"] },
];

/** Five pizzas rolling past. Without scroll animations it's a row to swipe through. */
export function ParadeSection({ t }: { t: Dictionary["home"] }) {
  return (
    <section className="parade-track" aria-labelledby="parade-title">
      <div className="parade-stage">
        <div className="parade-row">
          <div className="parade-intro">
            <h2 id="parade-title" className="display-xl text-wine-800">
              {t.parade.title}
            </h2>
            <p className="mt-5 max-w-[26ch] text-xl sm:text-2xl">{t.parade.text}</p>
          </div>

          <ul className="contents">
            {HOUSE_PIZZAS.map(({ key, toppings }) => (
              <li key={key} className="parade-item">
                <div className="parade-label">
                  <h3 className="parade-name">{t.parade.pizzas[key].name}</h3>
                  <p className="text-lg font-semibold sm:text-xl">{t.parade.pizzas[key].ingredients}</p>
                </div>
                <Pizza toppings={toppings} className="parade-pizza" />
              </li>
            ))}
          </ul>

          <div className="parade-outro">
            <ActionLink href={restaurant.menu.url} icon="menu">
              {t.menu.cta}
            </ActionLink>
          </div>
        </div>
        <div aria-hidden className="parade-ground" />
      </div>
    </section>
  );
}
