import { getDictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/locales";
import { LegalPage } from "./LegalPage";
import { OwnerDetails } from "./OwnerDetails";

export default function LegalNoticePage({ lang }: { lang: Locale }) {
  const { legal } = getDictionary(lang);

  return (
    <LegalPage title={legal.notice.title} sections={legal.notice.sections}>
      <OwnerDetails t={legal} />
    </LegalPage>
  );
}
