import { defineConfig, devices } from "@playwright/test";

// Not 4321, where `npm run dev` usually already runs: reusing that server would test whatever
// checkout it serves instead of this one. Override with TEST_PORT if 4390 is taken.
const port = Number(process.env.TEST_PORT ?? 4390);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // --ignore-lock keeps Astro 7 in the foreground when an AI agent runs the tests (it otherwise
    // detaches, and Playwright reports "exited early") and skips the lock a running dev server holds.
    command: `npm run dev -- --ignore-lock --port ${port}`,
    url: baseURL,
    // Fail if the port is busy rather than test a different server.
    reuseExistingServer: false,
  },
});
