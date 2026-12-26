import type { Interval, OpeningHours } from "@/shared/domain/opening-hours";

const MORNING: Interval = { from: "06:30", to: "14:00" };
const EARLY_EVENING: Interval = { from: "17:00", to: "21:00" };
const EVENING: Interval = { from: "18:00", to: "23:00" };

const HOLIDAY_MORNING: Interval = { from: "08:00", to: "14:00" };
const HOLIDAY_EVENING: Interval = { from: "18:00", to: "24:00" };

const CLOSED: Interval[] = [];
const MORNING_ONLY = [HOLIDAY_MORNING];
const ALL_DAY = [HOLIDAY_MORNING, HOLIDAY_EVENING];

/** Weekly hours as posted on 31 May 2026, holidays as posted on 21 December 2026. */
export const openingHours: OpeningHours = {
  timeZone: "Europe/Madrid",
  weekly: {
    monday: [MORNING, EARLY_EVENING],
    tuesday: [MORNING, EARLY_EVENING],
    wednesday: [MORNING],
    thursday: CLOSED,
    friday: [MORNING, EVENING],
    saturday: [MORNING, EVENING],
    sunday: [MORNING, EVENING],
  },
  // The text over the holiday calendar is in the dictionaries: hours.holidays
  special: [
    { date: "2026-12-21", intervals: MORNING_ONLY },
    { date: "2026-12-22", intervals: MORNING_ONLY },
    { date: "2026-12-23", intervals: MORNING_ONLY },
    { date: "2026-12-24", intervals: MORNING_ONLY },
    { date: "2026-12-25", intervals: CLOSED },
    { date: "2026-12-26", intervals: CLOSED },
    { date: "2026-12-27", intervals: ALL_DAY },
    { date: "2026-12-28", intervals: ALL_DAY },
    { date: "2026-12-29", intervals: ALL_DAY },
    { date: "2026-12-30", intervals: ALL_DAY },
    { date: "2026-12-31", intervals: MORNING_ONLY },
    { date: "2027-01-01", intervals: CLOSED },
    { date: "2027-01-02", intervals: ALL_DAY },
    { date: "2027-01-03", intervals: ALL_DAY },
    { date: "2027-01-04", intervals: ALL_DAY },
    { date: "2027-01-05", intervals: MORNING_ONLY },
    { date: "2027-01-06", intervals: MORNING_ONLY },
    { date: "2027-01-07", intervals: CLOSED },
    { date: "2027-01-08", intervals: ALL_DAY },
    { date: "2027-01-09", intervals: ALL_DAY },
    { date: "2027-01-10", intervals: MORNING_ONLY },
  ],
};
