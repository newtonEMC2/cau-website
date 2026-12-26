"use client";

import type { ReactNode } from "react";
import { useOpeningStatus } from "@/shared/application/use-opening-status";

/** Exposes whether the restaurant is open as data-opening, so CSS can switch the lights on or off. */
export function OpeningState({ className, children }: { className?: string; children: ReactNode }) {
  const now = useOpeningStatus();
  const opening = now === null ? "unknown" : now.status.isOpen ? "open" : "closed";

  return (
    <div className={className} data-opening={opening}>
      {children}
    </div>
  );
}
