"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { SelectField, TextAreaField, TextField } from "@/components/form-field";
import { EMIRATES, MAX_GUESTS, THERAPIST_PREFERENCES, WHATSAPP } from "@/constants/booking";
import { messages } from "@/i18n";
import {
  BOOKING_LIMITS,
  bookingMessage,
  bookingReference,
  findService,
  isBookable,
  parseTime,
  serviceSlug,
  timeParam,
  validateBooking,
  whatsappLink,
  type BookingErrors,
  type BookingInput,
} from "@/lib/booking";

import { BookingQuote } from "./booking-quote";
import { BookingSchedule } from "./booking-schedule";
import { BookingSent } from "./booking-sent";
import type { BookingFormProps } from "./booking.types";
import { DurationOptions } from "./duration-options";
import { useNow } from "./use-now";

const GUEST_OPTIONS = Array.from({ length: MAX_GUESTS }, (_, index) => ({
  value: String(index + 1),
  label: messages.booking.guestCount(index + 1),
}));

function FormSection({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg tracking-[-0.01em] lowercase">{title}</h2>
      {children}
    </div>
  );
}

/**
 * The booking form on /book: treatment, date and time, then the visitor's details. On submit
 * everything is checked (`validateBooking`); if it passes, WhatsApp opens with the booking
 * written out to Restora, and the visitor taps send.
 *
 * Nothing is sent to or stored on Restora's servers: the booking goes from the visitor's
 * browser straight into their own WhatsApp. There is no endpoint to attack or spam, and no
 * personal data to protect at rest.
 */
export function BookingForm({ services, initial }: BookingFormProps) {
  const now = useNow();
  const [slug, setSlug] = useState(initial ? serviceSlug(initial.service) : "");
  const [minutes, setMinutes] = useState(initial?.minutes ?? initial?.service.durations[0]);
  const [guests, setGuests] = useState("1");
  const [date, setDate] = useState(initial?.date ?? "");
  const [time, setTime] = useState(initial?.time === undefined ? "" : timeParam(initial.time));
  const [errors, setErrors] = useState<BookingErrors>({});
  const [sent, setSent] = useState<{ url: string; reference: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const service = findService(slug, services);

  // After a failed submission, take the visitor to the first field to fix.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]')?.focus();
  }, [errors]);

  const chooseService = (next: string) => {
    setSlug(next);
    const chosen = findService(next, services);
    if (chosen && (minutes === undefined || !chosen.durations.includes(minutes))) {
      setMinutes(chosen.durations[0]);
    }
  };

  const chooseDate = (next: string) => {
    setDate(next);
    // Keep the time only if the new day still offers it.
    const start = parseTime(time);
    if (now && start !== null && !isBookable(next, start, now)) setTime("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const typed = (field: string) => {
      const value = form.get(field);
      return typeof value === "string" ? value : "";
    };
    const input: BookingInput = {
      service: slug,
      duration: minutes === undefined ? "" : String(minutes),
      guests,
      date,
      time,
      name: typed("name"),
      emirate: typed("emirate"),
      address: typed("address"),
      therapist: typed("therapist"),
      notes: typed("notes"),
    };

    const at = new Date();
    const result = validateBooking(input, services, at);
    if (!result.booking) {
      setErrors(result.errors);
      return;
    }

    const reference = bookingReference();
    const url = whatsappLink(bookingMessage(result.booking, reference, at));
    // A new tab keeps this page (and the reference) open behind WhatsApp. `noopener` stops
    // the opened page from reaching back into this one.
    window.open(url, "_blank", "noopener,noreferrer");
    setErrors({});
    setSent({ url, reference });
  };

  const text = messages.booking;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="mt-8">
      {sent && <BookingSent {...sent} onEdit={() => setSent(null)} />}

      {/* Hidden, not removed, while the confirmation shows, so "Change booking" keeps what
          was typed. Our own messages replace the browser's (`noValidate`). */}
      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        aria-label={text.formLabel}
        className={sent ? "hidden" : "flex flex-col gap-10"}
      >
        <FormSection title={text.sections.treatment}>
          <SelectField
            name="service"
            label={text.treatment}
            placeholder={text.chooseTreatment}
            options={services.map((item) => ({ value: serviceSlug(item), label: item.name }))}
            value={slug}
            onChange={(event) => chooseService(event.target.value)}
            error={errors.service}
            required
          />
          {service && (
            <DurationOptions
              name="duration"
              durations={service.durations}
              value={minutes}
              onChange={setMinutes}
              now={now}
              error={errors.duration}
            />
          )}
          <SelectField
            name="guests"
            label={text.guests}
            options={GUEST_OPTIONS}
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            error={errors.guests}
            required
          />
        </FormSection>

        <FormSection title={text.sections.when}>
          <BookingSchedule
            now={now}
            date={date}
            time={time}
            onDateChange={chooseDate}
            onTimeChange={setTime}
            errors={{ date: errors.date, time: errors.time }}
          />
        </FormSection>

        <FormSection title={text.sections.details}>
          <TextField
            name="name"
            label={text.name}
            autoComplete="name"
            maxLength={BOOKING_LIMITS.name}
            error={errors.name}
            required
          />
          <SelectField
            name="emirate"
            label={text.emirate}
            options={EMIRATES}
            defaultValue=""
            error={errors.emirate}
            required
          />
          <TextField
            name="address"
            label={text.address}
            autoComplete="street-address"
            maxLength={BOOKING_LIMITS.address}
            error={errors.address}
            required
          />
          <SelectField
            name="therapist"
            label={text.therapist}
            options={THERAPIST_PREFERENCES}
            defaultValue=""
            error={errors.therapist}
          />
          <TextAreaField
            name="notes"
            label={text.notes}
            maxLength={BOOKING_LIMITS.notes}
            error={errors.notes}
            className="min-h-28"
          />
        </FormSection>

        <div className="flex flex-col gap-3">
          <BookingQuote
            service={service}
            minutes={minutes}
            guests={Number(guests)}
            date={date}
            time={time}
            now={now}
          />
          {hasErrors && (
            <p role="alert" className="text-sm">
              {text.errors.summary}
            </p>
          )}
          <button
            type="submit"
            className="h-12 w-full cursor-pointer rounded-full bg-brand-black text-sm tracking-[0.04em] text-brand-white uppercase transition-opacity hover:opacity-85"
          >
            {text.submit}
          </button>
          <p className="text-center text-xs leading-relaxed text-brand-black/60">
            {text.whatsappNote} {text.cancellation}
          </p>
        </div>
      </form>

      <noscript>
        <p className="mt-4 text-sm">
          {text.noscript}{" "}
          <a href={`https://wa.me/${WHATSAPP.number}`} className="underline">
            {WHATSAPP.display}
          </a>
        </p>
      </noscript>
    </div>
  );
}
