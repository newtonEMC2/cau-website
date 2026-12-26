"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/shared/ui/Icon";

interface MobileNavProps {
  labels: { open: string; close: string; nav: string };
  links: { href: string; label: string }[];
}

/** Full-screen navigation on a native popover: Escape, focus and the top layer come with the browser. */
export function MobileNav({ labels, links }: MobileNavProps) {
  const popover = useRef<HTMLElement>(null);
  const close = () => popover.current?.hidePopover();

  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget="mobile-nav"
        aria-label={labels.open}
        className="grid size-11 cursor-pointer place-items-center"
      >
        <Icon name="burger" className="size-7" />
      </button>

      <nav ref={popover} id="mobile-nav" popover="auto" aria-label={labels.nav} className="mobile-nav">
        <button
          type="button"
          onClick={close}
          aria-label={labels.close}
          className="absolute top-3 right-4 grid size-11 cursor-pointer place-items-center"
        >
          <Icon name="close" className="size-7" />
        </button>
        <ul className="grid gap-3">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close} className="font-display text-6xl leading-none font-bold">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
