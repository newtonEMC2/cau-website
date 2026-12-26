import { openingHours } from "@/shared/config/opening-hours";
import { groupWeek, isMorning, type Interval } from "@/shared/domain/opening-hours";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { formatDays, formatIntervals, type HoursLabels } from "@/shared/i18n/format-hours";
import { ValleyScene } from "../scenes/ValleyScene";

/** One day in the valley, from the first coffee to the last pizza, with the hours of each half. */
export function DaySection({ t }: { t: Dictionary }) {
  const day = t.home.day;

  return (
    <section className="day-track" aria-labelledby="day-title">
      <div className="day-stage">
        <div aria-hidden className="day-sky">
          <div className="sun" />
          <ValleyScene />
        </div>
        <h2 id="day-title" className="sr-only">
          {day.title}
        </h2>
        <div className="day-parts">
          <DayPart
            className="day-morning"
            title={day.morning}
            text={day.morningText}
            labels={t.hours}
            include={isMorning}
          />
          <DayPart
            className="day-evening"
            title={day.evening}
            text={day.eveningText}
            labels={t.hours}
            include={(interval) => !isMorning(interval)}
          />
        </div>
      </div>
    </section>
  );
}

interface DayPartProps {
  className: string;
  title: string;
  text: string;
  labels: HoursLabels;
  include: (interval: Interval) => boolean;
}

function DayPart({ className, title, text, labels, include }: DayPartProps) {
  const groups = groupWeek(openingHours.weekly, include).filter((group) => group.intervals.length > 0);

  return (
    <div className={className}>
      <h3 className="display-xl">{title}</h3>
      <p className="mt-3 text-lg sm:text-2xl">{text}</p>
      <dl className="mt-5 inline-grid gap-1 text-left sm:text-xl">
        {groups.map((group) => (
          <div key={group.days[0]} className="flex justify-between gap-6">
            <dt className="first-letter:uppercase">{formatDays(group, labels)}</dt>
            <dd className="font-bold">{formatIntervals(group.intervals)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
