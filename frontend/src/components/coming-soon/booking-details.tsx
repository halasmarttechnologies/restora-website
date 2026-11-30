import type { BookingDetailsProps } from "./coming-soon.types";

const LABEL_CLASS = "text-[11px] tracking-[0.25em] text-brand-black/60 uppercase";

/** WhatsApp booking (tap to chat), website, opening hours, offer dates and the partner line. */
export function BookingDetails({
  whatsapp,
  online,
  hoursLabel,
  hours,
  validity,
  partner,
}: BookingDetailsProps) {
  return (
    <div className="mt-16 border-t border-brand-black/60 pt-8 text-left">
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <p className={LABEL_CLASS}>{whatsapp.label}</p>
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-1 mt-2 inline-block py-1 text-2xl tracking-[-0.02em] underline-offset-4 hover:underline"
          >
            {whatsapp.number}
          </a>
        </div>
        <div>
          <p className={LABEL_CLASS}>{online.label}</p>
          <p className="mt-2 text-xl tracking-[-0.01em]">{online.value}</p>
        </div>
        <div>
          <p className={LABEL_CLASS}>{hoursLabel}</p>
          <ul className="mt-2 text-sm leading-relaxed">
            {hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm">{validity}</p>
        </div>
      </div>

      <p className="mt-10 flex items-baseline justify-center gap-4 border-t border-brand-black/15 pt-6">
        <span className={LABEL_CLASS}>{partner.label}</span>
        <span className="text-xl tracking-[-0.02em]">{partner.name}</span>
      </p>
    </div>
  );
}
