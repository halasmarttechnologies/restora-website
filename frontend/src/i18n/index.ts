import { LANGUAGE, LOCALE } from "./config";
import { en, type Messages } from "./messages/en";

export { LANGUAGE, LOCALE };
export type { Messages };

/** The interface wording in the site's language. */
export const messages: Messages = en;

/** Fixed time zone, so the server and every visitor show the same calendar date. */
const DATE_FORMAT = new Intl.DateTimeFormat(LOCALE, { dateStyle: "long", timeZone: "UTC" });

/** Formats an ISO date ("2026-10-01") as a readable date ("1 October 2026"). */
export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(isoDate));
}
