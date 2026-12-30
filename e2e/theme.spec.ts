import type { Page } from "@playwright/test";
import { css, expect, test } from "./fixtures";

const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme);

test.describe("the colour theme", () => {
  test("follows the system until the player picks one", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
    expect(await theme(page)).toBe("light");

    await page.emulateMedia({ colorScheme: "dark" });
    await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
    expect(await theme(page)).toBe("dark");
  });

  test("keeps the player's choice, whatever the system says, on every page", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await page.getByRole("button", { name: "Switch to light mode" }).click();
    expect(await theme(page)).toBe("light");

    await page.emulateMedia({ colorScheme: "light" });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/atlas");
    await expect(page.locator(css(".atlas svg")).first()).toBeVisible();
    expect(await theme(page)).toBe("light");
    await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
  });
});

test.describe("the atlas's key", () => {
  test("folds down to its name", async ({ page }) => {
    await page.goto("/atlas");
    await expect(page.getByText("neighbour", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Hide the key" }).click();
    await expect(page.getByText("neighbour", { exact: true })).toBeHidden();
    await expect(page.getByRole("heading", { name: "Landscapes" })).toBeVisible();
    await page.getByRole("button", { name: "Show the key" }).click();
    await expect(page.getByText("neighbour", { exact: true })).toBeVisible();
  });

  test("lights a subregion's places while hovered", async ({ page }) => {
    await page.goto("/atlas?deck=europe");
    await page.getByRole("button", { name: "Layers" }).click();
    await page.getByRole("button", { name: "Tile colours" }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator(css(".atlas-svg .theme-hi"))).toHaveCount(0);
    await page.locator(css(".legend .it")).first().hover();
    await expect(page.locator(css(".atlas-svg .theme-hi")).first()).toBeAttached();
  });
});
