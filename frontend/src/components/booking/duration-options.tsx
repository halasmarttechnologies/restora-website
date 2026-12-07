"use client";

import { useId } from "react";

import { messages } from "@/i18n";
import { quote } from "@/lib/booking";

import { CHOICE_PILL, GROUP_LABEL } from "./choice-pill";
import { PriceTag } from "./price-tag";

export interface DurationOptionsProps {
  readonly name: string;
  readonly durations: readonly number[];
  readonly value: number | undefined;
  readonly onChange: (minutes: number) => void;
  /** For the offer's end date; `null` before the browser has read the clock. */
  readonly now: Date | null;
  readonly error?: string | undefined;
}

/**
 * Treatment lengths as pills, each with its price per person. The radio is named by its length
 * alone ("60 min"), with the price as its description, so the choice reads cleanly.
 */
export function DurationOptions({
  name,
  durations,
  value,
  onChange,
  now,
  error,
}: DurationOptionsProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    // `min-w-0`: a fieldset is otherwise as wide as its content, so a long row of choices
    // would stretch the whole card.
    <fieldset aria-describedby={error ? errorId : undefined} className="min-w-0">
      <legend className={GROUP_LABEL}>{messages.booking.duration}</legend>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {durations.map((minutes) => (
          <label key={minutes} className={`${CHOICE_PILL} gap-0.5 px-3 py-2.5`}>
            <input
              type="radio"
              name={name}
              value={minutes}
              checked={value === minutes}
              onChange={() => onChange(minutes)}
              aria-labelledby={`${id}-${minutes}`}
              aria-describedby={`${id}-${minutes}-price`}
              data-invalid={error ? true : undefined}
              className="sr-only"
            />
            <span id={`${id}-${minutes}`} className="text-sm">
              {messages.booking.minutes(minutes)}
            </span>
            {/* Shown once on screen; read once, as the radio's description. */}
            <span aria-hidden="true">
              <PriceTag
                price={quote(minutes, 1, now)}
                className="text-[11px] leading-tight opacity-80"
              />
            </span>
            <span id={`${id}-${minutes}-price`} className="sr-only">
              <PriceTag price={quote(minutes, 1, now)} /> {messages.booking.perPerson}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-xs">
          {error}
        </p>
      )}
    </fieldset>
  );
}
