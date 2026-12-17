import {
  BOOKING_DAYS,
  BOOKING_HOURS,
  MIN_NOTICE_MINUTES,
  UAE_UTC_OFFSET_MINUTES,
} from "@/constants/booking";
import { LOCALE, messages } from "@/i18n";

/**
 * When treatments can start. Every date and time here is in UAE time, whatever the visitor's
 * own time zone. Functions take `now` instead of reading the clock, so they are easy to test
 * and the page and the form always agree on what "now" is.
 */

const MINUTE = 60_000;
const DAY_MINUTES = 24 * 60;

/** Every start time of a day, in minutes after midnight (10:00 am … midnight). */
const ALL_START_TIMES: readonly number[] = Array.from(
  { length: (BOOKING_HOURS.last - BOOKING_HOURS.first) / BOOKING_HOURS.step + 1 },
  (_, index) => BOOKING_HOURS.first + index * BOOKING_HOURS.step,
);

export interface UaeClock {
  /** Today's date in the UAE, e.g. "2026-12-08". */
  readonly date: string;
  /** Minutes since midnight in the UAE. */
  readonly minutes: number;
}

/** The date and time in the UAE at `now`. (The UAE is UTC+4 all year: no daylight saving.) */
export function uaeClock(now: Date): UaeClock {
  const shifted = new Date(now.getTime() + UAE_UTC_OFFSET_MINUTES * MINUTE);
  return {
    date: shifted.toISOString().slice(0, 10),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const utcMidnight = (date: string) => new Date(`${date}T00:00:00Z`);

/** True for a real calendar date written "YYYY-MM-DD" (so "2027-02-30" is false). */
export function isIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const date = utcMidnight(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** The date `days` after `date` (both "YYYY-MM-DD"). */
export function addDays(date: string, days: number): string {
  const result = utcMidnight(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

const daysBetween = (from: string, to: string) =>
  Math.round((utcMidnight(to).getTime() - utcMidnight(from).getTime()) / (DAY_MINUTES * MINUTE));

/**
 * Start times still open on `date`: none outside the booking window, and on today only those
 * at least `MIN_NOTICE_MINUTES` away. Midnight counts as the end of `date`.
 */
export function startTimes(date: string, now: Date): number[] {
  if (!isIsoDate(date)) return [];
  const clock = uaeClock(now);
  const dayOffset = daysBetween(clock.date, date);
  if (dayOffset < 0 || dayOffset >= BOOKING_DAYS) return [];

  return ALL_START_TIMES.filter(
    (minutes) => dayOffset * DAY_MINUTES + minutes - clock.minutes >= MIN_NOTICE_MINUTES,
  );
}

/** Dates that still have at least one start time, from today on. */
export function bookableDates(now: Date): string[] {
  const today = uaeClock(now).date;
  return Array.from({ length: BOOKING_DAYS }, (_, index) => addDays(today, index)).filter(
    (date) => startTimes(date, now).length > 0,
  );
}

export function isBookable(date: string, minutes: number, now: Date): boolean {
  return startTimes(date, now).includes(minutes);
}

const TIME = /^([01]\d|2[0-4]):([0-5]\d)$/;

/** Reads a start time written "HH:MM" ("24:00" is midnight); `null` for anything else. */
export function parseTime(value: string): number | null {
  const match = TIME.exec(value);
  if (!match) return null;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return minutes > DAY_MINUTES ? null : minutes;
}

/** Writes a start time as "HH:MM", the form used in links and form values. */
export function timeParam(minutes: number): string {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hours}:${String(minutes % 60).padStart(2, "0")}`;
}

/** A start time as people read it: "9:00 am", "6:30 pm", "Midnight". */
export function formatTime(minutes: number): string {
  if (minutes === DAY_MINUTES) return messages.booking.midnight;
  const hours = Math.floor(minutes / 60);
  const clock = `${hours % 12 || 12}:${String(minutes % 60).padStart(2, "0")}`;
  return `${clock} ${hours < 12 ? "am" : "pm"}`;
}

// Dates are calendar days, not moments, so they are formatted in UTC to stay on the same day.
const FULL_DATE = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const WEEKDAY = new Intl.DateTimeFormat(LOCALE, { weekday: "short", timeZone: "UTC" });
const MONTH = new Intl.DateTimeFormat(LOCALE, { month: "short", timeZone: "UTC" });

/** "Tuesday, 15 December 2026". */
export function formatBookingDate(date: string): string {
  return FULL_DATE.format(utcMidnight(date));
}

/** The parts shown on a date button: "Tue", "15", "Dec". */
export function dayParts(date: string): { weekday: string; day: string; month: string } {
  const value = utcMidnight(date);
  return {
    weekday: WEEKDAY.format(value),
    day: String(value.getUTCDate()),
    month: MONTH.format(value),
  };
}
