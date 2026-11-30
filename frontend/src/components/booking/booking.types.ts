import type { BookingSelection } from "@/lib/booking";
import type { Service } from "@/types/service";

export interface BookingRequestProps {
  /** Services that can be pre-selected from the URL. */
  readonly services: readonly Service[];
  /** Options for the form's "Contact reason" select. */
  readonly reasons: readonly string[];
  /** Reason chosen to start with. */
  readonly reason: string;
}

export type BookingSummaryProps = BookingSelection;
