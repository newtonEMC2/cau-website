import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { findInnerPage, innerPageParams, type InnerPageKey } from "@/app/routes";
import { buildPageMetadata } from "@/app/seo/page-metadata";
import { RestaurantJsonLd } from "@/app/seo/RestaurantJsonLd";
import { SiteShell } from "@/app/shell/SiteShell";
import ContactPage from "@/contact/ui/ContactPage";
import LegalNoticePage from "@/legal/ui/LegalNoticePage";
import PrivacyPage from "@/legal/ui/PrivacyPage";
import { isLocale, type Locale } from "@/shared/i18n/locales";
import TakeawayPage from "@/takeaway/ui/TakeawayPage";

/** Slugs are translated, so one route serves every inner page and app/routes.ts says which one it is. */
const pages: Record<InnerPageKey, ComponentType<{ lang: Locale }>> = {
  takeaway: TakeawayPage,
  contact: ContactPage,
  legalNotice: LegalNoticePage,
  privacy: PrivacyPage,
};

type Props = PageProps<"/[lang]/[...slug]">;

export const generateStaticParams = innerPageParams;

async function resolvePage(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return null;
  const page = findInnerPage(lang, slug);
  return page ? { lang, page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = await resolvePage(params);
  return route ? buildPageMetadata(route.page, route.lang) : {};
}

export default async function Page({ params }: Props) {
  const route = await resolvePage(params);
  if (!route) notFound();

  const Content = pages[route.page];
  return (
    <SiteShell lang={route.lang} page={route.page}>
      {route.page === "contact" && <RestaurantJsonLd lang={route.lang} />}
      <Content lang={route.lang} />
    </SiteShell>
  );
}
