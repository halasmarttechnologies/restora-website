import type { PackageItem, PackagesProps } from "@/components/packages";
import { REGULAR_PRICES } from "@/constants/booking";
import { messages } from "@/i18n";
import { formatAed, quote, whatsappLink } from "@/lib/booking";

/**
 * Bought as one purchase, in AED. Booked on WhatsApp, where the team arranges the sessions.
 * Add, rename or reprice a package here.
 */
const PACKAGES = [
  { name: "10-session package", price: 3_900 },
  { name: "VIP membership", price: 10_000 },
] as const;

/**
 * One session of each length, from the price list in `constants/booking.ts` (so an offer
 * shows here too). "Book now" opens the booking form.
 */
const SESSIONS: readonly PackageItem[] = Object.keys(REGULAR_PRICES).flatMap((key) => {
  const minutes = Number(key);
  const price = quote(minutes, 1, null);
  if (!price) return [];
  return {
    name: messages.booking.minutes(minutes),
    price: price.perPerson,
    usualPrice: price.regularPerPerson,
    note: messages.packages.perPerson,
    href: "/book",
  };
});

/** The "packages & pricing" section on the home and services pages. */
export const PACKAGES_CONTENT: PackagesProps = {
  heading: "packages & pricing",
  intro: "The same price for every treatment.",
  groups: [
    { heading: "Sessions", items: SESSIONS },
    {
      heading: "Packages",
      items: PACKAGES.map(({ name, price }) => ({
        name,
        price,
        href: whatsappLink(`Hello Restora, I'd like to book the ${name} (${formatAed(price)}).`),
        external: true,
      })),
    },
  ],
};
