import type { StaticImageData } from "next/image";

const MAPS_PLACE = encodeURIComponent(
  "Pizzeria El Cau, Carrer de Sant Nicolau 22, 25282 Sant Llorenç de Morunys",
);

interface DigitalMenu {
  readonly url: string;
  /** Import the QR image and set it here: it shows up inside the pizza box on Home. */
  readonly qr: StaticImageData | null;
}

interface LegalOwner {
  readonly name: string | null;
  readonly taxId: string | null;
  readonly email: string | null;
}

// TODO: replace with the digital menu's link. Until then it opens the menu they have on Instagram.
const menu: DigitalMenu = {
  url: "https://www.instagram.com/stories/highlights/18035063321309637/",
  qr: null,
};

// TODO: the restaurant has to provide these. The legal pages show them as pending while they are null.
const legalOwner: LegalOwner = { name: null, taxId: null, email: null };

export const restaurant = {
  name: "El Cau",
  fullName: "Pizzeria El Cau",
  phone: { label: "973 49 25 63", href: "tel:+34973492563", e164: "+34973492563" },
  address: {
    street: "Carrer de Sant Nicolau, 22",
    postalCode: "25282",
    town: "Sant Llorenç de Morunys",
    province: "Lleida",
    country: "ES",
  },
  geo: { latitude: 42.1366465, longitude: 1.5913279 },
  instagram: {
    label: "@pizzeria_el_cau",
    href: "https://www.instagram.com/pizzeria_el_cau/",
  },
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_PLACE}`,
  reviewsHref: `https://www.google.com/maps/search/?api=1&query=${MAPS_PLACE}`,
  menu,
  legalOwner,
} as const;
