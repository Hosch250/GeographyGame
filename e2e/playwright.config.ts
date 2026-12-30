import { defineConfig, devices } from "@playwright/test";

/** Its own port, so the tests never meet a server that has the real API. */
const PORT = 5310;

export default defineConfig({
  testDir: ".",
  globalSetup: "./global-setup.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // each page starts a .NET runtime of its own: more at once and the first render waits for a free core
  workers: 4,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  // the first game page in a fresh browser also starts .NET and builds the map, which is slow with other tests running
  timeout: 60_000,
  expect: { timeout: 20_000 },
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
    // the client alone, with no API behind it: fakeApi.ts answers in the browser. A Release build, as .NET code runs
    // much slower in a Debug one
    command: "dotnet run -c Release --project ../GeographyGame.Client",
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: { ASPNETCORE_URLS: `http://127.0.0.1:${PORT}` },
  },
});
