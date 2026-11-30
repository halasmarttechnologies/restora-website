import { formatDate, messages } from "@/i18n";

import type { BlogPost } from "./blog.types";

/** "Guides · 20 November 2026 · 4 min read", with a machine-readable <time>. */
export function BlogMeta({
  post,
  className = "",
}: {
  readonly post: Pick<BlogPost, "category" | "date" | "readingMinutes">;
  readonly className?: string;
}) {
  return (
    <p
      className={`flex flex-wrap gap-x-2 text-[11px] tracking-[0.06em] text-brand-black/60 uppercase ${className}`}
    >
      <span>{post.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{messages.blog.readingTime(post.readingMinutes)}</span>
    </p>
  );
}
