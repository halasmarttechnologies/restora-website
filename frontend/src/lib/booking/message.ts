import { WHATSAPP } from "@/constants/booking";
import { messages } from "@/i18n";

import { activeOffer, formatAed, quote, type Quote } from "./pricing";
import { formatBookingDate, formatTime } from "./schedule";
import type { Booking } from "./validate";

const MIDNIGHT = 24 * 60;

/** The quote line: total, the per-person split for groups, and the offer's usual price. */
function quoteText(price: Quote | null, offerName: string | undefined): string {
  const text = messages.bookingMessage;
  if (!price) return text.priceOnRequest;

  const details = [
    ...(price.guests > 1 ? [text.perPersonDetail(price.guests, formatAed(price.perPerson))] : []),
    ...(price.offer && offerName
      ? [text.offerDetail(offerName, formatAed(price.regularTotal))]
      : []),
  ];
  const total = formatAed(price.total);
  return details.length > 0 ? `${total} (${details.join(", ")})` : total;
}

/**
 * The booking as a WhatsApp message to Restora. Labels are bold (`*Label:*`); everything the
 * visitor typed was cleaned of formatting marks by `validateBooking`, so it can't imitate a
 * label. The price comes from the price list, never from the form.
 */
export function bookingMessage(booking: Booking, reference: string, now: Date | null): string {
  const text = messages.bookingMessage;
  const line = (label: string, value: string) => `*${label}:* ${value}`;
  const time = booking.time === MIDNIGHT ? text.midnight : text.uaeTime(formatTime(booking.time));

  return [
    text.greeting,
    "",
    line(text.reference, reference),
    line(text.treatment, booking.service.name),
    line(text.duration, messages.booking.minutes(booking.minutes)),
    line(text.guests, messages.booking.guestCount(booking.guests)),
    line(text.date, formatBookingDate(booking.date)),
    line(text.time, time),
    line(
      text.quote,
      quoteText(quote(booking.minutes, booking.guests, now), activeOffer(now)?.name),
    ),
    "",
    line(text.name, booking.name),
    line(text.location, `${booking.address}, ${booking.emirate}`),
    ...(booking.therapist ? [line(text.therapist, booking.therapist)] : []),
    ...(booking.notes ? [`*${text.notes}:*`, booking.notes] : []),
  ].join("\n");
}

/** A wa.me link that opens a chat with Restora with `text` already typed. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;
}

/** No 0/O, 1/I/L: a reference read aloud or copied by hand can't be misread. */
const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/**
 * A short handle for one booking ("RST-7K2Q9M"), so the visitor and the team can refer to it.
 * Not a secret: it only labels the message.
 */
export function bookingReference(
  random: Uint8Array = crypto.getRandomValues(new Uint8Array(6)),
): string {
  const characters = Array.from(
    random,
    (byte) => REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length],
  );
  return `RST-${characters.join("")}`;
}
