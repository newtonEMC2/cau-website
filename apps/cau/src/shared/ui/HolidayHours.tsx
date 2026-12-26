"use client";

import { useOpeningStatus } from "@/shared/application/use-opening-status";
import { openingHours } from "@/shared/config/opening-hours";
import { WEEKDAYS, weekdayOf, type SpecialDay } from "@/shared/domain/opening-hours";
import { formatCompactInterval, type HoursLabels } from "@/shared/i18n/format-hours";

/** The dates with special hours, as a calendar. It goes away by itself after the last one. */
export function HolidayHours({ labels, className = "" }: { labels: HoursLabels; className?: string }) {
  const today = useOpeningStatus()?.date ?? null;
  const days = openingHours.special;
  const last = days.at(-1);
  if (!last || (today && last.date < today)) return null;

  const firstColumn = WEEKDAYS.indexOf(weekdayOf(days[0].date)) + 1;

  return (
    <section className={className}>
      <h3 className="font-display text-4xl leading-none font-bold sm:text-5xl">{labels.holidays.title}</h3>
      <p className="mt-3 max-w-[46ch]">{labels.holidays.text}</p>

      <div aria-hidden className="mt-6 grid grid-cols-7 gap-1 text-center text-xs font-semibold sm:gap-1.5">
        {WEEKDAYS.map((day) => (
          <span key={day}>{labels.shortDays[day]}</span>
        ))}
      </div>
      <ol className="mt-1.5 grid grid-cols-7 gap-1 sm:gap-1.5">
        {days.map((day, i) => (
          <HolidayCell
            key={day.date}
            day={day}
            labels={labels}
            isToday={day.date === today}
            isPast={today !== null && day.date < today}
            column={i === 0 ? firstColumn : undefined}
          />
        ))}
      </ol>
      <p className="mt-4 font-display text-2xl">{labels.holidays.greeting}</p>
    </section>
  );
}

interface HolidayCellProps {
  day: SpecialDay;
  labels: HoursLabels;
  isToday: boolean;
  isPast: boolean;
  column?: number;
}

function HolidayCell({ day, labels, isToday, isPast, column }: HolidayCellProps) {
  const isClosed = day.intervals.length === 0;
  const tone = isClosed ? "bg-wine-800 text-cream" : "bg-cream text-wine-900";
  const outline = isToday ? "outline-3 outline-offset-2 outline-gold" : "";

  return (
    <li
      style={column ? { gridColumnStart: column } : undefined}
      aria-current={isToday ? "date" : undefined}
      className={`flex min-h-18 flex-col rounded-xs p-1 sm:min-h-22 sm:p-2 ${tone} ${outline} ${isPast ? "opacity-40" : ""}`}
    >
      <span className="sr-only">{labels.days[weekdayOf(day.date)]} </span>
      <span className="font-display text-xl leading-none font-bold sm:text-2xl">{Number(day.date.slice(8))}</span>
      <span className="mt-auto text-[0.625rem] leading-tight font-semibold sm:text-xs">
        {isClosed
          ? labels.closed
          : day.intervals.map((interval) => (
              <span key={interval.from} className="block">
                {formatCompactInterval(interval)}
              </span>
            ))}
      </span>
    </li>
  );
}
