"use client";

import { useSyncExternalStore } from "react";

import { formatDate, messages } from "@/i18n";
import { timeLeft } from "@/lib/countdown";

import type { CountdownProps } from "./coming-soon.types";

/** Ticks once a second; the snapshot is the current second, so it only changes on a tick. */
const subscribe = (onTick: () => void) => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
};
const currentSecond = () => Math.floor(Date.now() / 1000) * 1000;

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Days, hours, minutes and seconds until `target`. The server renders "--" placeholders (it
 * can't know the visitor's clock) and the browser fills in the live values.
 */
export function Countdown({ target }: CountdownProps) {
  const now = useSyncExternalStore(subscribe, currentSecond, () => null);
  const left = now === null ? null : timeLeft(Date.parse(target), now);
  const { comingSoon: text } = messages;

  const units = [
    { label: text.days, value: left?.days },
    { label: text.hours, value: left?.hours },
    { label: text.minutes, value: left?.minutes },
    { label: text.seconds, value: left?.seconds },
  ];

  return (
    <div className="mt-10">
      <div
        role="timer"
        aria-label={text.timerLabel}
        className="mx-auto grid max-w-md grid-cols-4 divide-x divide-brand-black/15 border-y border-brand-black/15"
      >
        {units.map(({ label, value }) => (
          <div key={label} className="py-4 sm:py-5">
            <p className="text-[32px] leading-none tracking-[-0.03em] tabular-nums sm:text-5xl">
              {value === undefined ? "--" : pad(value)}
            </p>
            <p className="mt-2 text-[10px] tracking-[0.2em] text-brand-black/60 uppercase sm:text-[11px]">
              {label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs tracking-[0.06em] text-brand-black/60">
        {left?.done ? text.almostThere : text.opensOn(formatDate(target))}
      </p>
    </div>
  );
}
