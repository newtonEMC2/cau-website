"use client";

import { useSyncExternalStore } from "react";
import { openingHours } from "@/shared/config/opening-hours";
import {
  getOpeningStatus,
  intervalsOn,
  toLocalMoment,
  type Interval,
  type OpeningStatus,
} from "@/shared/domain/opening-hours";

const MINUTE = 60_000;
const CHECK_EVERY = 10_000;

export interface OpeningNow {
  readonly date: string;
  readonly status: OpeningStatus;
  readonly today: readonly Interval[];
}

function subscribeToClock(onTick: () => void) {
  const timer = setInterval(onTick, CHECK_EVERY);
  document.addEventListener("visibilitychange", onTick);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onTick);
  };
}

const currentMinute = () => Math.floor(Date.now() / MINUTE);
const unknownMinute = () => null;

/** Null while prerendering, as the page is static and the time isn't known until it reaches the browser. */
export function useOpeningStatus(): OpeningNow | null {
  const minute = useSyncExternalStore(
    subscribeToClock,
    currentMinute,
    unknownMinute,
  );
  if (minute === null) return null;

  const now = toLocalMoment(new Date(minute * MINUTE), openingHours.timeZone);
  return {
    date: now.date,
    status: getOpeningStatus(openingHours, now),
    today: intervalsOn(openingHours, now.date),
  };
}
