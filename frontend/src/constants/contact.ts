/** Options in the contact form's "Contact reason" select. The server accepts only these. */
export const CONTACT_REASONS = [
  "Bookings and appointments",
  "Treatments and services",
  "Gift cards",
  "Feedback",
  "Partnerships and press",
  "Something else",
] as const;

/** Reason preselected on the booking page. */
export const BOOKING_REASON = CONTACT_REASONS[0];

/** Placeholder copy; the hours match the footer's support note. */
export const CONTACT_CONTENT = {
  heading: "contact us",
  intro: [
    "Get in touch any time. We're happy to help with bookings, treatments, gift cards or any feedback you have.",
    "Our team replies every day, 9am to 9pm. We aim to get back to you within one business day.",
  ],
} as const;

/** The /book page. Placeholder copy; requests arrive through the contact form. */
export const BOOKING_CONTENT = {
  heading: "book a treatment",
  intro: [
    "Tell us which treatment you'd like and when suits you. We'll confirm your appointment by email, usually within one business day.",
    "Coming from a service page? We've filled in your choice below.",
  ],
} as const;
