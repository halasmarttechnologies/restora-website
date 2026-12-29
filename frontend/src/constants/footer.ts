import type { FooterContent } from "@/components/footer";
import { FEATURES } from "@/config/features";
import { BOOKING_URL, OPENING_HOURS } from "@/constants/booking";
import { SITE_NAME } from "@/constants/site";
import { SOCIAL_LINKS } from "@/constants/social";

/**
 * The year is fixed (rather than computed) so the footer stays statically prerendered;
 * update it each January.
 */
export const FOOTER_CONTENT: FooterContent = {
  newsletter: {
    intro: `Join the ${SITE_NAME} list for a little more calm.`,
    description:
      "Seasonal rituals, wellness notes and first access to new treatments, straight to your inbox.",
  },
  linkGroups: [
    {
      title: "Navigate",
      items: [
        { label: "Services", href: "/services" },
        { label: "Our story", href: "/about" },
        { label: "Corporate wellness", href: "/corporate-wellness" },
        ...(FEATURES.giftCards ? [{ label: "Gift cards", href: "/contact" }] : []),
        { label: "Blogs", href: "/blogs" },
        { label: "Book a treatment", href: BOOKING_URL },
      ],
    },
    {
      title: "Social",
      items: SOCIAL_LINKS,
    },
    {
      title: "Official",
      items: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Accessibility", href: "/accessibility" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Support",
      items: [
        `We're here ${OPENING_HOURS.toLowerCase()}.`,
        "Drop us a note anytime.",
        { label: "Get in touch", href: "/contact" },
      ],
    },
  ],
  copyright: `© 2026 ${SITE_NAME}. All rights reserved.`,
};
