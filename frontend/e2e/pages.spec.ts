import { expect, test } from "./fixtures";

/** Every public page, with the main heading it must show. */
const PAGES = [
  { path: "/", heading: "Luxury Massage in Dubai, Delivered to Your Door" },
  { path: "/services", heading: "our services" },
  { path: "/services/deep-tissue", heading: "Deep Tissue" },
  { path: "/services/swedish-relaxation", heading: "Swedish Relaxation" },
  { path: "/services/sports-recovery", heading: "Sports Recovery" },
  { path: "/services/prenatal", heading: "Prenatal" },
  { path: "/services/reflexology", heading: "Reflexology" },
  { path: "/services/signature-restora", heading: "Signature Restora" },
  { path: "/about", heading: null },
  { path: "/corporate-wellness", heading: "corporate wellness" },
  { path: "/contact", heading: "contact us" },
  { path: "/blogs", heading: "blogs" },
  { path: "/faq", heading: "frequently asked questions" },
  { path: "/privacy", heading: "privacy policy" },
  { path: "/terms", heading: "terms of service" },
  { path: "/accessibility", heading: "accessibility" },
] as const;

for (const { path, heading } of PAGES) {
  test(`${path} loads with its heading, no errors and no sideways scrolling`, async ({
    page,
    consoleErrors,
  }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Restora/);
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    if (heading) await expect(h1).toHaveText(heading, { ignoreCase: true });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    ).toBeLessThanOrEqual(0);
    expect(consoleErrors).toEqual([]);
  });
}

test("a blog post opens from the blog list", async ({ page, consoleErrors }) => {
  await page.goto("/blogs");
  const firstPost = page.locator('main a[href^="/blogs/"]').first();
  const href = await firstPost.getAttribute("href");

  await page.goto(href ?? "/blogs");

  expect(page.url()).toContain(href);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  expect(consoleErrors).toEqual([]);
});

test("an unknown page returns a 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");

  expect(response?.status()).toBe(404);
});
