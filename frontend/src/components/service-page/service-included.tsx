import { messages } from "@/i18n";
import { MUTED_LABEL } from "@/styles/typography";

const LABEL_ID = "service-included-label";

/** "What's included" checklist in the hero. */
export function ServiceIncluded({ items }: { readonly items: readonly string[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-6">
      <p id={LABEL_ID} className={MUTED_LABEL}>
        {messages.booking.included}
      </p>
      <ul aria-labelledby={LABEL_ID} className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
