import Image from "next/image";
import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { ActionLink } from "@/shared/ui/ActionLink";
import { Pizza } from "@/shared/ui/pizza/Pizza";
import { PizzaBox } from "@/shared/ui/pizza/PizzaBox";

/** The way to the digital menu, dressed as the box it's designed like. The QR goes inside once there is one. */
export function MenuSection({ t }: { t: Dictionary["home"] }) {
  const { url, qr } = restaurant.menu;

  return (
    <section className="menu-track" aria-labelledby="menu-title">
      <div className="menu-stage">
        <div className="menu-copy">
          <h2 id="menu-title" className="display-xl text-tomato">
            {t.menu.title}
          </h2>
          <p className="mt-5 max-w-[34ch] text-xl leading-snug sm:text-2xl">{t.menu.text}</p>
          <ActionLink href={url} icon="menu" variant="ink" className="mt-8">
            {t.menu.cta}
          </ActionLink>
        </div>
        <PizzaBox slogan={t.takeaway.title}>
          {qr ? (
            <figure className="grid h-full place-content-center gap-3 text-center font-semibold">
              <Image src={qr} alt="" className="mx-auto w-3/5 rounded-sm bg-white p-3" />
              <figcaption>{t.menu.scan}</figcaption>
            </figure>
          ) : (
            <Pizza toppings={["artichoke", "parmesan", "ham"]} className="box-pizza" />
          )}
        </PizzaBox>
      </div>
    </section>
  );
}
