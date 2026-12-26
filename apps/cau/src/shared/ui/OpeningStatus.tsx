"use client";

import { useOpeningStatus } from "@/shared/application/use-opening-status";
import { formatIntervals, formatStatusDetail, type HoursLabels } from "@/shared/i18n/format-hours";

/** "Open · until 14:00". Keeps its line while the time is unknown, so nothing moves. */
export function OpeningStatus({ labels, className = "" }: { labels: HoursLabels; className?: string }) {
  const now = useOpeningStatus();
  if (!now) return <p className={className}>&nbsp;</p>;

  const { isOpen } = now.status;
  return (
    <p className={className}>
      <span
        aria-hidden
        className={`mr-2 inline-block size-2.5 rounded-full ${isOpen ? "bg-basil" : "bg-ember"}`}
      />
      <strong>{isOpen ? labels.open : labels.closed}</strong>
      {", "}
      {formatStatusDetail(now.status, now.date, labels)}
    </p>
  );
}

export function TodayHours({ labels, className = "" }: { labels: HoursLabels; className?: string }) {
  const now = useOpeningStatus();
  if (!now) return <p className={className}>&nbsp;</p>;

  return (
    <p className={className}>
      {now.today.length > 0 ? `${labels.today}: ${formatIntervals(now.today)}` : labels.todayClosed}
    </p>
  );
}

/** The sign over the door. */
export function OpeningWord({ labels }: { labels: HoursLabels }) {
  const now = useOpeningStatus();
  if (!now) return null;
  return now.status.isOpen ? labels.open : labels.closed;
}
