import type { FaqGroup } from "@/components/faq";
import { FEATURES } from "@/config/features";
import { SITE_NAME } from "@/constants/site";

const GIFT_CARDS: FaqGroup = {
  heading: "Gift cards",
  items: [
    {
      title: "How do gift cards work?",
      body: `${SITE_NAME} gift cards can be used for any treatment on our menu. They are valid for the period shown on the card and can't be exchanged for cash.`,
    },
  ],
};

/** Placeholder answers; keep them consistent with the Terms (cancellations, gift cards). */
export const FAQ_CONTENT: {
  heading: string;
  intro: readonly string[];
  groups: readonly FaqGroup[];
} = {
  heading: "frequently asked questions",
  intro: [
    "Quick answers to the questions we hear most. Can't find what you're looking for? Get in touch and we'll be happy to help.",
  ],
  groups: [
    {
      heading: "Booking",
      items: [
        {
          title: "How do I book a treatment?",
          body: "Tap Book now anywhere on the site. Our booking page on Fresha shows the times available, takes your details and confirms your appointment. You can also message us on WhatsApp at +971 55 968 5833.",
        },
        {
          title: "How early should I book?",
          body: "Message us as early as you can, especially if you have a fixed time in mind.",
        },
        {
          title: "Can I request a same-day session?",
          body: "Yes, if a therapist is free. Our booking page shows the times still available today.",
        },
        {
          title: "How long does each session last?",
          body: "You can select 60, 90 or 120 minutes. Available durations depend on the treatment, and longer sessions allow more time for specific areas.",
        },
        {
          title: "Can I book for someone else?",
          body: "Send us their name, contact number and location, along with your own details.",
        },
        {
          title: "How do I reschedule?",
          body: "Use your Fresha booking confirmation, or message us on WhatsApp at +971 55 968 5833 with your name and booking time.",
        },
        {
          title: "What is your cancellation policy?",
          body: "Please give us at least 24 hours' notice to cancel or reschedule. Late cancellations and missed appointments may be charged.",
        },
        {
          title: "Where does the treatment take place?",
          body: "Wherever suits you in Dubai: at home, at your hotel or at the office. Your therapist comes to you and starts with a short consultation before your treatment begins.",
        },
      ],
    },
    {
      heading: "Treatments",
      items: [
        {
          title: "Which massage is right for me?",
          body: "Swedish Relaxation suits stress relief and general wellbeing; Deep Tissue and Sports Recovery focus on tension, knots and active bodies. Not sure? Our Signature Restora treatment is tailored to what your body needs on the day.",
        },
        {
          title: "Does Restora serve both men and women?",
          body: "Yes. Restora welcomes both men and women. Mention any therapist preference while booking, and our team will confirm availability.",
        },
        {
          title: "Can I choose the pressure?",
          body: "Always. Your therapist will check in before and during the treatment, and you can ask for lighter or firmer pressure at any time.",
        },
        {
          title: "Can I have a massage while pregnant?",
          body: "Yes. Our Prenatal treatment is designed for expecting mothers, with careful positioning and gentle techniques. Please let us know how far along you are when you book.",
        },
        {
          title: "What if I have a medical condition or injury?",
          body: "Please tell us when booking and before your treatment. Your therapist will adapt the session, and for some conditions we may ask you to check with your doctor first.",
        },
      ],
    },
    {
      heading: "Your visit",
      items: [
        {
          title: "What should I wear?",
          body: "Wear whatever is comfortable. You'll undress to your level of comfort, and you'll be covered with fresh linens throughout, with only the area being treated uncovered.",
        },
        {
          title: "What should I prepare before my visit?",
          body: "Keep a quiet area clear for the table. A quick shower and a light meal beforehand can help you feel comfortable.",
        },
        {
          title: "Do you offer fragrance-free treatments?",
          body: "Yes. Just ask, and your therapist will use fragrance-free oils.",
        },
      ],
    },
    ...(FEATURES.giftCards ? [GIFT_CARDS] : []),
  ],
};
