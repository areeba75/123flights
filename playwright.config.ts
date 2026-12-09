import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests (tests/e2e). They run against a PRODUCTION build, because timings, image loading and the
 * hero's first paint differ in `next dev`.
 *
 *   npm run build            # once, after code changes
 *   npm run test:e2e         # starts a dedicated `next start` on E2E_PORT (default 3100)
 *
 * Environment (all optional):
 *   E2E_BASE_URL   test an already-running site instead, e.g. a Vercel preview URL (no local server is started)
 *   E2E_PORT       port for the local production server (default 3100)
 *   E2E_CHANNEL    use an installed browser instead of Playwright's Chromium, e.g. "chrome" or "msedge".
 *                  Without it, run `npx playwright install chromium` once.
 *
 * Keep one worker for full runs. The hero tests measure real timings and parallel browser work
 * can delay both rendering and axe scans on the same host.
 */
const port = Number(process.env.E2E_PORT ?? 3100);
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 90_000,
  reporter: [["list"], ["html", { open: "never" }]],
  outputDir: "test-results",
  use: {
    baseURL,
    channel: process.env.E2E_CHANNEL || undefined,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], channel: process.env.E2E_CHANNEL || undefined } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `npm run start -- -p ${port}`,
        url: baseURL,
        env: { ENQUIRY_EMAIL_ENABLED: "false" },
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
