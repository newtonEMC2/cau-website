import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { LegalPage } from "./LegalPage";
import { OwnerDetails } from "./OwnerDetails";

export default function PrivacyPage({ lang }: { lang: Locale }) {
  const { legal } = getDictionary(lang);

  return (
    <LegalPage title={legal.privacy.title} sections={legal.privacy.sections}>
      <OwnerDetails t={legal} />
    </LegalPage>
  );
}
