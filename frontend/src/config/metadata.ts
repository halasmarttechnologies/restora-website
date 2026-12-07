import type { Metadata } from "next";

import { SITE_NAME } from "@/constants/site";
import { LOCALE } from "@/i18n";

/**
 * Browser and app icons: the logo's "r" on a brand-black tile, stored in `public/icons/`.
 * To change them, replace the files keeping the same names and sizes.
 */
export const SITE_ICONS = {
  /** Browser tab: one .ico holding 16, 32 and 48 px images. */
  favicon: { url: "/icons/favicon.ico", sizes: "48x48", type: "image/x-icon" },
  /** Higher-resolution tab, bookmark and search-result icons. */
  png: [
    { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
  /** iPhone / iPad home screen (square; iOS rounds the corners itself). */
  apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  /** Android home screen: artwork inside the safe zone, as Android may crop it to a circle. */
  maskable: { url: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png" },
} as const;

/**
 * Picture shown when a link to the site is shared (WhatsApp, iMessage, Facebook, LinkedIn,
 * X, Slack…). 1200 × 630 is the size every major platform expects.
 */
export const SOCIAL_PREVIEW = {
  url: "/images/social/og-towel.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: considered massage and wellness treatments`,
} as const;

/** Preview while coming-soon mode is on: the "Under Development" page. */
export const COMING_SOON_PREVIEW = {
  url: "/images/social/og-coming-soon.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: under development, grand-opening offer`,
} as const;

type PreviewImage = typeof SOCIAL_PREVIEW | typeof COMING_SOON_PREVIEW;

/**
 * Link-preview tags (Open Graph and X) for a page. A page that sets its own `openGraph`
 * replaces the layout's entirely, so every page builds them here to keep them complete.
 * `path` becomes `og:url`; the root layout leaves it out, so no page inherits the home page's.
 */
export function socialMetadata({
  title = SITE_NAME,
  description,
  image,
  path,
  article,
}: {
  readonly title?: string;
  readonly description: string;
  readonly image: PreviewImage;
  readonly path?: string;
  /** For a blog post: shared as an article, with its publication date. */
  readonly article?: { readonly publishedTime: string };
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: article ? "article" : "website",
      siteName: SITE_NAME,
      title,
      description,
      locale: LOCALE.replace("-", "_"),
      images: [image],
      ...(path && { url: path }),
      ...(article && { publishedTime: article.publishedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Everything a page needs for search and sharing: its title and description (see
 * `constants/seo.ts`), its canonical address, and a link preview of its own. `path` is the
 * page's address ("/services/deep-tissue"); `metadataBase` makes it absolute.
 *
 * The canonical address tells search engines which URL to index, so `/book?service=…`, the
 * `restora.ae` redirect and preview deployments all count as this one page.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  article,
}: {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  /** Use `title` as is, without the layout's " | Restora" (the home page). */
  readonly absoluteTitle?: boolean;
  readonly article?: { readonly publishedTime: string };
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...socialMetadata({
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      image: SOCIAL_PREVIEW,
      path,
      ...(article && { article }),
    }),
  };
}

/** `icons` for the root layout's metadata. */
export const iconsMetadata: Metadata["icons"] = {
  icon: [SITE_ICONS.favicon, ...SITE_ICONS.png],
  apple: [SITE_ICONS.apple],
};
