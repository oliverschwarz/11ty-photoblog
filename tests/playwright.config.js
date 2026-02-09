import { defineConfig } from "@playwright/test";

/**
 * Playwright configuration for the 11ty photoblog e2e tests.
 *
 * Starts the Eleventy dev server before tests run, then tests hit
 * the local server. The site is built and served automatically.
 */
export default defineConfig({
  testDir: ".",
  timeout: 30000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",

  use: {
    baseURL: "http://localhost:8274",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],

  webServer: {
    command: "npx eleventy --serve --port=8274",
    cwd: "..",
    port: 8274,
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
  },
});
