import type { Page } from "@playwright/test";
import { utc } from "./fakeApi";
import { expect, test } from "./fixtures";
import { TOUR_TREE } from "./tourTree";

const tour = (page: Page) => page.locator("section.tour");
const panel = (page: Page) => page.getByRole("complementary", { name: "Deck details" });
const stage = (page: Page) => tour(page).locator(".stage");
const openGames = (page: Page) => page.getByRole("region", { name: /Open games/ });
const minutesAgo = (m: number) => utc(new Date(Date.now() - m * 60_000));
/** A deck's node on the level that's open. */
const node = (page: Page, name: string) => stage(page).getByRole("button", { name: new RegExp(`^${name}\\b`) });

test.describe("Grand Tour", () => {
  test("opens to the tree, where a new traveller holds no visas but can play the six continents", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour.");
    await expect(page.getByRole("group", { name: "Game mode" }).getByRole("button", { name: /Grand Tour/ })).toHaveAttribute("aria-pressed", "true");
    // continents need no visa, so they don't count among the visas
    const needVisa = TOUR_TREE.filter(([, , kind, , tileSet]) => kind !== 0 && tileSet !== null).length;
    await expect(tour(page).locator(".meter")).toContainText(`Visas 0 of ${needVisa}`);
    await expect(stage(page).locator(".node.open")).toHaveCount(6);
  });

  test("a continent opens its level, and a deck without a visa says what it needs", async ({ page }) => {
    await page.goto("/");

    await node(page, "Europe").click();
    await expect(tour(page).getByRole("navigation", { name: "Where you are" })).toContainText("Europe");
    await expect(node(page, "Spain")).toContainText("Win Europe");

    await node(page, "Istanbul").click();
    await expect(panel(page).getByRole("heading", { name: "Istanbul" })).toBeVisible();
    await expect(panel(page)).toContainText("Visa needed");
    await expect(panel(page).getByRole("listitem")).toHaveText(["Win a game on Europe", "Win a game on Asia"]);
    await expect(panel(page).getByRole("button", { name: "Play Istanbul" })).toBeDisabled();

    // Istanbul holds journeys, so it opened its own level; Back climbs to its first parent
    await expect(tour(page).getByRole("navigation", { name: "Where you are" })).toContainText("Istanbul");
    await tour(page).getByRole("button", { name: "‹ Back" }).click();
    await expect(node(page, "Spain")).toBeVisible();
  });

  test("a win opens the decks inside, which can then be played", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan", { stamps: [{ tileSet: 2, played: 1, won: 1 }] });
    await playAs(rowan);
    await page.goto("/");

    await expect(tour(page).locator(".meter")).toContainText("Stamps 1");
    await node(page, "Europe").click();
    await node(page, "Spain").click();
    await expect(panel(page)).toContainText("Visa granted");
    await panel(page).getByRole("button", { name: "Play Spain" }).click();

    await expect(page.getByRole("heading", { name: "Waiting for players" })).toBeVisible();
    expect(fake.callsTo("POST", "api/games/create/7")).toHaveLength(1);
    expect([...fake.games.values()][0].mode).toBe(0);
  });

  test("a planned deck is coming later, and its cities keep the visa it would need", async ({ page }) => {
    // every deck is built now, so this test plans the USA again (the fake API reads TOUR_TREE on each request)
    const usa = TOUR_TREE.find(([id]) => id === "usa")!;
    const built = usa[4];
    usa[4] = null;
    try {
      await page.goto("/");

      await node(page, "North America").click();
      await node(page, "USA").click();
      await expect(panel(page)).toContainText("Planned");
      await expect(panel(page).getByRole("button", { name: "Coming later" })).toBeDisabled();

      await node(page, "Los Angeles").click();
      await expect(panel(page).getByRole("listitem")).toHaveText(["Win a game on North America (until USA is built)"]);
    } finally {
      usa[4] = built;
    }
  });

  test("Free play opens every deck and starts Free play games", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await page.getByRole("group", { name: "Game mode" }).getByRole("button", { name: /Free play/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Free play.");
    await expect(tour(page).locator(".meter")).toHaveCount(0);
    await node(page, "South America").click();
    await node(page, "Peru").click();
    await expect(panel(page)).toContainText("Free play games don't earn passport stamps");
    await panel(page).getByRole("button", { name: "Play Peru" }).click();

    await expect(page.getByRole("heading", { name: "Waiting for players" })).toBeVisible();
    expect(fake.callsTo("POST", "api/games/create/6")).toHaveLength(1);
    expect([...fake.games.values()][0].mode).toBe(1);
  });

  test("the map shows the decks as pins, zoomed to a continent", async ({ page }) => {
    await page.goto("/");

    await tour(page).getByRole("button", { name: "🗺️ Map" }).click();
    await tour(page).locator(".focus").getByRole("button", { name: /South America/ }).click();
    await tour(page).getByRole("button", { name: /^Cusco: Win Peru/ }).click();

    await expect(panel(page).getByRole("heading", { name: "Cusco" })).toBeVisible();
  });

  test("a visa card's link opens the level with the new decks pulsing", async ({ page }) => {
    await page.goto("/?at=eu&fresh=spain,iceland");

    await expect(tour(page).getByRole("navigation", { name: "Where you are" }).locator("[aria-current]")).toHaveText("Europe");
    await expect(stage(page).locator(".node.fresh")).toHaveCount(2);
  });
});

