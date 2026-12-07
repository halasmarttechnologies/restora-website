import type { Service } from "@/types/service";

import { isBookable, parseTime, startTimes } from "./schedule";

/** What a visitor chose on a service page, carried to /book in the link. */
export interface BookingSelection {
  readonly service: Service;
  /** Only set when the service offers that length. */
  readonly minutes?: number;
  /** Only set when the date can still be booked. */
  readonly date?: string;
  /** Only set when the date is set and still offers this start time. */
  readonly time?: number;
}

/** Query parameters on a /book link (`?service=…&duration=…&date=…&time=…`). */
export interface BookingParams {
  readonly service?: string | null;
  readonly duration?: string | null;
  readonly date?: string | null;
  readonly time?: string | null;
}

/** The URL segment of a service page, e.g. "deep-tissue". */
export const serviceSlug = (service: Service) => service.href.replace(/^\/services\//, "");

/** The service on the menu with this slug, if any. */
export function findService(
  slug: string | null | undefined,
  services: readonly Service[],
): Service | undefined {
  return services.find((service) => serviceSlug(service) === slug);
}

/**
 * Reads the choice passed from a service page. Every value comes from the URL, so each is
 * only kept if it matches the menu and the calendar: an unknown service gives `null`; a length
 * the service doesn't offer, a date that can't be booked or a time that isn't open is dropped.
 */
export function getBookingSelection(
  params: BookingParams,
  services: readonly Service[],
  now: Date,
): BookingSelection | null {
  const service = findService(params.service, services);
  if (!service) return null;

  const minutes = Number(params.duration);
  const date = params.date && startTimes(params.date, now).length > 0 ? params.date : undefined;
  const time = date && params.time ? parseTime(params.time) : null;

  return {
    service,
    ...(service.durations.includes(minutes) && { minutes }),
    ...(date && { date }),
    ...(date && time !== null && isBookable(date, time, now) && { time }),
  };
}
