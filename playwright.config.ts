import { defineConfig, devices } from "@playwright/test"

const PORT = 3210

/** Runs against the built site, so run `npm run build` first. */
export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "on-first-retry", actionTimeout: 10_000 },
  projects: [
    { name: "computer", use: devices["Desktop Chrome"] },
    { name: "phone", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Never test an older build that is still running.
    reuseExistingServer: false,
  },
})
