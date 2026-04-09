import { defineConfig, devices } from "@playwright/test";

const productionURL = process.env.PRODUCTION_URL;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:4173",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "edge",
      use: { ...devices["Desktop Edge"] },
    },
    {
      name: "mobile",
      use: { ...devices["iPhone 14"] },
    },
    {
      name: "mobile-landscape",
      use: {
        ...devices["iPhone 14 landscape"],
      },
    },
    {
      name: "tablet",
      use: { ...devices["iPad Mini"] },
    },
    {
      name: "small-android",
      use: { ...devices["Pixel 5"] },
    },
    {
      name: "production",
      testMatch: "production.spec.ts",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: productionURL ?? "http://localhost:4173",
      },
    },
  ],
  webServer: productionURL
    ? undefined
    : {
        command: "pnpm build && pnpm preview",
        url: "http://localhost:4173",
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
