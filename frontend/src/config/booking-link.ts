// Relative import: next.config.ts runs this before the "@/" paths exist.
import { BOOKING_URL, WHATSAPP } from "../constants/booking";

/**
 * Where visitors are sent to book and pay: only Fresha's own addresses. A booking link that
 * points anywhere else could lead visitors to a fake payment page, so the build refuses it.
 */
const TRUSTED_BOOKING_HOSTS: readonly string[] = ["l.fresha.com", "www.fresha.com", "fresha.com"];

/**
 * Restora's WhatsApp line, digits only. Changing the number means changing it here too, in the
 * same reviewed pull request, so it can't change by accident or unnoticed.
 */
const EXPECTED_WHATSAPP_NUMBER = "971559685833";

/** True for an HTTPS address on one of Fresha's hosts, with no username or password in it. */
export function isTrustedBookingUrl(url: string): boolean {
  if (!URL.canParse(url)) return false;
  const { protocol, hostname, username, password } = new URL(url);
  return (
    protocol === "https:" && !username && !password && TRUSTED_BOOKING_HOSTS.includes(hostname)
  );
}

/** What is wrong with the booking link and WhatsApp number, if anything (empty when fine). */
export function bookingLinkProblems(
  bookingUrl: string = BOOKING_URL,
  whatsapp: { readonly display: string; readonly number: string } = WHATSAPP,
): string[] {
  const problems: string[] = [];
  if (!isTrustedBookingUrl(bookingUrl)) {
    problems.push(
      `BOOKING_URL must be an https address on ${TRUSTED_BOOKING_HOSTS.join(", ")}: ${bookingUrl}`,
    );
  }
  if (whatsapp.number !== EXPECTED_WHATSAPP_NUMBER) {
    problems.push(
      `WHATSAPP.number changed to ${whatsapp.number}; update src/config/booking-link.ts`,
    );
  }
  if (whatsapp.display.replace(/\D/g, "") !== whatsapp.number) {
    problems.push(
      `WHATSAPP.display (${whatsapp.display}) is not the same number as WHATSAPP.number`,
    );
  }
  return problems;
}
