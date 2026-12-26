import { openingHours } from "@/shared/config/opening-hours";
import { groupWeek } from "@/shared/domain/opening-hours";
import { formatDays, formatIntervals, type HoursLabels } from "@/shared/i18n/format-hours";

export function WeekHours({ labels, className = "" }: { labels: HoursLabels; className?: string }) {
  return (
    <dl className={className}>
      {groupWeek(openingHours.weekly).map((group) => (
        <div
          key={group.days[0]}
          className="flex items-baseline justify-between gap-6 border-t border-current/20 py-3"
        >
          <dt className="first-letter:uppercase">{formatDays(group, labels)}</dt>
          <dd className="flex flex-wrap justify-end gap-x-5 font-semibold whitespace-nowrap">
            {group.intervals.length > 0
              ? group.intervals.map((interval) => <span key={interval.from}>{formatIntervals([interval])}</span>)
              : labels.closed}
          </dd>
        </div>
      ))}
    </dl>
  );
}
