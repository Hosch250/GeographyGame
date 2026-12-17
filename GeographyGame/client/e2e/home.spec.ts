import type { Page } from "@playwright/test";
import { utc } from "./fakeApi";
import { expect, test } from "./fixtures";

const preview = (page: Page) => page.locator("article.deck-preview");
const deckList = (page: Page) => page.locator(".deck-list");
const openGames = (page: Page) => page.getByRole("region", { name: /Open games/ });
const minutesAgo = (m: number) => utc(new Date(Date.now() - m * 60_000));

test.describe("deck browser", () => {
  test("previews the deck that's picked", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pick a deck.");
    await deckList(page).getByRole("button", { name: /^Peru/ }).click();

    await expect(preview(page).getByRole("heading", { name: "Peru" })).toBeVisible();
    await expect(preview(page).getByRole("region", { name: "Highlights" })).toContainText("Machu Picchu");
    await expect(preview(page).getByText("No open games yet: start one and share the link.")).toBeVisible();
    await expect(deckList(page).getByRole("button", { name: /^Peru/ })).toHaveAttribute("aria-current", "true");

    await deckList(page).getByRole("button", { name: /^Europe chain/ }).click();
    await expect(preview(page).getByRole("heading", { name: "Europe" })).toBeVisible();
    await expect(preview(page).getByRole("region", { name: "How to play" })).toBeVisible();
  });

  test("remembers the last deck looked at", async ({ page }) => {
    await page.goto("/");
    await deckList(page).getByRole("button", { name: /^Tokyo/ }).click();
    await page.reload();

    await expect(preview(page).getByRole("heading", { name: "Tokyo" })).toBeVisible();
  });

  test("searches decks and places", async ({ page }) => {
    await page.goto("/");
    const search = page.getByRole("searchbox", { name: "Search decks and places" });

    await search.fill("Machu Picchu");
    await expect(deckList(page).getByRole("button", { name: /^Peru/ })).toBeVisible();
    await expect(deckList(page).getByRole("button", { name: /^Europe chain/ })).toHaveCount(0);

    await search.fill("zzzz");
    await expect(page.getByText("No deck matches “zzzz”.")).toBeVisible();
  });

  test("filters by game type, and remembers it", async ({ page }) => {
    await page.goto("/");
    const types = page.getByRole("group", { name: "Game type" });

    await types.getByRole("button", { name: /Trips/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plan a trip, one stop at a time.");
    // the decks, not the game-type buttons above them
    await expect(page.locator(".deck-items").getByRole("button", { name: /chain/ })).toHaveCount(0);
    await expect(deckList(page).getByRole("button", { name: /^Cusco/ })).toBeVisible();

    await page.reload();
    await expect(types.getByRole("button", { name: /Trips/ })).toHaveAttribute("aria-pressed", "true");

    await types.getByRole("button", { name: /Border chains/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Link 10 countries that border each other.");
    await expect(deckList(page).getByRole("button", { name: /^Cusco/ })).toHaveCount(0);
  });
});

test.describe("starting and joining games", () => {
  test("starts a game of the picked deck", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    await deckList(page).getByRole("button", { name: /^Europe chain/ }).click();
    await preview(page).getByRole("button", { name: "Start a game" }).click();

    await expect(page.getByRole("heading", { name: "Waiting for players" })).toBeVisible();
    expect(fake.callsTo("POST", "api/games/create/2")).toHaveLength(1);
    const [game] = fake.games.values();
    await expect(page).toHaveURL(`/${game.id}`);
    await expect(page.locator(".seat").first()).toContainText("Rowan (you)");
  });

  test("lists open games and joins one", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(2, [{ userId: ash.userId, name: "Ash", template: null }]);
    fake.joinable = [{ id: game.id, region: 2, playerCount: 1, lastActiveOn: minutesAgo(3) }];
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    const row = openGames(page).getByRole("listitem");
    await expect(row).toHaveCount(1);
    await expect(row).toContainText("1 of 4 players · active 3 min ago");
    await expect(deckList(page).getByRole("button", { name: /^Europe chain/ }).getByLabel("1 open game")).toBeVisible();

    await row.getByRole("button", { name: /^Join Europe game/ }).click();

    await expect(page).toHaveURL(`/${game.id}`);
    await expect(page.locator(".seat").nth(1)).toContainText("Rowan (you)");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/2`)[0].body).toEqual({ id: rowan.userId, name: "Rowan", template: null });
  });

  test("a trip is joined from its waiting room, where a template is picked", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(6, [{ userId: ash.userId, name: "Ash", template: 0 }]);
    fake.joinable = [{ id: game.id, region: 6, playerCount: 1, lastActiveOn: minutesAgo(1) }];
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await openGames(page).getByRole("button", { name: /^Join Peru game/ }).click();

    await expect(page).toHaveURL(`/${game.id}`);
    expect(fake.callsTo("POST", /\/act\//)).toHaveLength(0);
  });

  test("a game that filled up meanwhile is dropped from the list", async ({ page, fake, playAs }) => {
    const game = fake.waitingGame(3, []);
    fake.joinable = [{ id: game.id, region: 3, playerCount: 3, lastActiveOn: minutesAgo(1) }];
    fake.fail("POST", /\/act\/2$/, 400, "Player limit hit");
    await playAs(fake.guest("Rowan"));
    await page.goto("/");
    await expect(openGames(page).getByRole("listitem")).toHaveCount(1);

    fake.joinable = [];
    await openGames(page).getByRole("button", { name: /^Join Africa game/ }).click();

    await expect(page.locator(".toast")).toHaveText("That game is no longer open. The list has been refreshed.");
    await expect(openGames(page).getByRole("listitem")).toHaveCount(0);
    await expect(page).toHaveURL("/");
  });

  test("the deck's quick join takes the most recently active open game", async ({ page, fake, playAs }) => {
    const older = fake.waitingGame(2, []);
    const newer = fake.waitingGame(2, []);
    const other = fake.waitingGame(4, []);
    fake.joinable = [
      { id: older.id, region: 2, playerCount: 1, lastActiveOn: minutesAgo(20) },
      { id: other.id, region: 4, playerCount: 1, lastActiveOn: minutesAgo(1) },
      { id: newer.id, region: 2, playerCount: 2, lastActiveOn: minutesAgo(5) },
    ];
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await deckList(page).getByRole("button", { name: /^Europe chain/ }).click();
    await preview(page).getByRole("button", { name: "Join an open game · 2 waiting" }).click();

    await expect(page).toHaveURL(`/${newer.id}`);
  });

  test("quick join with no open games starts one", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    const quick = page.getByRole("button", { name: /Quick join/ });
    await expect(quick).toContainText("No open games: starts one with a random deck");
    await quick.click();

    await expect(page.getByRole("heading", { name: /Waiting for players/ })).toBeVisible();
    expect(fake.callsTo("POST", /^api\/games\/create\/\d+$/)).toHaveLength(1);
  });

  test("an error starting a game is shown", async ({ page, fake, playAs }) => {
    fake.fail("POST", /^api\/games\/create\//, 500, "Out of tiles");
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await deckList(page).getByRole("button", { name: /^Europe chain/ }).click();
    await preview(page).getByRole("button", { name: "Start a game" }).click();

    await expect(page.locator(".toast")).toHaveText("Couldn't create a Europe game: Out of tiles");
  });

  test("says so when open games can't be loaded", async ({ page, fake }) => {
    fake.fail("GET", /^api\/games\/joinable$/, 503, "Service Unavailable");
    await page.goto("/");

    await expect(openGames(page).getByRole("alert")).toHaveText("Couldn't load open games: Service Unavailable");
  });
});

test("a phone shows the list, then the picked deck full screen @phone", async ({ page }) => {
  await page.goto("/");

  await deckList(page).getByRole("button", { name: /^Cusco/ }).click();
  await expect(preview(page).getByRole("heading", { name: "Cusco" })).toBeVisible();

  await preview(page).getByRole("button", { name: "Back to all decks" }).click();
  await expect(deckList(page).getByRole("button", { name: /^Cusco/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
