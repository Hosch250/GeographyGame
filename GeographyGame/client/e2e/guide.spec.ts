import { expect, test } from "./fixtures";

test("a new player is nudged to the guide, which then stops nudging", async ({ page }) => {
  await page.goto("/");
  const nudge = page.getByRole("note").filter({ hasText: "New here?" });
  await expect(nudge).toBeVisible();

  await nudge.getByRole("link", { name: "Read the guide" }).click();
  await expect(page).toHaveURL(/\/guide$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How to play");
  for (const h of ["The goal", "Your first turns", "A turn", "Kinds of deck", "Grand Tour and Free play", "Tips"]) {
    await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
  }

  await page.getByRole("link", { name: "Find a game →" }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour.");
  await expect(page.getByRole("note").filter({ hasText: "New here?" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /How to play/ })).toBeVisible();
});

test("dismissing the nudge keeps it away", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("note").filter({ hasText: "New here?" }).getByRole("button", { name: "Dismiss" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour.");
  await expect(page.getByRole("note").filter({ hasText: "New here?" })).toHaveCount(0);
});

test("a game links to the guide in a new tab", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  const ash = fake.guest("Ash");
  const hand = { tileSet: Array(10).fill(null), tileInHand: null, nextActionTypes: [], slots: null };
  const game = fake.waitingGame(2, [{ userId: me.userId, name: "Rowan", template: null }, { userId: ash.userId, name: "Ash", template: null }], {
    gameState: 1,
    hands: { [me.userId]: hand, [ash.userId]: hand },
  });
  await playAs(me);
  await page.goto(`/${game.id}`);
  const link = page.getByRole("link", { name: "How to play" });
  await expect(link).toHaveAttribute("href", "/guide");
  await expect(link).toHaveAttribute("target", "_blank");
});
