import { css, expect, test } from "./fixtures";

/** What GeographyGame.Client.Play brings: the code of the game, atlas, deck and replay pages, their styles, and SignalR. */
const PLAY = /GeographyGame\.Client\.Play|SignalR/;

test.describe("loading the pages on demand", () => {
  test("the home page shows without the game's code, which follows by itself", async ({ page }) => {
    const files: string[] = [];
    page.on("request", (request) => { if (PLAY.test(request.url())) files.push(request.url()); });
    // held back, so that the page can't have needed it
    let release = () => {};
    const held = new Promise<void>((resolve) => { release = resolve; });
    await page.route(PLAY, async (route) => { await held; await route.continue(); });

    await page.goto("/");
    await expect(page.getByRole("button", { name: "Quick join" }).first()).toBeVisible();
    release();
    await expect.poll(() => files.filter((url) => /Client\.Play\..*wasm/.test(url)).length).toBe(1);
    await expect.poll(() => files.filter((url) => url.endsWith(".css")).length).toBe(1);
    expect(files.some((url) => url.includes("SignalR"))).toBe(true);
  });

  test("a page whose code doesn't arrive says so, and can try again", async ({ page }) => {
    await page.route(PLAY, (route) => route.abort());
    await page.goto("/atlas");
    await expect(page.getByRole("alert")).toContainText("This page couldn't be loaded.");

    await page.unroute(PLAY);
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.locator(css(".atlas svg")).first()).toBeVisible();
  });

  test("a page that couldn't be loaded doesn't block the next one", async ({ page }) => {
    await page.route(PLAY, (route) => route.abort());
    await page.goto("/atlas");
    await expect(page.getByRole("alert")).toContainText("This page couldn't be loaded.");

    await page.unroute(PLAY);
    // straight to another page, as the browser's back button does, without "Try again"
    await page.evaluate(() => {
      history.pushState(null, "", "/deck/9999");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(page.getByRole("heading", { name: "Deck not found" })).toBeVisible();
    await expect(page.getByRole("alert")).toHaveCount(0);
  });
});
