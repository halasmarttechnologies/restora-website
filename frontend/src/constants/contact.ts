import { FEATURES } from "@/config/features";

/** Options in the contact form's "Contact reason" select. The server accepts only these. */
export const CONTACT_REASONS: readonly string[] = [
  "Bookings and appointments",
  "Treatments and services",
  ...(FEATURES.giftCards ? ["Gift cards"] : []),
  "Corporate wellness",
  "Feedback",
  "Partnerships and press",
  "Something else",
];

/** Approved brand copy; the hours match the booking hours in `constants/booking.ts`. */
export const CONTACT_CONTENT = {
  heading: "contact us",
  intro: [
    "Long day? Tight shoulders? One message starts your booking. Restora brings the massage table, fresh linens and Salt&Mūd products to your door, for men and women alike.",
    "Daily from 10 am, last booking at midnight. Tell us what your body needs today, and we will help you compare the options.",
  ],
  /** Typed into WhatsApp by "Chat on WhatsApp". */
  whatsappMessage: "Hello Restora, I have a question.",
  /** Over the contact form, under the WhatsApp card. */
  formHeading: "or send us a note",
} as const;
