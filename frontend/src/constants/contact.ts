/** Options in the contact form's "Contact reason" select. The server accepts only these. */
export const CONTACT_REASONS = [
  "Bookings and appointments",
  "Treatments and services",
  "Gift cards",
  "Feedback",
  "Partnerships and press",
  "Something else",
] as const;

/** Placeholder copy; the hours match the footer's support note. */
export const CONTACT_CONTENT = {
  heading: "contact us",
  intro: [
    "Get in touch any time. We're happy to help with bookings, treatments, gift cards or any feedback you have.",
    "Our team replies every day, 9am to 9pm. We aim to get back to you within one business day.",
  ],
} as const;

/** The /book page. */
export const BOOKING_CONTENT = {
  heading: "book a treatment",
  intro: [
    "Choose your treatment, date and time, then tell us where to come. Our therapists visit you at home, at a hotel or at the office, anywhere in the UAE.",
    "When you send your booking, WhatsApp opens with it written out. Tap send, and our team confirms your appointment there.",
  ],
} as const;
