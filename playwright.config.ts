import { defineConfig, devices } from "@playwright/test";

const IS_CI = !!process.env.CI;

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  expect: { timeout: 15_000 }, // generous for dev server Turbopack first-compile
  retries: IS_CI ? 2 : 0,
  workers: IS_CI ? 1 : undefined,
  forbidOnly: IS_CI,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: IS_CI ? "npm run start" : "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !IS_CI,
    timeout: 120_000,
  },
});
