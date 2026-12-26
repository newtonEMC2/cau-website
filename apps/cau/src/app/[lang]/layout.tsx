import type { Metadata, Viewport } from "next";
import { Grenze_Gotisch, Schibsted_Grotesk } from "next/font/google";
import { siteUrl } from "@/shared/config/site-url";
import { isLocale, locales, primaryLocale } from "@/shared/i18n/locales";
import "../globals.css";

const grenze = Grenze_Gotisch({ subsets: ["latin"], variable: "--font-grenze" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

export const metadata: Metadata = { metadataBase: siteUrl };
export const viewport: Viewport = { themeColor: "#1a090b", viewportFit: "cover" };

/** The whole site is static. It also makes unknown URLs answer 404, instead of 200 with the error streamed later. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  return (
    <html lang={isLocale(lang) ? lang : primaryLocale} className={`${grenze.variable} ${schibsted.variable}`}>
      <body>{children}</body>
    </html>
  );
}
