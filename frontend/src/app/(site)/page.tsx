import type { Metadata } from "next";

import { BrandStory } from "@/components/brand-story";
import { Editorial } from "@/components/editorial";
import { FeatureBanner } from "@/components/feature-banner";
import { FeaturedServices } from "@/components/featured-services";
import { Hero } from "@/components/hero";
import { MilestoneBanner } from "@/components/milestone-banner";
import { Packages } from "@/components/packages";
import { pageMetadata } from "@/config/metadata";
import {
  HOME_BRAND_STORY,
  HOME_EDITORIAL,
  HOME_FEATURE_BANNER,
  HOME_HERO,
  HOME_MILESTONE,
} from "@/constants/home";
import { PACKAGES_CONTENT } from "@/constants/packages";
import { HOME_SEO } from "@/constants/seo";
import { FEATURED_SERVICES } from "@/constants/services";

export const metadata: Metadata = pageMetadata({ ...HOME_SEO, path: "/", absoluteTitle: true });

export default function Home() {
  return (
    <>
      {/* First screen: the hero fills the viewport below the announcement bar. */}
      <div className="flex min-h-[calc(100svh-72px)] flex-col sm:min-h-[calc(100svh-80px)] lg:min-h-[calc(100svh-89px)]">
        <Hero {...HOME_HERO} />
      </div>
      <FeaturedServices services={FEATURED_SERVICES} />
      <FeatureBanner {...HOME_FEATURE_BANNER} />
      <Editorial {...HOME_EDITORIAL} />
      <BrandStory {...HOME_BRAND_STORY} />
      {/* Prices last, just before the closing banner and the footer. */}
      <Packages {...PACKAGES_CONTENT} />
      <MilestoneBanner {...HOME_MILESTONE} />
    </>
  );
}