test.describe("starting and joining games", () => {
  test("lists open games, Grand Tour first, and joins one", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(2, [{ userId: ash.userId, name: "Ash", template: null }]);
    const free = fake.waitingGame(3, [], { mode: 1 });
    fake.joinable = [
      { id: free.id, region: 3, playerCount: 1, lastActiveOn: minutesAgo(1), mode: 1 },
      { id: game.id, region: 2, playerCount: 1, lastActiveOn: minutesAgo(3), mode: 0 },
    ];
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    const rows = openGames(page).getByRole("listitem");
    await expect(rows).toHaveCount(2);
    await expect(rows.first()).toContainText("Europe🛂 Grand Tour");
    await expect(rows.first()).toContainText("1 of 4 players · active 3 min ago");
    await expect(rows.nth(1)).toContainText("🎲 Free play");

    await rows.first().getByRole("button", { name: /^Join Europe game/ }).click();

    await expect(page).toHaveURL(`/${game.id}`);
    await expect(page.locator(".seat").nth(1)).toContainText("Rowan (you)");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/2`)[0].body).toEqual({ id: rowan.userId, name: "Rowan", template: null });
  });

  test("a trip is joined from its waiting room, where a template is picked", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(6, [{ userId: ash.userId, name: "Ash", template: 0 }], { mode: 1 });
    fake.joinable = [{ id: game.id, region: 6, playerCount: 1, lastActiveOn: minutesAgo(1), mode: 1 }];
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await openGames(page).getByRole("button", { name: /^Join Peru game/ }).click();

    await expect(page).toHaveURL(`/${game.id}`);
    expect(fake.callsTo("POST", /\/act\//)).toHaveLength(0);
  });

  test("a game that filled up meanwhile is dropped from the list", async ({ page, fake, playAs }) => {
    const game = fake.waitingGame(3, []);
    fake.joinable = [{ id: game.id, region: 3, playerCount: 3, lastActiveOn: minutesAgo(1), mode: 0 }];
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

  test("a deck's join takes its most recently active open game", async ({ page, fake, playAs }) => {
    const older = fake.waitingGame(2, []);
    const newer = fake.waitingGame(2, []);
    const other = fake.waitingGame(4, []);
    fake.joinable = [
      { id: older.id, region: 2, playerCount: 1, lastActiveOn: minutesAgo(20), mode: 0 },
      { id: other.id, region: 4, playerCount: 1, lastActiveOn: minutesAgo(1), mode: 0 },
      { id: newer.id, region: 2, playerCount: 2, lastActiveOn: minutesAgo(5), mode: 0 },
    ];
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await node(page, "Europe").click();
    await stage(page).locator(".node.top").click();
    await panel(page).getByRole("button", { name: "Join an open game · 2" }).click();

    await expect(page).toHaveURL(`/${newer.id}`);
  });

  test("quick join with no open games starts a Grand Tour game on a deck with a visa", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    const quick = openGames(page).getByRole("button", { name: /Quick join/ });
    await expect(quick).toContainText("No open games: starts one with a random deck");
    await quick.click();

    await expect(page.getByRole("heading", { name: /waiting for players/i })).toBeVisible();
    const [call] = fake.callsTo("POST", /^api\/games\/create\/\d+$/);
    // a new traveller holds only the continents' visas
    expect(Number(call.path.split("/").pop())).toBeLessThanOrEqual(5);
  });

  test("an error starting a game is shown", async ({ page, fake, playAs }) => {
    fake.fail("POST", /^api\/games\/create\//, 500, "Out of tiles");
    await playAs(fake.guest("Rowan"));
    await page.goto("/?at=eu");

    await panel(page).getByRole("button", { name: "Play Europe" }).click();

    await expect(page.locator(".toast")).toHaveText("Couldn't create a Europe game: Out of tiles");
  });

  test("says so when open games can't be loaded", async ({ page, fake }) => {
    fake.fail("GET", /^api\/games\/joinable$/, 503, "Service Unavailable");
    await page.goto("/");

    await expect(openGames(page).getByRole("alert")).toHaveText("Couldn't load open games: Service Unavailable");
  });

  test("says so when the tour can't be loaded", async ({ page, fake }) => {
    fake.fail("GET", /^api\/tour$/, 503, "Service Unavailable");
    await page.goto("/");

    await expect(tour(page).getByRole("alert")).toHaveText("Couldn't load the game: Service Unavailable");
  });
});

test("a phone shows the tour as one list, with a deck's details in a sheet @phone", async ({ page }) => {
  await page.goto("/?at=peru");

  // only the picked deck's continent is unfolded
  const southAmerica = tour(page).getByRole("region", { name: "South America" });
  const europe = tour(page).getByRole("region", { name: "Europe" });
  await expect(southAmerica.getByRole("button", { name: "Hide South America's decks" })).toHaveAttribute("aria-expanded", "true");
  await expect(europe.getByRole("button", { name: /^Show \d+ decks/ })).toHaveAttribute("aria-expanded", "false");
  await expect(europe.getByRole("button", { name: /^Paris\b/ })).toHaveCount(0);
  await europe.getByRole("button", { name: /^Show \d+ decks/ }).click();
  // its countries are folded too: France opens to show Paris
  await expect(europe.getByRole("button", { name: /^France\b/ })).toBeVisible();
  await expect(europe.getByRole("button", { name: /^Paris\b/ })).toHaveCount(0);
  await europe.getByRole("button", { name: /^Show France's \d+ decks/ }).click();
  await expect(europe.getByRole("button", { name: /^Paris\b/ })).toBeVisible();
  // Peru, the picked deck, started unfolded
  await expect(southAmerica.getByRole("button", { name: "Hide Peru's decks" })).toHaveAttribute("aria-expanded", "true");

  await tour(page).getByRole("button", { name: /^Cusco\b/ }).click();
  const sheet = page.getByRole("dialog", { name: "Deck details" });
  await expect(sheet.getByRole("heading", { name: "Cusco" })).toBeVisible();
  await expect(sheet).toContainText("Win a game on Peru");

  // the handle fills the screen with the sheet, and Escape closes it
  await sheet.getByRole("button", { name: "Expand the details" }).click();
  await expect(sheet).toHaveClass(/\bfull\b/);
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("a phone shows the open games in a strip above the tree, and jumps down to them @phone", async ({ page }) => {
  await page.goto("/");

  // with no deck picked every continent starts folded
  await expect(tour(page).locator(".m-fold[aria-expanded=true]")).toHaveCount(0);
  const strip = page.getByRole("button", { name: /^(\d+ )?open games?$/i });
  await expect(strip).toBeVisible();
  await expect(page.getByRole("button", { name: "Quick join", exact: true })).toBeVisible();
  await strip.click();
  await expect(page.getByRole("heading", { name: /^Open games/ })).toBeInViewport();
});

test("a wide screen shows Quick join at the top too, without scrolling", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Quick join", exact: true })).toBeInViewport();
  await page.getByRole("button", { name: /^(\d+ )?open games?$/i }).click();
  await expect(page.getByRole("heading", { name: /^Open games/ })).toBeInViewport();
});
