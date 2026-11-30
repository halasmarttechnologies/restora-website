import type { Metadata, Viewport } from "next";

import { SOCIAL_PREVIEW, iconsMetadata, socialMetadata } from "@/config/metadata";
import { siteConfig } from "@/config/site";
import { LANGUAGE } from "@/i18n";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // Pages set a short `title` (e.g. "About"); the template appends the brand name.
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  icons: iconsMetadata,
  // Link previews when the site is shared (image URLs become absolute via `metadataBase`).
  ...socialMetadata({ description: siteConfig.description, image: SOCIAL_PREVIEW }),
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  // The site is designed light-only; this stops browsers and in-app web views that force a
  // dark mode (e.g. some Android apps, Samsung Internet) from inverting its colours.
  colorScheme: "light",
  // Use the full screen on notched phones; `globals.css` pads the body by the safe areas.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={LANGUAGE} className="antialiased">
      <body>{children}</body>
    </html>
  );
}
