"use client";

import { messages } from "@/i18n";
import { bookableDates, startTimes, uaeClock } from "@/lib/booking";

import { DatePicker } from "./date-picker";
import { TimeSelect } from "./time-select";

export interface BookingScheduleProps {
  /** `null` until the browser has read the clock: dates can't be listed before then. */
  readonly now: Date | null;
  readonly date: string;
  readonly time: string;
  readonly onDateChange: (date: string) => void;
  readonly onTimeChange: (time: string) => void;
  readonly errors?: { readonly date?: string | undefined; readonly time?: string | undefined };
}

/**
 * Date and start time, in UAE time. The time list follows the chosen date (today drops times
 * that are too soon); it stays disabled until a date is chosen.
 */
export function BookingSchedule({
  now,
  date,
  time,
  onDateChange,
  onTimeChange,
  errors = {},
}: BookingScheduleProps) {
  if (!now) {
    return (
      <p role="status" className="text-sm text-brand-black/60">
        {messages.booking.loadingTimes}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <DatePicker
        name="date"
        dates={bookableDates(now)}
        today={uaeClock(now).date}
        value={date}
        onChange={onDateChange}
        error={errors.date}
      />
      <TimeSelect
        name="time"
        times={date ? startTimes(date, now) : []}
        value={time}
        onChange={onTimeChange}
        disabled={!date}
        error={errors.time}
      />
      <p className="-mt-2 text-xs text-brand-black/60">{messages.booking.uaeTime}</p>
    </div>
  );
}
