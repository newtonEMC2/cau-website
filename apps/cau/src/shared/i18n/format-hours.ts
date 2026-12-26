import {
  addDays,
  weekdayOf,
  type DayGroup,
  type Interval,
  type OpeningStatus,
} from "@/shared/domain/opening-hours";
import type { Dictionary } from "./ca";

export type HoursLabels = Dictionary["hours"];

/** "{time}" placeholders keep the dictionaries as plain data, so Client Components can receive them. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

/** "06:30" → "6:30", "24:00" → "0:00" */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":");
  return `${Number(hours) % 24}:${minutes}`;
}

/** For tight spots: "18:00", "24:00" → "18–24" */
export function formatCompactInterval({ from, to }: Interval): string {
  const compact = (time: string) => time.replace(/^0/, "").replace(":00", "");
  return `${compact(from)}–${compact(to)}`;
}

export function formatIntervals(intervals: readonly Interval[]): string {
  return intervals
    .map(({ from, to }) => `${formatTime(from)}–${formatTime(to)}`)
    .join(" · ");
}

export function formatDays({ days }: DayGroup, labels: HoursLabels): string {
  const first = labels.days[days[0]];
  const last = labels.days[days[days.length - 1]];
  if (days.length === 1) return first;
  return fill(days.length === 2 ? labels.pair : labels.range, { first, last });
}

/** What goes after "Open" or "Closed": until when, or when it opens next. */
export function formatStatusDetail(
  status: OpeningStatus,
  today: string,
  labels: HoursLabels,
): string {
  if (status.isOpen) {
    return fill(labels.until, { time: formatTime(status.closesAt) });
  }
  if (!status.next) return "";

  const { daysAhead, at } = status.next;
  const time = formatTime(at);
  if (daysAhead === 0) return fill(labels.opensToday, { time });
  if (daysAhead === 1) return fill(labels.opensTomorrow, { time });
  const day = labels.onDay[weekdayOf(addDays(today, daysAhead))];
  return fill(labels.opensOn, { day, time });
}
