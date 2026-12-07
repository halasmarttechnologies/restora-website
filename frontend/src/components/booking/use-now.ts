"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

let snapshot: Date | null = null;

/** The current minute, as one shared `Date` that only changes when the minute does. */
function currentMinute(): Date {
  const minute = Math.floor(Date.now() / MINUTE) * MINUTE;
  if (snapshot?.getTime() !== minute) snapshot = new Date(minute);
  return snapshot;
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, MINUTE / 2);
  return () => clearInterval(timer);
}

/**
 * The time in the browser, to the minute, or `null` while the page is being pre-built and
 * hydrated. Pages are rendered ahead of time, so "today" and the open start times can only be
 * worked out in the visitor's browser; `null` lets components show a placeholder until then
 * without a hydration mismatch. Updates every minute, so open times drop off as they pass.
 */
export function useNow(): Date | null {
  return useSyncExternalStore(subscribe, currentMinute, () => null);
}
