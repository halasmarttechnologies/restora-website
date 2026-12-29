import { defineConfig, devices } from "@playwright/test";

/**
 * Browser tests (`e2e/`): the built site in a real browser, on desktop and on a phone.
 *
 * - Locally and in CI they run against a production build on port 3200:
 *   `npm run build && npm run e2e` (the build must exist first).
 * - Set `E2E_BASE_URL` to test a deployed site instead, e.g. production after a deploy:
 *   `E2E_BASE_URL=https://www.restora.ae npm run e2e`.
 */
const PORT = 3200;
const deployedSite = process.env.E2E_BASE_URL;
const inCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: inCi,
  // One retry in CI absorbs a slow runner; a real failure fails twice.
  retries: inCi ? 1 : 0,
  reporter: inCi ? [["github"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: deployedSite ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: deployedSite
    ? undefined
    : {
        command: `npm run start -- -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !inCi,
        timeout: 120_000,
      },
});
