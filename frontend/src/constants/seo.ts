/**
 * What search engines show for each page: the title (the layout adds " | Restora") and the
 * description under it. Each is written for the searches that page should be found by
 * ("deep tissue massage at home", "massage Dubai", …) and stays true to the page.
 *
 * Keep titles under ~50 characters (Google cuts at about 60, and " | Restora" adds 10) and
 * descriptions between about 120 and 160.
 */

export interface PageSeo {
  readonly title: string;
  readonly description: string;
}

/** The home page title stands alone, without the " | Restora" suffix. */
export const HOME_SEO: PageSeo = {
  title: "Restora | Luxury Massage at Home in Dubai",
  description:
    "Luxury massage at home, anywhere in Dubai: deep tissue, Swedish, sports recovery, prenatal and reflexology. Our therapists come to you. Book on WhatsApp.",
};

export const PAGE_SEO = {
  services: {
    title: "Massage Treatments at Home",
    description:
      "Every Restora treatment, at your home, hotel or office across Dubai: deep tissue, Swedish relaxation, sports recovery, prenatal, reflexology and more.",
  },
  about: {
    title: "About Restora",
    description:
      "Restora brings considered massage and wellness treatments to your home, hotel or office across Dubai. Our approach, our therapists and what we stand for.",
  },
  corporate: {
    title: "Corporate Wellness in Dubai",
    description:
      "Corporate wellness for teams in Dubai: Restora brings massage to your office. Ask about packages for your company on WhatsApp at +971 55 968 5833.",
  },
  book: {
    title: "Book a Massage at Home",
    description:
      "Book an at-home massage anywhere in Dubai: choose your treatment, date and time, see your price, and send your booking to Restora on WhatsApp.",
  },
  contact: {
    title: "Contact Restora",
    description:
      "Questions about bookings or treatments? Call or WhatsApp Restora on +971 55 968 5833, or send us a note. We're here daily, 10am to midnight.",
  },
  faq: {
    title: "Massage FAQ",
    description:
      "Answers about booking an at-home massage with Restora: where treatments take place, cancellations, choosing a massage, pressure, pregnancy and more.",
  },
  blogs: {
    title: "Massage & Wellness Blog",
    description:
      "Guides on massage, recovery and rest from the Restora team: how often to book, deep tissue or Swedish, recovering after training and massage in pregnancy.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Restora collects, uses and protects your personal information.",
  },
  terms: {
    title: "Terms and Conditions",
    description: "The terms for using the Restora website and booking treatments.",
  },
  accessibility: {
    title: "Accessibility",
    description:
      "Restora's accessibility statement: the standard we work to, what we have done and how to get help.",
  },
} as const satisfies Record<string, PageSeo>;

/** One per treatment, keyed by its URL segment. */
export const SERVICE_SEO = {
  "deep-tissue": {
    title: "Deep Tissue Massage at Home",
    description:
      "Deep tissue massage at home across Dubai: slow, focused pressure for chronic tension, knots and tight backs. 60 or 90 minutes. Book on WhatsApp.",
  },
  "swedish-relaxation": {
    title: "Swedish Massage at Home",
    description:
      "Swedish relaxation massage at home across Dubai: long, flowing strokes to ease stress and help you sleep. 60 or 90 minutes. Book on WhatsApp.",
  },
  "sports-recovery": {
    title: "Sports Recovery Massage at Home",
    description:
      "Sports massage at home across Dubai: targeted work and assisted stretching for sore muscles, mobility and faster recovery. Book on WhatsApp.",
  },
  prenatal: {
    title: "Prenatal Massage at Home",
    description:
      "Pregnancy massage at home across Dubai: a gentle, carefully positioned treatment to ease common pregnancy discomfort. 60 minutes. Book on WhatsApp.",
  },
  "signature-restora": {
    title: "Signature Full Body Massage at Home",
    description:
      "Restora's signature full body massage at home across Dubai: deep tissue and relaxation, tailored to you. 90 or 120 minutes. Book on WhatsApp.",
  },
  reflexology: {
    title: "Reflexology at Home",
    description:
      "Foot reflexology at home across Dubai: pressure-point work on the feet and hands to release tension and restore balance. 45 or 60 minutes.",
  },
} as const satisfies Record<string, PageSeo>;
