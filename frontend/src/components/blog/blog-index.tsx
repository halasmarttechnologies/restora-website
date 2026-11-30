import { messages } from "@/i18n";

import { BlogCard } from "./blog-card";
import type { BlogIndexProps } from "./blog.types";

const HEADING_ID = "blog-heading";

/** The /blogs page: heading, intro and every post as a card (1, 2 or 3 columns). */
export function BlogIndex({ heading, intro, posts }: BlogIndexProps) {
  return (
    <section
      aria-labelledby={HEADING_ID}
      data-light-page
      className="rounded-xl bg-brand-background px-3 pt-28 pb-12 text-brand-black sm:px-5 sm:pt-32 lg:px-[30px] lg:pt-40 lg:pb-20"
    >
      <div className="mx-auto max-w-xl px-2 text-center">
        <h1
          id={HEADING_ID}
          className="text-[32px] leading-tight tracking-[-0.02em] lowercase sm:text-[40px]"
        >
          {heading}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-brand-black/80">{intro}</p>
      </div>

      <ul
        aria-label={messages.blog.postsLabel}
        className="mx-auto mt-10 grid max-w-[1500px] gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-3"
      >
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} />
          </li>
        ))}
      </ul>
    </section>
  );
}
