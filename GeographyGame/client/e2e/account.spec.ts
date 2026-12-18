import type { Page } from "@playwright/test";
import { utc } from "./fakeApi";
import { expect, test } from "./fixtures";

const passport = (page: Page) => page.getByRole("region", { name: "Your passport" });
const stat = (page: Page, label: string) => page.locator(".acct-stats .stat", { hasText: label }).locator("b").first();
const hoursAgo = (h: number) => utc(new Date(Date.now() - h * 3_600_000));

test.describe("a guest's account page", () => {
  test("offers to sign up and to forget the guest", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/account");

    await expect(page.getByRole("heading", { name: "Your account" })).toBeVisible();
    await expect(passport(page)).toContainText("Guest");
    await expect(passport(page)).toContainText("Rowan");
    await expect(passport(page).getByRole("button", { name: "Create account" })).toBeVisible();
    await expect(passport(page).getByRole("button", { name: "Log in" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Forget me on this device" })).toBeVisible();
    await expect(stat(page, "Games played")).toHaveText("0");
    await expect(stat(page, "Win rate")).toHaveText("–");
    await expect(page.getByText("No games yet. Your games show up here.")).toBeVisible();
  });

  test("signs up from the passport", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/account");

    await passport(page).getByRole("button", { name: "Create account" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    await dialog.getByLabel("Username").fill("rowan");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Create account" }).click();

    await expect(page.locator(".acct-toast")).toHaveText("You're signed up as rowan");
    await expect(passport(page)).toContainText("No. rowan");
    await expect(passport(page)).toContainText("Signed in as rowan");
    await expect(page.getByRole("button", { name: "Forget me on this device" })).toHaveCount(0);
  });

  test("logs in from the passport and shows the account's stats", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    fake.member("marlo", "correct horse 1", { name: "Marlo", played: 7, won: 3 });
    await page.goto("/account");

    await passport(page).getByRole("button", { name: "Log in" }).click();
    const dialog = page.getByRole("dialog", { name: "Log in" });
    await dialog.getByLabel("Username").fill("marlo");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Log in" }).click();

    await expect(page.locator(".acct-toast")).toHaveText("Welcome back, Marlo");
    await expect(passport(page)).toContainText("Signed in as marlo");
    await expect(stat(page, "Games played")).toHaveText("7");
  });

  test("forgetting the guest starts this browser over", async ({ page, fake, playAs, cookieUser }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/account");

    await page.getByRole("button", { name: "Forget me on this device" }).click();
    const dialog = page.getByRole("dialog", { name: "Forget me on this device?" });
    await dialog.getByRole("button", { name: "Forget me" }).click();

    await expect(page.locator(".acct-toast")).toHaveText("This browser is a new player now");
    await expect(passport(page)).toContainText("No name yet");
    const me = await cookieUser();
    expect(me?.userId).toBeTruthy();
    expect(me?.userId).not.toBe(rowan.userId);
  });

  test("cancelling keeps the guest", async ({ page, fake, playAs, cookieUser }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/account");

    await page.getByRole("button", { name: "Forget me on this device" }).click();
    const dialog = page.getByRole("dialog", { name: "Forget me on this device?" });
    await dialog.getByRole("button", { name: "Cancel" }).click();

    await expect(dialog).toBeHidden();
    expect((await cookieUser())?.userId).toBe(rowan.userId);
  });
});

test.describe("a member's account page", () => {
  test("shows stats, stamps and recent games", async ({ page, fake, playAs }) => {
    const marlo = fake.member("marlo", "correct horse 1", {
      name: "Marlo",
      played: 2,
      won: 1,
      stamps: [
        { tileSet: 2, played: 1, won: 1 },
        { tileSet: 4, played: 1, won: 0 },
      ],
      games: [
        { id: "peru-game", tileSet: 6, result: "Waiting", players: 1, turns: 0, lastActiveOn: hoursAgo(1), mode: 0 },
        { id: "europe-game", tileSet: 2, result: "Won", players: 3, turns: 14, lastActiveOn: hoursAgo(5), mode: 0 },
        { id: "asia-game", tileSet: 4, result: "Lost", players: 2, turns: 1, lastActiveOn: hoursAgo(30), mode: 0 },
      ],
    });
    await playAs(marlo);
    await page.goto("/account");

    await expect(passport(page)).toContainText("No. marlo");
    await expect(passport(page)).toContainText("Signed in as marlo");
    await expect(stat(page, "Games played")).toHaveText("2");
    await expect(stat(page, "Wins")).toHaveText("1");
    await expect(stat(page, "Win rate")).toHaveText("50%");
    await expect(stat(page, "Stamps collected")).toContainText("2");

    const stamps = page.locator(".stamps .stamp:not(.off)");
    await expect(stamps).toHaveCount(2);
    await expect(page.locator('.stamp[title="Europe: 1 played, 1 won"]').getByLabel("won")).toBeVisible();
    await expect(page.locator('.stamp[title="Asia: 1 played, 0 won"]').getByLabel("won")).toHaveCount(0);

    const rows = page.locator(".grows .grow");
    await expect(rows).toHaveCount(3);
    await expect(rows.nth(0)).toContainText("Waiting");
    await expect(rows.nth(0)).toContainText("Waiting for players");
    await expect(rows.nth(0).getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/peru-game");
    await expect(rows.nth(1)).toContainText("Won");
    await expect(rows.nth(1)).toContainText("3 players · 5 h ago · 14 turns");
    await expect(rows.nth(1).getByRole("link", { name: "View" })).toHaveAttribute("href", "/europe-game");
    await expect(rows.nth(2)).toContainText("1 turn");

    // the game-type filter
    await page.getByRole("group", { name: "Game type" }).getByRole("button", { name: "Trips" }).click();
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("Peru");
    await page.getByRole("group", { name: "Game type" }).getByRole("button", { name: "Border chain" }).click();
    await expect(rows).toHaveCount(2);
  });

  test("changes the password", async ({ page, fake, playAs }) => {
    const marlo = fake.member("marlo", "correct horse 1");
    await playAs(marlo);
    await page.goto("/account");

    await passport(page).getByRole("button", { name: "Change password" }).click();
    const dialog = page.getByRole("dialog", { name: "Change password" });
    await dialog.getByLabel("Current password").fill("not it at all");
    await dialog.getByLabel("New password").fill("brand new pass");
    await dialog.getByRole("button", { name: "Change password" }).click();
    await expect(dialog.getByRole("alert")).toHaveText("Your current password isn't right.");

    await dialog.getByLabel("Current password").fill("correct horse 1");
    await dialog.getByRole("button", { name: "Change password" }).click();
    await expect(page.locator(".acct-toast")).toHaveText("Password changed");
    expect(fake.users.get(marlo.userId)?.password).toBe("brand new pass");
  });

  test("a new password must be long enough", async ({ page, fake, playAs }) => {
    await playAs(fake.member("marlo", "correct horse 1"));
    await page.goto("/account");

    await passport(page).getByRole("button", { name: "Change password" }).click();
    const dialog = page.getByRole("dialog", { name: "Change password" });
    await dialog.getByLabel("Current password").fill("correct horse 1");
    await dialog.getByLabel("New password").fill("short");
    await expect(dialog.getByRole("button", { name: "Change password" })).toBeDisabled();
  });

  test("logging out makes this browser a new guest", async ({ page, fake, playAs, cookieUser }) => {
    const marlo = fake.member("marlo", "correct horse 1", { played: 4 });
    await playAs(marlo);
    await page.goto("/account");
    await expect(stat(page, "Games played")).toHaveText("4");

    await passport(page).getByRole("button", { name: "Log out" }).click();
    await page.getByRole("dialog", { name: "Log out of marlo?" }).getByRole("button", { name: "Log out" }).click();

    await expect(page.locator(".acct-toast")).toHaveText("Logged out");
    await expect(passport(page)).toContainText("Guest");
    await expect(stat(page, "Games played")).toHaveText("0");
    const me = await cookieUser();
    expect(me?.userId).not.toBe(marlo.userId);
    expect(me?.username).toBeUndefined();
    // the account itself is untouched
    expect(fake.users.get(marlo.userId)?.username).toBe("marlo");
  });

  test("picks a colour", async ({ page, fake, playAs, cookieUser }) => {
    const marlo = fake.member("marlo", "correct horse 1");
    await playAs(marlo);
    await page.goto("/account");

    const colours = passport(page).getByRole("radiogroup", { name: "Your colour" });
    await expect(colours.getByRole("radio", { name: "Colour 1" })).toHaveAttribute("aria-checked", "true");
    await colours.getByRole("radio", { name: "Colour 3" }).click();

    await expect(colours.getByRole("radio", { name: "Colour 3" })).toHaveAttribute("aria-checked", "true");
    expect((await cookieUser())?.color).toBe("#4f7fd1");
    await expect.poll(() => fake.users.get(marlo.userId)?.color).toBe("#4f7fd1");
  });
});

test("a browser that signed up elsewhere learns its username", async ({ page, fake, playAs, cookieUser }) => {
  // the cookie predates usernames: the account page brings it up to date
  const marlo = fake.member("marlo", "correct horse 1");
  await playAs({ ...marlo, username: undefined });
  await page.goto("/account");

  await expect(passport(page)).toContainText("Signed in as marlo");
  await expect.poll(async () => (await cookieUser())?.username).toBe("marlo");
});

test("says so when the account can't be loaded", async ({ page, fake, playAs }) => {
  await playAs(fake.guest("Rowan"));
  fake.fail("GET", /^api\/account$/, 500, "The database is having a nap.");
  await page.goto("/account");

  await expect(page.getByRole("alert")).toHaveText("The database is having a nap.");
});

test("the account page fits a phone @phone", async ({ page, fake, playAs }) => {
  await playAs(fake.guest("Rowan"));
  await page.goto("/account");

  // the sign-up box moves below the games on a phone
  await expect(page.getByRole("region", { name: "Sign up" }).getByRole("button", { name: "Create account" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
