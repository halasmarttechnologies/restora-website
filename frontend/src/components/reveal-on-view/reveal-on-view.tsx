"use client";

import { useRef } from "react";

import { useTouchReveal } from "@/hooks/use-touch-reveal";

import type { RevealOnViewProps } from "./reveal-on-view.types";

/**
 * Gives touch screens the hover state: on a phone or tablet, the wrapper carries
 * `data-revealed` while it is mostly on screen. Style the children with the
 * `in-data-revealed:` variant next to their `hover:` one. The children can stay Server
 * Components.
 */
export function RevealOnView({ children, className }: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useTouchReveal(ref);

  return (
    <div ref={ref} data-revealed={revealed || undefined} className={className}>
      {children}
    </div>
  );
}
