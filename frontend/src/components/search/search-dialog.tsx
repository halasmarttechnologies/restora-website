"use client";

import { useMemo, useRef, useState, type MouseEvent } from "react";

import { PillLink } from "@/components/pill-link";
import { messages } from "@/i18n";
import { searchServices } from "@/lib/search";
import { SECTION_LABEL } from "@/styles/typography";

import { SearchResults } from "./search-results";
import type { SearchDialogProps } from "./search.types";

const TITLE_ID = "search-title";
const INPUT_ID = "search-input";

/**
 * Navbar search: a "Search" button that opens a modal search over every service. Results
 * filter as you type (`lib/search.ts`); each links to the service page.
 *
 * Built on the native `<dialog>` with `showModal()`, so the browser handles focus trapping,
 * Escape to close and hiding the rest of the page from assistive technology. A click on the
 * backdrop or on a result also closes it.
 *
 * The dialog sits on every page, so its results (with their photos) are rendered only while it
 * is open: otherwise every visitor would download those photos without ever searching.
 */
export function SearchDialog({ services, allServices, triggerClassName = "" }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchServices(services, query), [services, query]);

  const open = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };
  const close = () => dialogRef.current?.close();
  // Fires however the dialog closes: Escape, the close button, the backdrop or a result.
  const onClose = () => {
    setIsOpen(false);
    setQuery("");
  };

  // The dialog element itself fills the screen around the panel, so a click on it is a click
  // on the backdrop. Clicks on links inside close it too (the page is changing).
  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target;
    if (target === event.currentTarget) close();
    else if (target instanceof Element && target.closest("a")) close();
  };

  const status = !query.trim()
    ? messages.search.allServices
    : results.length > 0
      ? messages.search.results(results.length)
      : messages.search.noResults(query.trim());

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={open}
        className={`cursor-pointer uppercase transition-opacity hover:opacity-70 ${triggerClassName}`}
      >
        {messages.search.open}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={TITLE_ID}
        onClick={onDialogClick}
        onClose={onClose}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-3 text-brand-black backdrop:bg-brand-black/40 backdrop:backdrop-blur-sm sm:p-5"
      >
        <div className="mx-auto flex max-h-full max-w-2xl starting:-translate-y-3 flex-col rounded-xl bg-brand-background p-5 transition duration-300 ease-out starting:opacity-0 motion-reduce:transition-none sm:p-[30px]">
          <div className="flex items-center justify-between">
            <h2 id={TITLE_ID} className={SECTION_LABEL}>
              {messages.search.title}
            </h2>
            <button
              type="button"
              aria-label={messages.search.close}
              onClick={close}
              className="-m-2 cursor-pointer p-2 text-2xl leading-none transition-opacity hover:opacity-60"
            >
              ×
            </button>
          </div>

          <label htmlFor={INPUT_ID} className="sr-only">
            {messages.search.inputLabel}
          </label>
          <input
            ref={inputRef}
            id={INPUT_ID}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={messages.search.placeholder}
            autoComplete="off"
            enterKeyHint="search"
            className="mt-4 w-full rounded-md bg-brand-white px-4 py-3 text-base placeholder:text-brand-black/50 focus:ring-2 focus:ring-brand-black/40 focus:outline-none sm:text-sm"
          />

          <p role="status" className="mt-3 text-xs text-brand-black/60">
            {status}
          </p>

          {/* Scrolls inside the panel when the list is taller than the screen. */}
          <div className="-mx-1 min-h-0 overflow-y-auto px-1 pb-1">
            {!isOpen ? null : results.length > 0 ? (
              <SearchResults services={results} />
            ) : (
              <PillLink
                label={messages.search.browseAll}
                href={allServices.href}
                tone="dark"
                casing="lower"
                className="mt-4"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
