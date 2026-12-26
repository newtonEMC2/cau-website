import type { CSSProperties } from "react";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { Pizza } from "@/shared/ui/pizza/Pizza";
import type { Topping } from "@/shared/ui/pizza/toppings";

/** The 4 estacions, in the order the steps of the dictionary add its ingredients. */
const FOUR_SEASONS: Topping[] = ["artichoke", "onion", "olive", "mushroom"];

/** Their pizzas are priced by number of ingredients, so this one is made by counting them. */
export function BuilderSection({ t }: { t: Dictionary["home"]["builder"] }) {
  return (
    <section className="builder-track" aria-labelledby="builder-title">
      <div className="builder-stage">
        <h2 id="builder-title" className="builder-title">
          {t.title}
        </h2>
        <ol className="builder-steps">
          {t.steps.map((step, i) => (
            <li key={step.count} className="builder-step" style={{ "--step": i } as CSSProperties}>
              <span aria-hidden className="builder-count">
                {step.count}
              </span>
              <div>
                <h3 className="font-display text-4xl leading-none font-bold sm:text-6xl">{step.name}</h3>
                <p className="mt-2 max-w-[30ch] text-lg leading-snug sm:mt-3 sm:text-xl">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="builder-pizza">
          <div className="pizza-board" />
          <Pizza toppings={FOUR_SEASONS} className="builder-pizza-turn" />
        </div>
      </div>
    </section>
  );
}
