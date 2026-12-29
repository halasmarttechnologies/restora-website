import { OPENING_HOURS, WHATSAPP } from "@/constants/booking";
import { messages } from "@/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { PRIMARY_BUTTON } from "@/styles/button";

import type { WhatsAppContactProps } from "./whatsapp-contact.types";

const LABEL = "text-xs tracking-[0.04em] text-brand-black/70 uppercase";

/**
 * Restora's number (tap to call), its hours, and a button that opens a WhatsApp chat with
 * `message` already typed. White card, for the off-white page panels.
 */
export function WhatsAppContact({ message, className = "" }: WhatsAppContactProps) {
  const text = messages.whatsapp;

  return (
    <div className={`rounded-lg bg-brand-white p-5 sm:p-6 ${className}`}>
      <dl className="grid gap-5 sm:grid-cols-2">
        <div>
          <dt className={LABEL}>{text.callOrMessage}</dt>
          <dd className="mt-1">
            <a
              href={`tel:+${WHATSAPP.number}`}
              className="text-xl tracking-[-0.01em] whitespace-nowrap underline-offset-4 hover:underline"
            >
              {WHATSAPP.display}
            </a>
          </dd>
        </div>
        <div>
          <dt className={LABEL}>{text.hours}</dt>
          <dd className="mt-1 text-sm leading-relaxed">{OPENING_HOURS}</dd>
        </div>
      </dl>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 ${PRIMARY_BUTTON}`}
      >
        {text.chat}
      </a>
    </div>
  );
}
