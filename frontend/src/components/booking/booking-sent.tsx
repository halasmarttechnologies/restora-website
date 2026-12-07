"use client";

import { useEffect, useRef } from "react";

import { messages } from "@/i18n";

const HEADING_ID = "booking-sent-heading";

export interface BookingSentProps {
  /** The wa.me link with the booking written in. */
  readonly url: string;
  readonly reference: string;
  readonly onEdit: () => void;
}

/**
 * Shown once WhatsApp has been opened: what to do next, the booking reference, and a link to
 * open WhatsApp again (in case the browser blocked the new tab, or it was closed). Focus moves
 * here so screen reader users hear the change.
 */
export function BookingSent({ url, reference, onEdit }: BookingSentProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  const text = messages.booking.sent;
  return (
    <section
      aria-labelledby={HEADING_ID}
      className="flex flex-col items-center gap-4 rounded-lg bg-brand-white px-5 py-8 text-center"
    >
      <h2
        id={HEADING_ID}
        ref={headingRef}
        tabIndex={-1}
        className="text-xl tracking-[-0.01em] lowercase focus:outline-none"
      >
        {text.heading}
      </h2>
      <p className="max-w-sm text-sm leading-relaxed text-brand-black/80">{text.body}</p>
      <p className="text-xs tracking-[0.06em] uppercase">
        {text.reference} <span className="whitespace-nowrap">{reference}</span>
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-full items-center justify-center rounded-full bg-brand-black text-sm tracking-[0.04em] text-brand-white uppercase transition-opacity hover:opacity-85"
      >
        {text.open}
      </a>
      <button
        type="button"
        onClick={onEdit}
        className="cursor-pointer text-sm underline underline-offset-4 hover:opacity-70"
      >
        {text.edit}
      </button>
    </section>
  );
}
