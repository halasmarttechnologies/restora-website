import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";
import { COMING_SOON_PREVIEW, socialMetadata } from "@/config/metadata";
import { COMING_SOON, COMING_SOON_SHARE_DESCRIPTION } from "@/constants/coming-soon";

export const metadata: Metadata = {
  title: COMING_SOON.heading,
  description: COMING_SOON.brand.description,
  // A temporary page: keep it out of search results.
  robots: { index: false, follow: false },
  // Shared links (to `/` while coming-soon mode is on) preview this page.
  ...socialMetadata({ description: COMING_SOON_SHARE_DESCRIPTION, image: COMING_SOON_PREVIEW }),
};

/**
 * Shown at `/` while coming-soon mode is on (`src/proxy.ts` rewrites the home page here).
 * Outside the `(site)` route group, so it has no navbar or footer.
 */
export default function ComingSoonPage() {
  return <ComingSoon {...COMING_SOON} />;
}
