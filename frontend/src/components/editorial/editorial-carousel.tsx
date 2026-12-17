"use client";

import Image from "next/image";
import { useState } from "react";

import { ArrowButton } from "@/components/arrow-button";
import { PillLink } from "@/components/pill-link";
import { messages } from "@/i18n";

import type { CarouselProps } from "./editorial.types";

/**
 * One slide at a time with a looping "next" control and a large position counter. Each slide's
 * photo fills the whole panel, like the photo beside it, with the text in white over a dark
 * fade at the bottom so it stays readable on any photo.
 */
export function EditorialCarousel({ slides }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  if (!slide) return null;

  const position = messages.carousel.position(index + 1, slides.length);
  const showNext = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <div aria-live="polite" className="flex flex-1 flex-col">
      {/* Keyed by index so each new slide remounts and replays the fade-in. */}
      <div
        key={index}
        role="group"
        aria-roledescription="slide"
        aria-label={position}
        className="flex flex-1 animate-fade-in flex-col motion-reduce:animate-none"
      >
        {/* Positioned against the panel (SplitRow), so it covers the padding too. */}
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <Image
            src={slide.imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-brand-black/75 via-brand-black/15 to-transparent"
          />
        </div>

        {/* `relative` paints the text above the photo; the right padding clears the counter. */}
        <div className="relative mt-auto pr-20 text-brand-white lg:pr-28">
          <p className="text-sm uppercase sm:text-[15px]">{slide.name}</p>
          <p className="mt-0.5 text-[13px] text-brand-white/85 sm:text-sm">{slide.description}</p>
          <PillLink {...slide.action} tone="light" className="mt-4" />
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute right-5 bottom-5 text-[32px] leading-none tracking-[-0.03em] text-brand-white sm:right-[30px] sm:bottom-[30px] lg:text-[46px]"
      >
        {index + 1}/{slides.length}
      </p>
      <ArrowButton
        label={messages.carousel.next}
        direction="right"
        variant="solid"
        onClick={showNext}
        className="absolute top-1/2 right-5 -translate-y-1/2 sm:right-[30px]"
      />
    </div>
  );
}
