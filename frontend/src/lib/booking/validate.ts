import { EMIRATES, MAX_GUESTS, THERAPIST_PREFERENCES } from "@/constants/booking";
import { messages } from "@/i18n";
import type { Service } from "@/types/service";

import { startTimes, isBookable, parseTime } from "./schedule";
import { findService } from "./selection";
import { characterCount, cleanLine, cleanParagraph } from "./text";

/** Longest text accepted per field (also set as `maxLength` on the inputs). */
export const BOOKING_LIMITS = { name: 80, address: 200, notes: 500 } as const;

export type BookingField =
  | "service"
  | "duration"
  | "guests"
  | "date"
  | "time"
  | "name"
  | "emirate"
  | "address"
  | "therapist"
  | "notes";

/** The form as submitted: every value is text, exactly as the browser sent it. */
export type BookingInput = Record<BookingField, string>;

export type BookingErrors = Partial<Record<BookingField, string>>;

/** A booking that passed every check, with typed values and cleaned text. */
export interface Booking {
  readonly service: Service;
  readonly minutes: number;
  readonly guests: number;
  readonly date: string;
  /** Minutes after midnight; 1440 is midnight at the end of `date`. */
  readonly time: number;
  readonly name: string;
  readonly emirate: string;
  readonly address: string;
  /** Empty when the visitor has no preference. */
  readonly therapist: string;
  readonly notes: string;
}

const NO_PREFERENCE = THERAPIST_PREFERENCES[0];
const GUEST_COUNT = /^[1-9]\d?$/;

/**
 * Checks a booking against the menu, the calendar at `now` and the field limits. Choices must
 * be ones the form offers, so a tampered form can't book a treatment, length, time or emirate
 * that isn't on offer. Text is cleaned (see `text.ts`) before its length is checked.
 */
export function validateBooking(
  input: BookingInput,
  services: readonly Service[],
  now: Date,
): { booking: Booking; errors: BookingErrors } | { booking: null; errors: BookingErrors } {
  const text = messages.booking.errors;
  const errors: BookingErrors = {};

  const service = findService(input.service, services);
  if (!service) errors.service = text.treatment;

  const minutes = Number(input.duration);
  if (service && !service.durations.includes(minutes)) errors.duration = text.duration;

  const guests = GUEST_COUNT.test(input.guests) ? Number(input.guests) : 0;
  if (guests < 1 || guests > MAX_GUESTS) errors.guests = text.guests(MAX_GUESTS);

  const dateOpen = startTimes(input.date, now).length > 0;
  if (!dateOpen) errors.date = text.date;

  const time = parseTime(input.time);
  if (time === null) errors.time = text.time;
  else if (dateOpen && !isBookable(input.date, time, now)) errors.time = text.timeGone;

  const name = cleanLine(input.name);
  if (!name) errors.name = text.name;
  else if (characterCount(name) > BOOKING_LIMITS.name) errors.name = text.nameTooLong;

  if (!(EMIRATES as readonly string[]).includes(input.emirate)) errors.emirate = text.emirate;

  const address = cleanLine(input.address);
  if (!address) errors.address = text.address;
  else if (characterCount(address) > BOOKING_LIMITS.address) {
    errors.address = text.addressTooLong;
  }

  const therapist = input.therapist === NO_PREFERENCE ? "" : input.therapist;
  if (therapist && !(THERAPIST_PREFERENCES as readonly string[]).includes(therapist)) {
    errors.therapist = text.therapist;
  }

  const notes = cleanParagraph(input.notes);
  if (characterCount(notes) > BOOKING_LIMITS.notes)
    errors.notes = text.notesTooLong(BOOKING_LIMITS.notes);

  if (Object.keys(errors).length > 0 || !service || time === null) {
    return { booking: null, errors };
  }

  return {
    booking: {
      service,
      minutes,
      guests,
      date: input.date,
      time,
      name,
      emirate: input.emirate,
      address,
      therapist,
      notes,
    },
    errors,
  };
}
