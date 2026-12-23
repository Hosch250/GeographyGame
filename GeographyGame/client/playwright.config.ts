import { defineConfig, devices } from "@playwright/test";

/** Its own port, so the tests never reuse a dev server that talks to the real API. */
const PORT = 5310;

export default defineConfig({
  testDir: "e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  // game pages load their deck's map data first, which can take a while with every test running at once
  expect: { timeout: 10_000 },
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", grepInvert: /@phone/, use: { ...devices["Desktop Firefox"], viewport: { width: 1440, height: 900 } } },
    // the specs written for a phone screen (tagged @phone) run here, and only here
    { name: "phone", grep: /@phone/, use: { ...devices["Desktop Firefox"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    // an IP, not "localhost", which can resolve to the IPv6 address while Vite listens on the IPv4 one
    command: `npm run dev -- --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
    // environment variables win over .env files: the client calls its own origin, where e2e/fakeApi.ts answers in the
    // browser, and the dev server passes nothing on to a real API
    env: { VITE_API_SERVER: "", VITE_API_PROXY: "", VITE_MAPS_KEY: "" },
  },
});
