export const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

/** "HH:MM" within one day. Midnight at the end of the day is "24:00". */
export interface Interval {
  readonly from: string;
  readonly to: string;
}

export type WeeklyHours = Readonly<Record<Weekday, readonly Interval[]>>;

/** Hours that replace the weekly ones on one date. No intervals means closed. */
export interface SpecialDay {
  /** YYYY-MM-DD */
  readonly date: string;
  readonly intervals: readonly Interval[];
}

export interface OpeningHours {
  readonly timeZone: string;
  readonly weekly: WeeklyHours;
  readonly special: readonly SpecialDay[];
}

/** A date and time on the restaurant's own clock, wherever the visitor is. */
export interface LocalMoment {
  readonly date: string;
  readonly minutes: number;
}

export interface NextOpening {
  readonly date: string;
  readonly daysAhead: number;
  readonly at: string;
}

export type OpeningStatus =
  | { readonly isOpen: true; readonly closesAt: string }
  | { readonly isOpen: false; readonly next: NextOpening | null };

export interface DayGroup {
  readonly days: readonly Weekday[];
  readonly intervals: readonly Interval[];
}

const MORNING_ENDS = 15 * 60;
const DAYS_TO_LOOK_AHEAD = 21;

export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isMorning({ from }: Interval): boolean {
  return toMinutes(from) < MORNING_ENDS;
}

export function toLocalMoment(instant: Date, timeZone: string): LocalMoment {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((candidate) => candidate.type === type)?.value ?? "";

  return {
    date: `${part("year")}-${part("month")}-${part("day")}`,
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  };
}

export function addDays(date: string, days: number): string {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function weekdayOf(date: string): Weekday {
  const sundayFirst = new Date(`${date}T00:00:00Z`).getUTCDay();
  return WEEKDAYS[(sundayFirst + 6) % 7];
}

export function intervalsOn(
  hours: OpeningHours,
  date: string,
): readonly Interval[] {
  const special = hours.special.find((day) => day.date === date);
  return special?.intervals ?? hours.weekly[weekdayOf(date)];
}

export function getOpeningStatus(
  hours: OpeningHours,
  now: LocalMoment,
): OpeningStatus {
  const current = intervalsOn(hours, now.date).find(
    ({ from, to }) =>
      toMinutes(from) <= now.minutes && now.minutes < toMinutes(to),
  );
  if (current) return { isOpen: true, closesAt: current.to };

  return { isOpen: false, next: findNextOpening(hours, now) };
}

function findNextOpening(
  hours: OpeningHours,
  now: LocalMoment,
): NextOpening | null {
  for (let daysAhead = 0; daysAhead <= DAYS_TO_LOOK_AHEAD; daysAhead++) {
    const date = addDays(now.date, daysAhead);
    const upcoming = intervalsOn(hours, date).find(
      ({ from }) => daysAhead > 0 || toMinutes(from) > now.minutes,
    );
    if (upcoming) return { date, daysAhead, at: upcoming.from };
  }
  return null;
}

/** Joins consecutive days that share the same hours: Monday to Wednesday, Friday to Sunday… */
export function groupWeek(
  weekly: WeeklyHours,
  include: (interval: Interval) => boolean = () => true,
): DayGroup[] {
  const groups: { days: Weekday[]; intervals: readonly Interval[] }[] = [];

  for (const day of WEEKDAYS) {
    const intervals = weekly[day].filter(include);
    const previous = groups.at(-1);
    if (previous && isSameHours(previous.intervals, intervals)) {
      previous.days.push(day);
    } else {
      groups.push({ days: [day], intervals });
    }
  }
  return groups;
}

function isSameHours(a: readonly Interval[], b: readonly Interval[]): boolean {
  return (
    a.length === b.length &&
    a.every(({ from, to }, i) => from === b[i].from && to === b[i].to)
  );
}
