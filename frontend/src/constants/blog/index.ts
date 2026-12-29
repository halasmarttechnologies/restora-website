import type { BlogIndexProps, BlogPost } from "@/components/blog";
import { BOOKING_URL } from "@/constants/booking";
import type { CallToAction } from "@/types/call-to-action";

import { BLOG_POSTS } from "./posts";

export { BLOG_POSTS };

/** The /blogs page. Placeholder copy. */
export const BLOG_INDEX: BlogIndexProps = {
  heading: "blogs",
  intro:
    "Notes on massage, recovery and rest from our therapists: practical, short and easy to read.",
  posts: BLOG_POSTS,
};

/** Call to action at the end of every post. */
export const BLOG_ACTION: CallToAction = { label: "Book a treatment", href: BOOKING_URL };

/** How many other posts to suggest under a post. */
const MORE_POSTS_COUNT = 3;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Other posts to suggest under `slug`, newest first. */
export function getMorePosts(slug: string): readonly BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== slug).slice(0, MORE_POSTS_COUNT);
}
