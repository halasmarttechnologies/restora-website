/** Options in the contact form's "Contact reason" select. The server accepts only these. */
export const CONTACT_REASONS = [
  "Bookings and appointments",
  "Treatments and services",
  "Gift cards",
  "Feedback",
  "Partnerships and press",
  "Something else",
] as const;

/** Approved brand copy; the hours match the booking hours in `constants/booking.ts`. */
export const CONTACT_CONTENT = {
  heading: "contact us",
  intro: [
    "Long day? Tight shoulders? One message starts your booking. Restora brings the massage table, fresh linens and Salt&Mūd products to your door, for men and women alike.",
    "Daily from 9 am, last booking at midnight. Tell us what your body needs today, and we will help you compare the options.",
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
