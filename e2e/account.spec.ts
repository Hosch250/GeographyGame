import type { Page } from "@playwright/test";
import { utc } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const passport = (page: Page) => page.getByRole("region", { name: "Your passport" });
const stat = (page: Page, label: string) => page.locator(css(".acct-stats .stat"), { hasText: label }).locator("b").first();
const openTab = (page: Page, name: string) => page.getByRole("tab", { name: new RegExp(`^${name}`) }).click();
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

    await expect(page.locator(css(".toast"))).toHaveText("You're signed up as rowan");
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

    await expect(page.locator(css(".toast"))).toHaveText("Welcome back, Marlo");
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

    await expect(page.locator(css(".toast"))).toHaveText("This browser is a new player now");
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

    // the overview has the collected stamps and the latest games, without replays
    await expect(page.getByRole("region", { name: "Stamps" }).getByRole("listitem")).toHaveCount(2);
    await expect(page.getByRole("region", { name: "Recent games" }).getByRole("listitem")).toHaveCount(3);
    await expect(page.getByRole("link", { name: "▶ Replay" })).toHaveCount(0);

    // the stamp book opens at the first continent with a stamp; its chips turn to the others
    await page.getByRole("button", { name: "See all stamps" }).click();
    await expect(page).toHaveURL(/\/account#stamps$/);
    await expect(page.getByRole("tab", { name: "Stamps 2" })).toBeFocused();
    const stamps = page.locator(css(".stamps .stamp:not(.off)"));
    await expect(stamps).toHaveCount(1);
    await expect(page.locator(css('.stamp[title="Europe: 1 played, 1 won"]')).getByLabel("won")).toBeVisible();
    await page.getByRole("group", { name: "Continents" }).getByRole("button", { name: /^Asia/ }).click();
    await expect(stamps).toHaveCount(1);
    await expect(page.locator(css('.stamp[title="Asia: 1 played, 0 won"]'))).toBeVisible();
    await expect(page.locator(css('.stamp[title="Asia: 1 played, 0 won"]')).getByLabel("won")).toHaveCount(0);

    await openTab(page, "Games");
    const rows = page.locator(css(".grows .grow"));
    await expect(rows).toHaveCount(3);
    await expect(rows.nth(0)).toContainText("Waiting");
    await expect(rows.nth(0)).toContainText("Waiting for players");
    await expect(rows.nth(0).getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/peru-game");
    await expect(rows.nth(1)).toContainText("Won");
    await expect(rows.nth(1)).toContainText("3 players · 5 h ago · 14 turns");
    await expect(rows.nth(1).getByRole("link", { name: "View" })).toHaveAttribute("href", "/europe-game");
    // a finished game, won or lost, can be replayed; one still waiting can't
    await expect(rows.nth(1).getByRole("link", { name: "▶ Replay" })).toHaveAttribute("href", "/europe-game/replay");
    await expect(rows.nth(2).getByRole("link", { name: "▶ Replay" })).toHaveAttribute("href", "/asia-game/replay");
    await expect(rows.nth(0).getByRole("link", { name: "▶ Replay" })).toHaveCount(0);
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
    await expect(page.locator(css(".toast"))).toHaveText("Password changed");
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

    await expect(page.locator(css(".toast"))).toHaveText("Logged out");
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

test("says so when the account can't be loaded", async ({ page, fake, playAs }) => {
  await playAs(fake.guest("Rowan"));
  fake.fail("GET", /^api\/account$/, 500, "The database is having a nap.");
  await page.goto("/account");

  await expect(page.getByRole("alert")).toHaveText("The database is having a nap.");
});

test("the account page fits a phone @phone", async ({ page, fake, playAs }) => {
  await playAs(fake.guest("Rowan"));
  await page.goto("/account");

  // every device has its own font, and this is one of the widest
  await page.addStyleTag({ content: "* { font-family: Verdana, sans-serif !important }" });

  // the sign-up box moves below the games on a phone
  await expect(page.getByRole("region", { name: "Sign up" }).getByRole("button", { name: "Create account" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  // every tab fits too
  for (const name of ["Stamps", "Achievements", "Games", "Friends"]) {
    await openTab(page, name);
    await expect(page.getByRole("tabpanel", { name: new RegExp(`^${name}`) })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(390);
  }
});

test.describe("achievements", () => {
  const section = (page: Page) => page.getByRole("region", { name: "Achievements" });
  const button = (page: Page, name: RegExp) => section(page).getByRole("button", { name });
  const show = (page: Page, name: string) => section(page).getByRole("group", { name: "Show" }).getByRole("button", { name, exact: true }).click();

  test("lists every achievement, earned or not, with how to get each", async ({ page, fake, playAs }) => {
    await playAs(
      fake.guest("Rowan", {
        stamps: [{ tileSet: 21, played: 5, won: 2 }],
        achievements: {
          earned: [
            { id: "first", gameId: "g1", on: "2026-03-12T10:00:00", why: null, deck: null },
            { id: "local", gameId: "g3", on: "2026-04-02T10:00:00", why: "3 Rome games in a row", deck: 21 },
            { id: "local", gameId: "g6", on: "2026-05-02T10:00:00", why: "3 Europe games in a row", deck: 2 },
            { id: "resident", gameId: "g5", on: "2026-04-20T10:00:00", why: "5 Rome games in a row", deck: 21 },
            { id: "offbeat", gameId: "g4", on: "2026-04-10T10:00:00", why: "Iceland: one copy, 1 link", deck: 2 },
            { id: "offbeat", gameId: "g7", on: "2026-05-10T10:00:00", why: "Appian Way: one copy, 2 links", deck: 21 },
          ],
          progress: [
            { id: "native", have: 7, need: 10, deck: 21, done: null },
            { id: "globe", have: 4, need: 6, deck: null, done: null },
          ],
          hints: { earlyBird: [24], nightOwl: [24], dawnToDusk: [{ tileSet: 24, morning: "Sunrise hike", evening: "Sunset" }] },
        },
      }),
    );
    await page.goto("/account");

    await expect(stat(page, "Achievements")).toHaveText("4 / 36");
    // the overview leads with what's closest to done
    const next = page.getByRole("region", { name: "Next achievements" }).locator(css(".ach"));
    await expect(next).toHaveCount(5);
    await expect(next.nth(0)).toContainText("Rome: 7 of 10");
    await expect(next.nth(1)).toContainText("4 of 6");
    await expect(page.locator(css(".stamp"), { hasText: "Rome" }).locator(css(".tier-mark"))).toHaveAttribute("aria-label", "Resident");

    await openTab(page, "Achievements");
    await expect(page).toHaveURL(/\/account#achievements$/);
    await expect(section(page)).toContainText("4 of 36");
    await expect(section(page).locator(css(".ach"))).toHaveCount(36);

    // a tier earned on two decks, newest first; one under way shows the run
    const local = button(page, /^Local/);
    await expect(local).toContainText("×2");
    await expect(local).toContainText("Europe, Rome");
    await expect(button(page, /^Native/)).toContainText("Rome: 7 of 10");
    await expect(button(page, /^Globetrotter/)).toContainText("4 of 6");

    // secrets stay hidden until earned
    await show(page, "Secret");
    await expect(section(page).locator(css(".ach"))).toHaveText(["?SecretKeep playing to find it", "?SecretKeep playing to find it", "?SecretKeep playing to find it"]);

    await show(page, "All");
    await local.click();
    const detail = page.getByRole("dialog", { name: "Local" });
    // dates follow the browser's locale
    await expect(detail).toContainText(/Earned (2 Apr|Apr 2),? 2026/);
    await expect(detail.locator(css(".rung.got"))).toHaveCount(2);
    await expect(detail.locator(css(".chips span"))).toHaveText([/^Europe · (2 May|May 2),? 2026$/, /^Rome · (2 Apr|Apr 2),? 2026$/]);
    await detail.getByRole("button", { name: "Close" }).click();
    await expect(detail).toHaveCount(0);

    // earned once for each deck, in one game: the details say what earned it on each
    const offbeat = button(page, /^Off the beaten track/);
    await expect(offbeat).toContainText("×2");
    await expect(offbeat).toContainText("Rome, Europe");
    await offbeat.click();
    await expect(page.getByRole("dialog", { name: "Off the beaten track" }).locator(css(".chips span"))).toHaveText([
      "Rome · Appian Way: one copy, 2 links",
      "Europe · Iceland: one copy, 1 link",
    ]);
    await page.keyboard.press("Escape");

    await button(page, /^Dawn to dusk/).click();
    await expect(page.getByRole("dialog", { name: "Dawn to dusk" }).locator(css(".chips"))).toHaveText("Cape Town · Sunrise hike → Sunset");
    await page.keyboard.press("Escape");

    await show(page, "Earned");
    await expect(section(page).locator(css(".ach"))).toHaveCount(4);
    await show(page, "Not yet");
    await expect(section(page).locator(css(".ach"))).toHaveCount(32);
  });

  test("a new player has none yet", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/account");

    await expect(stat(page, "Achievements")).toHaveText("0 / 36");
    await expect(page.getByRole("button", { name: /First stamp/ })).toContainText("Finish a game");
    await openTab(page, "Achievements");
    await show(page, "Earned");
    await expect(section(page)).toContainText("None yet.");
  });
});
