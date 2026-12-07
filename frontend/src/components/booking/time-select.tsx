"use client";

import { SelectField, type SelectGroup } from "@/components/form-field";
import { messages } from "@/i18n";
import { formatTime, timeParam } from "@/lib/booking";

const NOON = 12 * 60;
const FIVE_PM = 17 * 60;

/** Start times under Morning / Afternoon / Evening, leaving out empty groups. */
function groupTimes(times: readonly number[]): SelectGroup[] {
  const { morning, afternoon, evening } = messages.booking.timeGroups;
  const option = (minutes: number) => ({ value: timeParam(minutes), label: formatTime(minutes) });
  return [
    { group: morning, options: times.filter((m) => m < NOON).map(option) },
    { group: afternoon, options: times.filter((m) => m >= NOON && m < FIVE_PM).map(option) },
    { group: evening, options: times.filter((m) => m >= FIVE_PM).map(option) },
  ].filter(({ options }) => options.length > 0);
}

export interface TimeSelectProps {
  readonly name: string;
  /** Open start times for the chosen date, in minutes after midnight. */
  readonly times: readonly number[];
  /** "HH:MM", or "" for none. */
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
  readonly error?: string | undefined;
}

/** The start time: a native select, which phones show as their own easy picker. */
export function TimeSelect({ name, times, value, onChange, disabled, error }: TimeSelectProps) {
  return (
    <SelectField
      name={name}
      label={messages.booking.time}
      placeholder={messages.booking.chooseTime}
      options={groupTimes(times)}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      error={error}
      required
    />
  );
}
