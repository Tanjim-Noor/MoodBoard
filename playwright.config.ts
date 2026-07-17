import { defineConfig, devices } from "@playwright/test";

const externalBaseUrl = process.env.MOODBOARD_E2E_BASE_URL;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: externalBaseUrl ?? "http://127.0.0.1:4175",
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: externalBaseUrl
    ? undefined
    : {
        command: "npm run build && npm run preview -- --port 4175 --strictPort",
        url: "http://127.0.0.1:4175",
        reuseExistingServer: false,
        timeout: 240_000,
      },
});
