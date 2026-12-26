import { pagePath } from "@/app/routes";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { ActionLink } from "@/shared/ui/ActionLink";

const REPEATS = Array.from({ length: 5 }, (_, i) => i);

export function TakeawaySection({ lang, t }: { lang: Locale; t: Dictionary["home"]["takeaway"] }) {
  return (
    <section className="takeaway-band" aria-labelledby="takeaway-title">
      <div className="takeaway-words">
        <h2 id="takeaway-title" className="contents">
          <span>{t.title}</span>
        </h2>
        {REPEATS.map((i) => (
          <span key={i} aria-hidden>
            {t.title}
          </span>
        ))}
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 sm:px-8">
        <p className="max-w-[38ch] text-xl leading-snug font-semibold sm:text-2xl">{t.text}</p>
        <ActionLink href={pagePath("takeaway", lang)} icon="arrow">
          {t.cta}
        </ActionLink>
      </div>
    </section>
  );
}
