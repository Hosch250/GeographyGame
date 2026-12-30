import type { Tile } from "./api/types";
import type { FakeApi, FakeUser } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const tile = (iso: string, name: string, borders: string[]): Tile => ({ name, iso, countInDeck: 1, bordersISOs: borders, icon: null });

// a chain of ten that border each other in order, then a tile that fits nowhere
const TILES = [
  tile("PRT", "Portugal", ["ESP"]),
  tile("ESP", "Spain", ["PRT", "FRA"]),
  tile("FRA", "France", ["ESP", "BEL", "ITA"]),
  tile("BEL", "Belgium", ["FRA", "DEU"]),
  tile("DEU", "Germany", ["BEL", "CZE"]),
  tile("CZE", "Czechia", ["DEU", "POL"]),
  tile("POL", "Poland", ["CZE", "SVK"]),
  tile("SVK", "Slovakia", ["POL", "HUN"]),
  tile("HUN", "Hungary", ["SVK", "AUT"]),
  tile("AUT", "Austria", ["HUN"]),
  tile("ISL", "Iceland", []),
];
const ICELAND = 10;
const AUSTRIA = 9;

const entry = (seq: number, type: number, player: number | null, extra: Record<string, unknown> = {}) => ({
  seq,
  at: null,
  type,
  player,
  name: null,
  pile: null,
  tile: null,
  swappedOut: null,
  stop: null,
  previousName: null,
  template: null,
  ...extra,
});

/**
 * A Europe game Rowan (seat 0) wins: dealt nine of the chain, Ash draws Iceland and throws it away, then Rowan draws
 * Austria and completes the route.
 */
function wonGame(fake: FakeApi, rowan: FakeUser) {
  const ash = fake.guest("Ash");
  const game = fake.waitingGame(2, [
    { userId: rowan.userId, name: "Rowan", template: null },
    { userId: ash.userId, name: "Ash", template: null },
  ], { gameState: 2, winningPlayerIndex: 0, mode: 1 });

  const mine = [0, 1, 2, 3, 4, 5, 6, 7, 8, null];
  const ashs = [null, null, null, null, null, null, null, null, null, null];
  const frame = (turn: number, player: number | null, extra: Record<string, unknown>) => ({
    turn,
    player,
    routes: [mine, ashs],
    hands: [null, null],
    discards: [[], [], []],
    deck: null,
    deckCount: 0,
    weather: null,
    activity: [],
    ...extra,
  });
  const frames = [
    frame(0, null, { deck: [ICELAND, AUSTRIA], deckCount: 2, activity: [entry(1, 5, 0)] }),
    frame(1, 1, { hands: [null, ICELAND], deckCount: 1, activity: [entry(2, 6, 1, { tile: ICELAND })] }),
    frame(1, 1, { discards: [[ICELAND], [], []], deckCount: 1, activity: [entry(3, 9, 1, { tile: ICELAND, pile: 0 })] }),
    frame(2, 0, { hands: [AUSTRIA, null], discards: [[ICELAND], [], []], activity: [entry(4, 6, 0, { tile: AUSTRIA })] }),
    frame(2, 0, {
      routes: [[...mine.slice(0, 9), AUSTRIA], ashs],
      discards: [[ICELAND], [], []],
      activity: [entry(5, 8, 0, { tile: AUSTRIA, stop: 9 }), entry(6, 12, 0)],
    }),
  ];

  fake.replays.set(game.id, (userId) => ({
    id: game.id,
    tileSet: 2,
    mode: 1,
    routeLength: 10,
    destination: null,
    route: null,
    players: [
      { name: "Rowan", isMe: userId === rowan.userId, template: null, bot: null, slots: null },
      { name: "Ash", isMe: userId === ash.userId, template: null, bot: null, slots: null },
    ],
    winningPlayerIndex: 0,
    turns: 2,
    tiles: TILES,
    frames,
  }));
  return game;
}

const banner = (page: import("@playwright/test").Page) => page.locator(css(".rpl-now"));
const row = (page: import("@playwright/test").Page, name: string) => page.locator(css(".rpl-row"), { hasText: name });

test.describe("replay", () => {
  test("opens on the winning move, from the finished board", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = wonGame(fake, rowan);
    await playAs(rowan);
    await page.goto(`/${game.id}/replay`);

    await expect(banner(page)).toContainText("You placed Austria at stop 10. Route complete. You win!");
    await expect(banner(page)).toContainText("Turn 2 of 2 · move 5 of 5");
    await expect(row(page, "Rowan")).toContainText("Winner · 9/9 borders");
    await expect(page.getByRole("link", { name: "Back to results" })).toHaveAttribute("href", `/${game.id}`);
  });

  test("steps through the moves with nothing hidden", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = wonGame(fake, rowan);
    await playAs(rowan);
    await page.goto(`/${game.id}/replay`);
    await expect(banner(page)).toContainText("move 5 of 5");

    await page.keyboard.press("ArrowLeft");
    await expect(banner(page)).toContainText("You drew Austria from the deck.");
    await page.keyboard.press("Shift+ArrowLeft");
    await expect(banner(page)).toContainText("Ash drew Iceland from the deck.");
    await expect(row(page, "Ash").locator(css(".rpl-hand"))).toContainText("Iceland");
    // the deck, face up in draw order
    await expect(page.locator(css(".rpl-fan.deck"))).toContainText("Austria");

    await page.getByRole("button", { name: /Ash discarded Iceland/ }).click();
    await expect(banner(page)).toContainText("Ash discarded Iceland to Discard 1.");
    await page.keyboard.press("Home");
    await expect(banner(page)).toContainText("move 1 of 5");
  });

  test("shows the game as one player saw it", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = wonGame(fake, rowan);
    await playAs(rowan);
    await page.goto(`/${game.id}/replay#move=2`);
    await expect(banner(page)).toContainText("Ash drew Iceland from the deck.");

    await page.getByRole("button", { name: "As you saw it" }).click();
    await expect(banner(page)).toContainText("Ash drew from the deck.");
    await expect(row(page, "Ash")).toContainText("Route hidden");
    await expect(row(page, "Ash").locator(css(".rpl-hand"))).not.toContainText("Iceland");
    await expect(page.locator(css(".rpl-fan.deck"))).toContainText("Face down");

    // at the end the winner's route is shown, as the finished board shows it
    await page.keyboard.press("End");
    await expect(row(page, "Rowan")).toContainText("Winner · 9/9 borders");
  });

  test("a link opens on its move and view", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = wonGame(fake, rowan);
    await playAs(fake.guest("Watcher"));
    await page.goto(`/${game.id}/replay#move=4&view=1`);

    await expect(banner(page)).toContainText("Rowan drew from the deck.");
    await expect(page.getByRole("button", { name: "As Ash saw it" })).toHaveAttribute("aria-pressed", "true");
  });

  test("a game still being played goes to the game", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [{ userId: rowan.userId, name: "Rowan", template: null }]);
    await playAs(rowan);
    await page.goto(`/${game.id}/replay`);

    await expect(page).toHaveURL(new RegExp(`/${game.id}$`));
  });
});
