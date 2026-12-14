// tests/playwright.config.mjs – Phase 0 (14.12.2026): Absichern vor dem Umbau.
// Start: cd tests && npm install && npx playwright install chromium && npm test
import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT || 8790);

export default defineConfig({
  testDir: ".",
  testMatch: /.*\.spec\.mjs$/,
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "de-DE",
    serviceWorkers: "block",          // Tests sehen immer die Dateien aus dem Repo, nie einen Cache
  },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1280, height: 900 } } },
    { name: "handy", use: { ...devices["Pixel 7"], browserName: "chromium" } },
  ],
  webServer: {
    command: "node server.mjs",
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
