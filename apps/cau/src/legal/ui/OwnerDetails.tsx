import { restaurant } from "@/shared/config/restaurant";
import type { Dictionary } from "@/shared/i18n/dictionary";

export function OwnerDetails({ t }: { t: Dictionary["legal"] }) {
  const { address, legalOwner, phone } = restaurant;
  const rows = [
    { label: t.owner, value: legalOwner.name },
    { label: t.taxId, value: legalOwner.taxId },
    { label: t.address, value: `${address.street}, ${address.postalCode} ${address.town} (${address.province})` },
    { label: t.phone, value: phone.label },
    { label: t.email, value: legalOwner.email },
  ];

  return (
    <dl className="mt-10 border-b border-current/20">
      {rows.map(({ label, value }) => (
        <div key={label} className="grid gap-x-6 border-t border-current/20 py-3 sm:grid-cols-[12rem_1fr]">
          <dt className="font-semibold">{label}</dt>
          <dd>{value ?? <em>{t.pending}</em>}</dd>
        </div>
      ))}
    </dl>
  );
}
