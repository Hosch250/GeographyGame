import { firefox, type FullConfig } from "@playwright/test";

/**
 * Opens the site once before any test, so the dev server has compiled the app and pre-bundled its dependencies before
 * the first test's clock starts. Without it, whichever tests open a page first pay for all of that and can time out.
 */
export default async function globalSetup(config: FullConfig) {
  const browser = await firefox.launch();
  const page = await browser.newPage();
  await page.goto(config.projects[0].use.baseURL!, { waitUntil: "load", timeout: 120_000 });
  await browser.close();
}
