// A relative import: `@/` paths are for the app; these tests only need the one constant.
import { BOOKING_URL } from "../src/constants/booking";

import { expect, test } from "./fixtures";

test("old /book links redirect to the booking page on Fresha", async ({ request }) => {
  const response = await request.get("/book", { maxRedirects: 0 });

  expect([307, 308]).toContain(response.status());
  expect(response.headers().location).toBe(BOOKING_URL);
});

test("every booking link opens Fresha in a new tab, and none goes to /book", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('a[href="/book"]')).toHaveCount(0);
  const fresha = page.locator(`a[href="${BOOKING_URL}"]`);
  expect(await fresha.count()).toBeGreaterThan(0);
  for (const link of await fresha.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});

test("a service page books on Fresha", async ({ page }) => {
  await page.goto("/services/deep-tissue");

  const book = page.getByRole("link", { name: /^Book now: Deep Tissue/ });
  await expect(book).toHaveAttribute("href", BOOKING_URL);
  await expect(book).toHaveAttribute("target", "_blank");
});

test("packages that Fresha doesn't sell open a WhatsApp chat", async ({ page }) => {
  await page.goto("/");

  const vip = page.getByRole("link", { name: /^Book now: VIP membership/ });
  await expect(vip).toHaveAttribute("href", /^https:\/\/wa\.me\/971559685833\?text=/);
});

/** Every site the pages may link out to. Anything else could be a planted or phishing link. */
const ALLOWED_LINK_HOSTS = new Set(["l.fresha.com", "wa.me", "www.instagram.com"]);

for (const path of ["/", "/services/deep-tissue", "/contact", "/corporate-wellness"]) {
  test(`${path} links out only to Fresha, WhatsApp and Instagram`, async ({ page }) => {
    await page.goto(path);

    const hrefs = await page
      .locator('a[href^="http"]')
      .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
    const outside = hrefs.filter((href) => new URL(href).origin !== new URL(page.url()).origin);
    expect(outside.length).toBeGreaterThan(0);
    for (const href of outside) expect(ALLOWED_LINK_HOSTS).toContain(new URL(href).hostname);
  });
}
