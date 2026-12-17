import type { NavLink } from "@/types/navigation";

/** Opens the services menu (large screens) or the Services list in the small-screen menu. */
export const SERVICES_NAV_LINK: NavLink = { label: "Services", href: "/services" };

/** Links shown to the left of the wordmark on large screens, after Services. */
export const PRIMARY_NAV_LINKS: readonly NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Corporate", href: "/corporate-wellness" },
];

/** Links shown to the right of the wordmark on large screens, after the Search button. */
export const SECONDARY_NAV_LINKS: readonly NavLink[] = [
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
  { label: "Book", href: "/book" },
];
