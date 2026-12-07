"use client";

import { useEffect, useId, useRef } from "react";

import { messages } from "@/i18n";
import { addDays, dayParts, formatBookingDate } from "@/lib/booking";

import { CHOICE_PILL, GROUP_LABEL } from "./choice-pill";

export interface DatePickerProps {
  readonly name: string;
  /** Dates that can be booked, "YYYY-MM-DD". */
  readonly dates: readonly string[];
  /** Today in the UAE, for the "Today" / "Tomorrow" labels. */
  readonly today: string;
  readonly value: string;
  readonly onChange: (date: string) => void;
  readonly error?: string | undefined;
}

/**
 * A row of days to scroll through, one radio each. Each radio is named with the full date
 * ("Tuesday, 15 December 2026"); the short day, number and month are only drawn.
 */
export function DatePicker({ name, dates, today, value, onChange, error }: DatePickerProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const rowRef = useRef<HTMLDivElement>(null);
  const tomorrow = addDays(today, 1);

  // Bring a pre-selected date (e.g. from a service page) into view inside the row only, so
  // the page itself doesn't scroll.
  useEffect(() => {
    const row = rowRef.current;
    const chosen = row?.querySelector("input:checked")?.parentElement;
    if (row && chosen) row.scrollLeft = chosen.offsetLeft - row.clientWidth / 2;
    // Only on mount: later choices are made in view.
  }, []);

  return (
    // The row of days must never set the width of what holds it: a fieldset is otherwise as
    // wide as its content (`min-w-0`), and a grid column grows to fit it (`contain:
    // inline-size` on the row). Without both, 30 days stretch the whole card sideways.
    <fieldset aria-describedby={error ? errorId : undefined} className="min-w-0">
      <legend className={GROUP_LABEL}>{messages.booking.date}</legend>
      <div
        ref={rowRef}
        className="-mx-1 mt-3 flex snap-x gap-2 overflow-x-auto px-1 pt-1 pb-2 [contain:inline-size] [scrollbar-width:thin]"
      >
        {dates.map((date) => {
          const { weekday, day, month } = dayParts(date);
          const relative =
            date === today
              ? messages.booking.today
              : date === tomorrow
                ? messages.booking.tomorrow
                : weekday;
          return (
            <label key={date} className={`${CHOICE_PILL} w-[68px] shrink-0 snap-start py-2.5`}>
              <input
                type="radio"
                name={name}
                value={date}
                checked={value === date}
                onChange={() => onChange(date)}
                aria-label={formatBookingDate(date)}
                data-invalid={error ? true : undefined}
                className="sr-only"
              />
              <span aria-hidden="true" className="text-[10px] tracking-[0.04em] uppercase">
                {relative}
              </span>
              <span aria-hidden="true" className="text-xl leading-tight">
                {day}
              </span>
              <span aria-hidden="true" className="text-[11px] opacity-70">
                {month}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-xs">
          {error}
        </p>
      )}
    </fieldset>
  );
}
