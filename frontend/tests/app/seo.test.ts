import type { Metadata } from "next";
import { describe, expect, it } from "vitest";

import { BLOG_POSTS } from "@/constants/blog";

type PageModule = {
  metadata?: Metadata;
  generateMetadata?: (props: PageProps<"/blogs/[slug]">) => Promise<Metadata>;
};

/** Every public page, by its address. */
const PAGES: [string, () => Promise<PageModule>][] = [
  ["/", () => import("@/app/(site)/page")],
  ["/services", () => import("@/app/(site)/services/page")],
  ["/services/deep-tissue", () => import("@/app/(site)/services/deep-tissue/page")],
  ["/services/swedish-relaxation", () => import("@/app/(site)/services/swedish-relaxation/page")],
  ["/services/sports-recovery", () => import("@/app/(site)/services/sports-recovery/page")],
  ["/services/prenatal", () => import("@/app/(site)/services/prenatal/page")],
  ["/services/signature-restora", () => import("@/app/(site)/services/signature-restora/page")],
  ["/services/reflexology", () => import("@/app/(site)/services/reflexology/page")],
  ["/about", () => import("@/app/(site)/about/page")],
  ["/book", () => import("@/app/(site)/book/page")],
  ["/contact", () => import("@/app/(site)/contact/page")],
  ["/faq", () => import("@/app/(site)/faq/page")],
  ["/blogs", () => import("@/app/(site)/blogs/page")],
  ["/privacy", () => import("@/app/(site)/privacy/page")],
  ["/terms", () => import("@/app/(site)/terms/page")],
  ["/accessibility", () => import("@/app/(site)/accessibility/page")],
  ...BLOG_POSTS.map(({ slug }): [string, () => Promise<PageModule>] => [
    `/blogs/${slug}`,
    () => import("@/app/(site)/blogs/[slug]/page"),
  ]),
];

async function metadataFor(path: string, load: () => Promise<PageModule>): Promise<Metadata> {
  const page = await load();
  if (page.generateMetadata) {
    const slug = path.split("/").at(-1)!;
    return page.generateMetadata({
      params: Promise.resolve({ slug }),
      searchParams: Promise.resolve({}),
    });
  }
  return page.metadata!;
}

const titleOf = ({ title }: Metadata) =>
  typeof title === "object" && title && "absolute" in title ? title.absolute : String(title);

describe.each(PAGES)("%s", (path, load) => {
  it("names itself as the one address to index (canonical)", async () => {
    expect((await metadataFor(path, load)).alternates?.canonical).toBe(path);
  });

  it("previews as itself when shared, not as the home page", async () => {
    const metadata = await metadataFor(path, load);

    expect(metadata.openGraph?.url).toBe(path);
    expect(metadata.openGraph?.title).toContain(titleOf(metadata));
    expect(metadata.openGraph?.description).toBe(metadata.description);
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("has a title and description of a length search results show in full", async () => {
    const metadata = await metadataFor(path, load);

    expect(titleOf(metadata).length).toBeLessThanOrEqual(50);
    expect(metadata.description!.length).toBeGreaterThanOrEqual(50);
    expect(metadata.description!.length).toBeLessThanOrEqual(165);
  });
});

describe("across the site", () => {
  it("gives every page its own title and description", async () => {
    const all = await Promise.all(PAGES.map(([path, load]) => metadataFor(path, load)));
    const titles = all.map(titleOf);
    const descriptions = all.map(({ description }) => description);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});
