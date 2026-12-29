import { defineConfig, devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel where possible. */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Keep the browser suite parallel; serialize the two SQLite write projects below. */
  workers: process.env.CI ? 4 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: "http://localhost:3005",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Global test timeout */
  timeout: 60000,

  /* Configure projects for major browsers */
  projects: [
    {
      name: "admin-chromium",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /tests\/admin\/.*\.spec\.ts/,
      workers: 1,
    },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /tests\/frontend\/.*\.spec\.ts/,
      testIgnore: /group-trainings-admin-flow\.spec\.ts/,
      dependencies: ["admin-chromium"],
    },
    {
      name: "group-training-flow",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /tests\/frontend\/group-trainings-admin-flow\.spec\.ts/,
      dependencies: ["chromium"],
      workers: 1,
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
      testMatch:
        /tests\/frontend\/(?:site-styling|language-switching)\.spec\.ts/,
      dependencies: ["group-training-flow"],
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
      testMatch: /tests\/frontend\/.*\.spec\.ts/,
      testIgnore: /group-trainings-admin-flow\.spec\.ts/,
      dependencies: ["group-training-flow"],
    },

    {
      name: "Mobile Chrome",
      use: { ...devices["Pixel 5"] },
      testMatch:
        /tests\/frontend\/(?:site-styling|language-switching)\.spec\.ts/,
      dependencies: ["group-training-flow"],
    },
    {
      name: "Mobile Safari",
      use: {
        ...devices["iPhone 12"],
        actionTimeout: 30000, // Increased timeout for Mobile Safari
        navigationTimeout: 60000, // Longer navigation timeout
      },
      retries: process.env.CI ? 2 : 1,
      testMatch:
        /tests\/frontend\/(?:site-styling|language-switching)\.spec\.ts/,
      dependencies: ["group-training-flow"],
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command:
      'bash -lc \'set -euo pipefail; trap "rm -f e2e-test.db*" EXIT; rm -f e2e-test.db*; export SWIM_ANALYSIS_STRIPE_PAYMENT_LINK=https://example.com/swim-checkout PAYLOAD_ENV=test PAYLOAD_ADMIN_EMAIL=test@example.com PAYLOAD_ADMIN_PASSWORD=test DATABASE_URI="file:${PWD}/e2e-test.db"; npm run migrate && npm run build && PORT=3005 npm start\'',
    url: "http://localhost:3005",
    timeout: 180000,
    reuseExistingServer: false,
    stdout: "ignore",
    stderr: "pipe",
  },
});
