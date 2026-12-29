import { test as base, expect } from "@playwright/test";

/** Analytics hosts: blocked in tests, so test runs never count as real visits. */
const ANALYTICS = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com/;

/**
 * `test` with analytics blocked and the page's console errors collected in `consoleErrors`
 * (requests blocked here are left out). Import `test` and `expect` from this file.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    await page.route(ANALYTICS, (route) => route.abort());
    page.on("console", (message) => {
      // A blocked request logs "Failed to load resource" against its own URL.
      if (message.type() !== "error" || ANALYTICS.test(message.location().url)) return;
      errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await use(errors);
  },
});

export { expect };
