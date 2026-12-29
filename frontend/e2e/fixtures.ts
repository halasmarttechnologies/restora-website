import { test as base, expect } from "@playwright/test";

/** Analytics hosts: blocked in tests, so test runs never count as real visits. */
const ANALYTICS_HOSTS = ["googletagmanager.com", "google-analytics.com", "analytics.google.com"];

/** True for a request to one of the analytics hosts or a subdomain of one, by exact hostname. */
function isAnalytics(url: string): boolean {
  if (!URL.canParse(url)) return false;
  const { hostname } = new URL(url);
  return ANALYTICS_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
}

/**
 * `test` with analytics blocked and the page's console errors collected in `consoleErrors`
 * (requests blocked here are left out). Import `test` and `expect` from this file.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    await page.route(
      (url) => isAnalytics(url.href),
      (route) => route.abort(),
    );
    page.on("console", (message) => {
      // A blocked request logs "Failed to load resource" against its own URL.
      if (message.type() !== "error" || isAnalytics(message.location().url)) return;
      errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await use(errors);
  },
});

export { expect };
