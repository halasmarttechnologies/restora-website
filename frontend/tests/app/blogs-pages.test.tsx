import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import BlogPostPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/(site)/blogs/[slug]/page";
import BlogsPage, { metadata } from "@/app/(site)/blogs/page";
import { PAGE_SEO } from "@/constants/seo";
import { BLOG_POSTS } from "@/constants/blog";
import { formatDate } from "@/i18n";

import { renderPage } from "./render-page";

const props = (slug: string) => ({
  params: Promise.resolve({ slug }),
  searchParams: Promise.resolve({}),
});

describe("Blogs page", () => {
  it("renders its heading inside main, on a light page", () => {
    renderPage(<BlogsPage />);

    const main = screen.getByRole("main");
    expect(main).toContainElement(screen.getByRole("heading", { level: 1, name: "blogs" }));
    expect(main.querySelector("[data-light-page]")).not.toBeNull();
    expect(metadata.title).toBe(PAGE_SEO.blogs.title);
  });

  it("lists every post with its title, excerpt, date and a link to it", () => {
    renderPage(<BlogsPage />);

    const posts = within(screen.getByRole("list", { name: "Posts" })).getAllByRole("article");
    expect(posts).toHaveLength(BLOG_POSTS.length);
    BLOG_POSTS.forEach(({ slug, title, excerpt, date }, index) => {
      const card = posts[index]!;
      expect(within(card).getByRole("link", { name: title })).toHaveAttribute(
        "href",
        `/blogs/${slug}`,
      );
      expect(within(card).getByText(excerpt)).toBeInTheDocument();
      expect(within(card).getByText(formatDate(date))).toBeInTheDocument();
    });
  });
});

describe("Blog post page", () => {
  const [post, ...others] = BLOG_POSTS;

  it("pre-builds a page for every post", async () => {
    expect(await generateStaticParams()).toEqual(BLOG_POSTS.map(({ slug }) => ({ slug })));
  });

  it("uses the post title and excerpt as its metadata", async () => {
    const meta = await generateMetadata(props(post!.slug));

    expect(meta.title).toBe(post!.title);
    expect(meta.description).toBe(post!.excerpt);
  });

  it("renders the post: title, date, reading time and every section", async () => {
    renderPage(await BlogPostPage(props(post!.slug)));

    const main = screen.getByRole("main");
    expect(within(main).getByRole("heading", { level: 1, name: post!.title })).toBeInTheDocument();
    expect(within(main).getByText(formatDate(post!.date)).closest("time")).toHaveAttribute(
      "datetime",
      post!.date,
    );
    // Scoped to the post: suggested posts below have their own reading times.
    const article = main.querySelector("article")!;
    expect(within(article).getByText(`${post!.readingMinutes} min read`)).toBeInTheDocument();
    post!.sections.forEach(({ heading }) => {
      if (heading)
        expect(within(main).getByRole("heading", { level: 2, name: heading })).toBeTruthy();
    });
    expect(within(main).getByRole("link", { name: "All posts" })).toHaveAttribute("href", "/blogs");
  });

  it("links to other posts, not itself", async () => {
    renderPage(await BlogPostPage(props(post!.slug)));

    const more = screen.getByRole("region", { name: "More from the blog" });
    expect(within(more).queryByRole("link", { name: post!.title })).toBeNull();
    expect(within(more).getAllByRole("article").length).toBeGreaterThan(0);
    expect(others.length).toBeGreaterThan(0);
  });

  it("responds with not found for an unknown post", async () => {
    await expect(BlogPostPage(props("no-such-post"))).rejects.toThrow();
  });
});
