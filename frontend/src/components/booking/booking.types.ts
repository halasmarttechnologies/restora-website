import type { BookingSelection } from "@/lib/booking";
import type { Service } from "@/types/service";

export interface BookingRequestProps {
  /** Services that can be booked and pre-selected from the URL. */
  readonly services: readonly Service[];
}

export interface BookingFormProps {
  readonly services: readonly Service[];
  /** Choices to start with (from a service page), or `null` to start empty. */
  readonly initial: BookingSelection | null;
}
