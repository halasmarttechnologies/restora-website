"use client";

import { useEffect, useState, type RefObject } from "react";

/** Share of the element that must be on screen to reveal it: the card a swipe settles on. */
const VISIBLE_SHARE = 0.6;

/** Phones and tablets: the main input can't hover. */
const TOUCH_ONLY = "(hover: none)";

/**
 * Touch screens have no hover, so effects that wait for one never show. On those devices this
 * is `true` while most of the element is on screen, so it can show its hover state instead
 * (e.g. as a card is swiped into view). With a mouse, or without IntersectionObserver, it
 * stays `false` and hover works as usual.
 */
export function useTouchReveal(ref: RefObject<Element | null>): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia?.(TOUCH_ONLY).matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => setRevealed(entry?.isIntersecting ?? false),
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return revealed;
}
