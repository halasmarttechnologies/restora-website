import type { CallToAction } from "@/types/call-to-action";

/** A block of a post: an optional `<h2>` and its paragraphs. */
export interface BlogSection {
  readonly heading?: string;
  readonly paragraphs: readonly string[];
}

export interface BlogPost {
  /** URL segment: the post lives at /blogs/<slug>. */
  readonly slug: string;
  readonly title: string;
  /** One or two sentences, shown on cards and used as the page description. */
  readonly excerpt: string;
  readonly category: string;
  /** ISO publication date, e.g. "2026-11-20". */
  readonly date: string;
  readonly readingMinutes: number;
  readonly imageSrc: string;
  /** What the photo shows, for the post page and image search. */
  readonly imageAlt?: string;
  readonly sections: readonly BlogSection[];
}

export interface BlogCardProps {
  readonly post: BlogPost;
  /** `h2` on the blog page; `h3` where the cards sit under another heading. */
  readonly headingLevel?: "h2" | "h3";
}

export interface BlogIndexProps {
  /** The page's `<h1>`. */
  readonly heading: string;
  readonly intro: string;
  readonly posts: readonly BlogPost[];
}

export interface BlogArticleProps {
  readonly post: BlogPost;
  /** Shown under the post ("More from the blog"). */
  readonly morePosts: readonly BlogPost[];
  /** Call to action at the end of every post. */
  readonly action: CallToAction;
}
