import Image from "next/image";
import { restaurant } from "@/shared/config/restaurant";

/** A static map that opens the maps app, so no third party sets cookies here. The restaurant is at its centre. */
export function TownMap({ alt, label, className = "" }: { alt: string; label: string; className?: string }) {
  return (
    <a
      href={restaurant.directionsHref}
      aria-label={`${label}: ${restaurant.address.street}, ${restaurant.address.town}`}
      className={`town-map group ${className}`}
    >
      <Image src="/map.svg" alt={alt} width={1200} height={900} unoptimized className="town-map-image" />
      <span aria-hidden className="town-map-pin">
        <span className="town-map-pin-seal">Cau</span>
      </span>
      <small className="absolute right-2 bottom-1.5 text-[0.6875rem] text-cream/80">© OpenStreetMap</small>
    </a>
  );
}
