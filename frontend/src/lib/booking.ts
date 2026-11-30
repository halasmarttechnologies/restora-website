import type { Service } from "@/types/service";

export interface BookingSelection {
  readonly service: Service;
  /** Only set when the service offers that length. */
  readonly minutes?: number;
}

/**
 * Reads the choice passed from a service page (`/book?service=<slug>&duration=<minutes>`).
 * The values come from the URL, so they are only trusted if they match the menu: an unknown
 * service gives `null`, and a length the service doesn't offer is dropped.
 */
export function getBookingSelection(
  slug: string | null,
  duration: string | null,
  services: readonly Service[],
): BookingSelection | null {
  const service = services.find(({ href }) => href === `/services/${slug}`);
  if (!service) return null;

  const minutes = Number(duration);
  return service.durations.includes(minutes) ? { service, minutes } : { service };
}
