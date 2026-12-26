import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/app/seo/page-metadata";
import { RestaurantJsonLd } from "@/app/seo/RestaurantJsonLd";
import { SiteShell } from "@/app/shell/SiteShell";
import HomePage from "@/home/ui/HomePage";
import { isLocale } from "@/shared/i18n/locales";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? buildPageMetadata("home", lang) : {};
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <SiteShell lang={lang} page="home">
      <RestaurantJsonLd lang={lang} />
      <HomePage lang={lang} />
    </SiteShell>
  );
}
