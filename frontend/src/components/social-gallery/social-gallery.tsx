"use client";

import Image from "next/image";
import { useRef, useState, type UIEvent } from "react";

import { ArrowButton } from "@/components/arrow-button";
import { AutoplayVideo } from "@/components/autoplay-video";
import { PillLink } from "@/components/pill-link";
import { messages } from "@/i18n";

import type { SocialGalleryProps } from "./social-gallery.types";

const HEADING_ID = "social-gallery-heading";
/** Each arrow click scrolls this share of the visible strip width. */
const SCROLL_STEP = 0.8;
/** Width of the progress thumb, as a share of the track. */
const THUMB_SIZE = 0.25;
/** How wide each tile is drawn (matches the `w-[…]` classes on the tiles). */
const TILE_SIZES = "(min-width: 1024px) 28vw, (min-width: 640px) 40vw, 100vw";
const MEDIA_CLASS = "absolute inset-0 size-full object-cover";

/**
 * Horizontally scrolling photo strip with arrow controls and a scroll-progress line. Shared by
 * the home page ("you + restora") and the service pages ("felt by you").
 *
 * Phones (below 640px) show the pictures alone: no panel, no visible heading and no social
 * link, one square-cornered tile at a time running the full width of the screen. The heading
 * stays in the page as `sr-only`, because it is what names this section for screen readers.
 * From 640px up it is the full panel: heading, link, off-white card and rounded tiles.
 */
export function SocialGallery({ heading, action, items }: SocialGalleryProps) {
  const stripRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = (event: UIEvent<HTMLUListElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
    const max = scrollWidth - clientWidth;
    setProgress(max > 0 ? scrollLeft / max : 0);
  };

  // Smoothness comes from CSS (`scroll-smooth`), so reduced-motion users get instant jumps.
  const scrollStrip = (direction: 1 | -1) => {
    const strip = stripRef.current;
    strip?.scrollBy({ left: direction * strip.clientWidth * SCROLL_STEP });
  };

  return (
    <section
      aria-labelledby={HEADING_ID}
      className="text-brand-black sm:rounded-xl sm:bg-brand-background sm:p-[30px]"
    >
      {/* `contents` keeps the row out of the layout on phones, where both children are hidden. */}
      <div className="contents sm:flex sm:items-center sm:justify-between sm:gap-4">
        <h2
          id={HEADING_ID}
          className="sr-only text-2xl tracking-[-0.02em] lowercase sm:not-sr-only sm:text-[32px]"
        >
          {heading}
        </h2>
        <PillLink {...action} tone="dark" className="max-sm:hidden" />
      </div>

      <ul
        ref={stripRef}
        onScroll={onScroll}
        /* `-mx-3` cancels the page's phone gutter, so the strip runs edge to edge. */
        className="-mx-3 flex snap-x snap-mandatory scroll-smooth gap-3 overflow-x-auto [scrollbar-width:none] motion-reduce:scroll-auto sm:mx-0 sm:mt-[30px] lg:gap-6"
      >
        {items.map((item, index) => (
          <li
            key={`${item.type === "video" ? item.video.poster.src : item.src}-${index}`}
            className="relative aspect-[4/5] w-full shrink-0 snap-start overflow-hidden sm:w-[40%] sm:rounded-lg lg:w-[28%]"
          >
            {item.type === "video" ? (
              <AutoplayVideo
                video={item.video}
                label={item.alt}
                sizes={TILE_SIZES}
                className={MEDIA_CLASS}
                controlClassName="absolute right-3 bottom-3"
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={TILE_SIZES}
                className="object-cover"
              />
            )}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-5 sm:mt-[30px]">
        <div aria-hidden="true" className="relative h-px flex-1 bg-brand-black/15">
          <div
            className="absolute -top-px h-[3px] rounded-full bg-brand-black/70"
            style={{ width: `${THUMB_SIZE * 100}%`, left: `${progress * (1 - THUMB_SIZE) * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <ArrowButton
            label={messages.gallery.scrollLeft}
            direction="left"
            disabled={progress <= 0}
            onClick={() => scrollStrip(-1)}
          />
          <ArrowButton
            label={messages.gallery.scrollRight}
            direction="right"
            disabled={progress >= 0.99}
            onClick={() => scrollStrip(1)}
          />
        </div>
      </div>
    </section>
  );
}
