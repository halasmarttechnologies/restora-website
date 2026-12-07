"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

import { mayAutoplay } from "./playback-preferences";

/** Share of the video that must be on screen before it plays. */
const VISIBLE_SHARE = 0.25;

/**
 * Plays a muted video only when it makes sense:
 *
 * - while at least a quarter of it is on screen and the tab is visible (saves battery and data;
 *   browsers can also pause muted video in background tabs and not resume it on their own);
 * - not automatically for visitors who prefer reduced motion or are saving data;
 * - never after the visitor pauses it with the button (WCAG 2.2.2 "Pause, Stop, Hide").
 *
 * The video has `preload="none"`, so the first `play()` is what starts the download.
 */
export function useAutoplay() {
  const ref = useRef<HTMLVideoElement>(null);
  // The visitor's own choice from the button; `null` until they use it.
  const choice = useRef<"play" | "pause" | null>(null);

  // `playing` mirrors the element itself (its play / pause events), so it is always right.
  const subscribe = useCallback((onChange: () => void) => {
    const video = ref.current;
    video?.addEventListener("play", onChange);
    video?.addEventListener("pause", onChange);
    return () => {
      video?.removeEventListener("play", onChange);
      video?.removeEventListener("pause", onChange);
    };
  }, []);
  const playing = useSyncExternalStore(
    subscribe,
    () => ref.current?.paused === false,
    () => false,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const autoplay = mayAutoplay();
    // Without IntersectionObserver (very old browsers, tests), treat the video as on screen.
    let onScreen = typeof IntersectionObserver === "undefined";

    const sync = () => {
      const wanted = choice.current ? choice.current === "play" : autoplay;
      if (wanted && onScreen && document.visibilityState !== "hidden") {
        video.play().catch(() => {}); // Blocked (e.g. power saving): the poster stays.
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              onScreen = entry?.isIntersecting ?? false;
              sync();
            },
            { threshold: VISIBLE_SHARE },
          );
    observer?.observe(video);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const toggle = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    choice.current = video.paused ? "play" : "pause";
    if (choice.current === "play") video.play().catch(() => {});
    else video.pause();
  }, []);

  return { ref, playing, toggle };
}
