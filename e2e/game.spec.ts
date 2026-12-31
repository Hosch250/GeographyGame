import type { Page } from "@playwright/test";
import type { Destination, PlayerHand, Tile } from "./api/types";
import { tinyUuid, utc, type FakeApi, type FakeGame, type FakeUser } from "./fakeApi";
import { css, expect, test } from "./fixtures";
import { TOUR_TREE } from "./tourTree";

const tile = (iso: string, name: string, borders: string[]): Tile => ({ name, iso, countInDeck: 1, bordersISOs: borders, icon: null });

const FRANCE = tile("FRA", "France", ["ESP", "BEL", "DEU", "CHE", "ITA", "LUX", "AND", "MCO"]);
const SPAIN = tile("ESP", "Spain", ["FRA", "PRT", "AND"]);
const PORTUGAL = tile("PRT", "Portugal", ["ESP"]);
const ITALY = tile("ITA", "Italy", ["FRA", "CHE", "AUT", "SVN", "SMR", "VAT"]);
const GERMANY = tile("DEU", "Germany", ["FRA", "BEL", "NLD", "LUX", "DNK", "POL", "CZE", "AUT", "CHE"]);
const AUSTRIA = tile("AUT", "Austria", ["DEU", "CZE", "SVK", "HUN", "SVN", "ITA", "CHE", "LIE"]);
const CZECHIA = tile("CZE", "Czechia", ["DEU", "POL", "SVK", "AUT"]);
const POLAND = tile("POL", "Poland", ["DEU", "CZE", "SVK", "UKR", "BLR", "LTU", "RUS"]);
const SLOVAKIA = tile("SVK", "Slovakia", ["POL", "CZE", "AUT", "HUN", "UKR"]);
const HUNGARY = tile("HUN", "Hungary", ["SVK", "AUT", "SVN", "HRV", "SRB", "ROU", "UKR"]);
const BELGIUM = tile("BEL", "Belgium", ["FRA", "LUX", "DEU", "NLD"]);
const FULL_ROUTE = [PORTUGAL, SPAIN, BELGIUM, GERMANY, CZECHIA, POLAND, SLOVAKIA, AUSTRIA, HUNGARY, ITALY];

const PERU: Destination = {
  title: "Peru",
  country: "PER",
  tripDays: 8,
  templates: [
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 7],
  ],
  places: [],
};

const hand = (extra: Partial<PlayerHand>): PlayerHand => ({
  tileSet: Array(10).fill(null),
  tileInHand: null,
  nextActionTypes: [],
  slots: null,
  ...extra,
});

/** A Europe game in play: this browser's player in the first seat, Ash in the second. */
function europeGame(fake: FakeApi, me: FakeUser, mine: Partial<PlayerHand>, extra: Partial<FakeGame> = {}) {
  const ash = fake.guest("Ash");
  return fake.waitingGame(
    2,
    [
      { userId: me.userId, name: me.name, template: null },
      { userId: ash.userId, name: "Ash", template: null },
    ],
    { gameState: 1, hands: { [me.userId]: hand(mine), [ash.userId]: hand({}) }, ...extra },
  );
}

const status = (page: Page) => page.locator(css(".status-pill [role=status]"));
const byTitle = (page: Page, title: string) => page.locator(`[title="${title}"]`);

test.describe("waiting room", () => {
  test("the host starts once a second player is in", async ({ page, fake, playAs }) => {
    // the game screen loads twice and then starts a game, which takes a while when the suite runs in parallel
    test.slow();
    const rowan = fake.guest("Rowan");
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(2, [{ userId: rowan.userId, name: "Rowan", template: null }], {
      hands: { [rowan.userId]: hand({ nextActionTypes: [4] }), [ash.userId]: hand({}) },
    });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByText("1 of 4 seats taken.")).toBeVisible();
    await expect(page.locator(css(".seat")).first()).toContainText("Rowan (you)");
    await expect(page.locator(css(".seat")).first()).toContainText("Host");
    await expect(page.locator(css(".seat.open"))).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Start game" })).toBeDisabled();

    // Ash joins from another browser; the page picks it up the next time it loads the game
    game.seats.push({ userId: ash.userId, name: "Ash", template: null });
    await page.reload();
    await expect(page.getByText("2 of 4 seats taken.")).toBeVisible();
    await page.getByRole("button", { name: "Start game" }).click();

    await expect(status(page)).toHaveText("Your turn. Draw a tile to fill an empty stop on your route.");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/8`)).toHaveLength(1);
  });

  test("a visitor joins under their name", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(2, [{ userId: ash.userId, name: "Ash", template: null }]);
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByRole("button", { name: "Start game" })).toHaveCount(0);
    await expect(page.getByRole("textbox", { name: "Your name" })).toHaveValue("Rowan");
    await page.getByRole("textbox", { name: "Your name" }).fill("Ro");
    await page.getByRole("button", { name: "Join game" }).click();

    await expect(page.locator(css(".seat")).nth(1)).toContainText("Ro (you)");
    await expect(page.getByText("Waiting for the host to start…")).toBeVisible();
    expect(fake.callsTo("POST", `api/games/${game.id}/act/2`)[0].body).toEqual({ id: rowan.userId, name: "Ro", template: null });
  });

  test("a full game can't be joined", async ({ page, fake, playAs }) => {
    const seats = ["Ash", "Bo", "Cy", "Di"].map((name) => ({ userId: fake.guest(name).userId, name, template: null }));
    const game = fake.waitingGame(2, seats);
    await playAs(fake.guest("Rowan"));
    await page.goto(`/${game.id}`);

    await expect(page.getByRole("button", { name: "Game is full" })).toBeDisabled();
  });

  test("a player renames themselves", async ({ page, fake, playAs, cookieUser }) => {
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [{ userId: rowan.userId, name: "Rowan", template: null }]);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const rename = page.getByRole("button", { name: "Rename" });
    await expect(rename).toBeDisabled();
    await page.getByRole("textbox", { name: "Your name" }).fill("Rowan B");
    await rename.click();

    await expect(page.locator(css(".seat")).first()).toContainText("Rowan B (you)");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/7`)[0].body).toEqual({ id: rowan.userId, newName: "Rowan B" });
    expect((await cookieUser())?.name).toBe("Rowan B");
  });

  test("leaving goes back to the lobby", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [
      { userId: ash.userId, name: "Ash", template: null },
      { userId: rowan.userId, name: "Rowan", template: null },
    ]);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await page.getByRole("button", { name: "Leave" }).click();

    await expect(page).toHaveURL("/");
    expect(game.seats.map((s) => s.name)).toEqual(["Ash"]);
  });

  test("the host makes the game private, and guests are told", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [{ userId: rowan.userId, name: "Rowan", template: null }]);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const toggle = page.getByRole("checkbox", { name: /Private game/ });
    await expect(toggle).not.toBeChecked();
    // the box follows the game, so it ticks once the server has made the game private
    await toggle.click();
    await expect(toggle).toBeChecked();
    expect(fake.callsTo("POST", `api/games/${game.id}/act/11`)[0].body).toEqual({ private: true });
    expect(game.isPrivate).toBe(true);

    await playAs(fake.guest("Ash"));
    await page.reload();
    await expect(page.getByText("This game is private: it isn't listed on the home page.")).toBeVisible();
    await expect(page.getByRole("checkbox", { name: /Private game/ })).toHaveCount(0);
  });

  test("the host removes a guest, who can't join again", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(2, [
      { userId: rowan.userId, name: "Rowan", template: null },
      { userId: ash.userId, name: "Ash", template: null },
    ]);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByRole("button", { name: "Remove Rowan" })).toHaveCount(0);
    await page.getByRole("button", { name: "Remove Ash" }).click();

    await expect(page.getByText("1 of 4 seats taken.")).toBeVisible();
    expect(fake.callsTo("POST", `api/games/${game.id}/act/3`)[0].body).toEqual({ id: rowan.userId, seat: 1, name: "Ash" });

    await playAs(ash);
    await page.reload();
    await expect(page.getByText("The host removed you from this game.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Join game" })).toHaveCount(0);
  });

  test("a guest gets no Remove buttons", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [
      { userId: ash.userId, name: "Ash", template: null },
      { userId: rowan.userId, name: "Rowan", template: null },
    ]);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByText("2 of 4 seats taken.")).toBeVisible();
    await expect(page.getByRole("button", { name: /^Remove / })).toHaveCount(0);
  });

  test("a trip is joined with the template the visitor picks", async ({ page, fake, playAs }) => {
    const ash = fake.guest("Ash");
    const game = fake.waitingGame(6, [{ userId: ash.userId, name: "Ash", template: 0 }], { destination: PERU, routeLength: 13, mode: 1 });
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByRole("heading", { name: "Peru: waiting for players" })).toBeVisible();
    await expect(page.locator(css(".seat")).first()).toContainText("Template A");
    const join = page.getByRole("button", { name: "Pick a template to join" });
    await expect(join).toBeDisabled();

    const templates = page.locator(css(".tpls"));
    await templates.getByRole("radio", { name: /^Template B/ }).click();
    await expect(templates.getByRole("radio", { name: /^Template B/ })).toHaveAttribute("aria-checked", "true");
    await page.getByRole("button", { name: "Join game" }).click();

    await expect(page.locator(css(".seat")).nth(1)).toContainText("Rowan (you)");
    await expect(page.locator(css(".seat")).nth(1)).toContainText("Template B");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/2`)[0].body).toEqual({ id: rowan.userId, name: "Rowan", template: 1 });
  });

  test("a player in a trip changes their template", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(6, [{ userId: rowan.userId, name: "Rowan", template: null }], { destination: PERU, routeLength: 13 });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByText("you get template A if you don't pick")).toBeVisible();
    await page.locator(css(".tpls")).getByRole("radio", { name: /^Template C/ }).click();

    await expect(page.locator(css(".seat")).first()).toContainText("Template C");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/9`)[0].body).toEqual({ id: rowan.userId, template: 2 });
  });
});

test.describe("playing", () => {
  test("draws a tile and places it in an empty stop", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { nextActionTypes: [4] }, {
      onMove(type, body, userId, g) {
        const mine = g.hands[userId];
        if (type === 4) {
          mine.tileInHand = SPAIN;
          mine.nextActionTypes = [5];
        } else if (type === 5) {
          mine.tileSet[body.atIndex as number] = mine.tileInHand;
          mine.tileInHand = null;
          mine.nextActionTypes = [];
          g.currentPlayerIndex = 1;
        }
      },
    });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Your turn. Draw a tile to fill an empty stop on your route.");
    await byTitle(page, "Draw from the deck").click();

    await expect(status(page)).toHaveText("Place Spain in an empty stop on your route.");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/4`)[0].body).toEqual({ drawFrom: "Deck" });

    await byTitle(page, "Stop 4 (empty)").click();

    await expect(status(page)).toHaveText("Ash is playing…");
    await expect(byTitle(page, "4. Spain")).toBeVisible();
    expect(fake.callsTo("POST", `api/games/${game.id}/act/5`)[0].body).toEqual({ atIndex: 3 });
  });

  test("takes the top of a discard pile", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE], nextActionTypes: [4] }, {
      discards: [[FRANCE], [], []],
      onMove(_type, _body, userId, g) {
        g.hands[userId].tileInHand = g.discards[0].pop()!;
        g.hands[userId].nextActionTypes = [5, 6];
      },
    });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Your turn. Draw from the deck or take the top of a discard pile.");
    // an empty pile can't be drawn from
    await expect(byTitle(page, "Discard 2")).toBeVisible();
    await byTitle(page, "Take France from Discard 1").click();

    await expect(status(page)).toHaveText("Swap France into a stop on your route, or discard it.");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/4`)[0].body).toEqual({ drawFrom: "Discard1" });
  });

  test("shows a discard's hint when the route holds two copies of a card", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE.slice(0, 9), SPAIN], nextActionTypes: [4] }, { discards: [[FRANCE], [], []] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await byTitle(page, "Take France from Discard 1").hover();

    const details = page.locator(css(".hand-details"));
    await expect(details.locator(css(".hd-sub"))).toContainText("borders 3 of your stops");
    await expect(details.locator("li").filter({ hasText: "Spain" })).toContainText("stop 10");
  });

  test("discards onto the first empty pile to end the turn", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE], tileInHand: FRANCE, nextActionTypes: [5, 6] }, {
      discards: [[GERMANY], [], []],
      onMove(_type, body, userId, g) {
        const index = Number(String(body.discardTo).slice(-1)) - 1;
        g.discards[index].push(g.hands[userId].tileInHand!);
        g.hands[userId].tileInHand = null;
        g.hands[userId].nextActionTypes = [];
        g.currentPlayerIndex = 1;
      },
    });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    // empty piles fill from the left: Discard 3 waits for Discard 2
    await expect(byTitle(page, "Discard 3")).toBeVisible();
    await byTitle(page, "Discard France to Discard 2").click();

    await expect(status(page)).toHaveText("Ash is playing…");
    expect(fake.callsTo("POST", `api/games/${game.id}/act/6`)[0].body).toEqual({ discardTo: "Discard2" });
  });

  test("can't move while another player is playing", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { currentPlayerIndex: 1, discards: [[FRANCE], [], []] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Ash is playing…");
    await expect(byTitle(page, "Draw from the deck")).toHaveCount(0);
    await expect(byTitle(page, "Deck")).toBeVisible();
    await expect(byTitle(page, "Discard 1")).toBeVisible();
  });

  test("a refused move is shown to the player", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { nextActionTypes: [4] });
    fake.fail("POST", /\/act\/4$/, 400, "The deck is empty");
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await byTitle(page, "Draw from the deck").click();

    await expect(page.locator(css(".game-toast"))).toHaveText("The deck is empty");
    await expect(status(page)).toHaveText("Your turn. Draw a tile to fill an empty stop on your route.");
  });

  test("the winner is announced", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 1 });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Ash completed their route and wins!");
    await expect(page.getByRole("link", { name: "▶ Watch the replay" })).toHaveAttribute("href", `/${game.id}/replay`);
  });

  test("winning says so", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0 });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Route complete. You win!");
  });
});

test.describe("game over", () => {
  test("a Grand Tour game's end shows what it earned, then the visas it opened", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan", { stamps: [{ tileSet: 2, played: 1, won: 1 }] });
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0 });
    rowan.achievements.earned = [
      { id: "first", gameId: game.id, on: utc(new Date()), why: null, deck: null },
      { id: "big", gameId: game.id, on: utc(new Date()), why: "Germany has 9 borders", deck: null },
      { id: "local", gameId: "older", on: utc(new Date()), why: "3 Peru games in a row", deck: 6 },
    ];
    rowan.achievements.progress = [{ id: "globe", have: 1, need: 6, deck: null, done: null }];
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const card = page.getByRole("dialog", { name: "Route complete. You win!" });
    await expect(card).toContainText("2 new");
    await expect(card.locator(css(".earned-item b"))).toHaveText(["First stampNEW", "CrossroadsNEW"]);
    await expect(card.locator(css(".earned-item small")).nth(1)).toHaveText("Germany has 9 borders");
    await expect(card.locator(css(".nearly"))).toHaveText(/Globetrotter: 1 of 6/);
    await expect(page.getByRole("dialog", { name: "Visa granted" })).toHaveCount(0);

    await card.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog", { name: "Visa granted" })).toBeVisible();

    await page.reload();
    await expect(status(page)).toHaveText("Route complete. You win!");
    await expect(page.getByRole("dialog", { name: /You win/ })).toHaveCount(0);
  });

  test("a loss says who won, and Play again starts a game on the same deck", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 1 });
    rowan.achievements.earned = [{ id: "first", gameId: game.id, on: utc(new Date()), why: null, deck: null }];
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const card = page.getByRole("dialog", { name: "Ash completed their route and wins!" });
    await expect(card).toContainText("Losing still counts");
    await expect(card.getByRole("link", { name: "▶ Watch the replay" })).toHaveAttribute("href", `/${game.id}/replay`);
    await card.getByRole("button", { name: "Play again" }).click();

    await expect(page.getByRole("heading", { name: "Waiting for players" })).toBeVisible();
    expect(fake.callsTo("POST", "api/games/create/2")).toHaveLength(1);
  });

  test("Play again after a private game starts another private one", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 1, isPrivate: true });
    rowan.achievements.earned = [{ id: "first", gameId: game.id, on: utc(new Date()), why: null, deck: null }];
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await page.getByRole("dialog", { name: "Ash completed their route and wins!" }).getByRole("button", { name: "Play again" }).click();

    await expect(page.getByRole("checkbox", { name: /Private game/ })).toBeChecked();
    expect([...fake.games.values()].filter((g) => g.id !== game.id).map((g) => g.isPrivate)).toEqual([true]);
  });

  test("a Free play game's end shows no card", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0, mode: 1 });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(status(page)).toHaveText("Route complete. You win!");
    expect(fake.callsTo("GET", /achievements$/)).toHaveLength(0);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test.describe("visa granted", () => {
  test("a first Grand Tour win on a deck shows the visas it opens", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan", { stamps: [{ tileSet: 2, played: 1, won: 1 }] });
    const game = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0 });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    // the built decks whose only visa is Europe's (Istanbul needs Asia too)
    const opened = TOUR_TREE.filter(([, , , parents, tileSet]) => tileSet !== null && parents.length === 1 && parents[0] === "eu");
    const card = page.getByRole("dialog", { name: "Visa granted" });
    await expect(card).toContainText("Europe is in your passport.");
    await expect(card.locator(css(".vstamp b"))).toHaveText(opened.map(([, name]) => name));
    await card.getByRole("button", { name: "See the tour" }).click();

    await expect(page).toHaveURL(`/?at=eu&fresh=${opened.map(([id]) => id).join(",")}`);
    await expect(page.locator(css(".stage .node.fresh"))).toHaveCount(opened.length);
  });

  test("a later win, or a Free play win, shows no card", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan", { stamps: [{ tileSet: 2, played: 3, won: 2 }] });
    const again = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0 });
    const free = europeGame(fake, rowan, { tileSet: [...FULL_ROUTE] }, { gameState: 2, winningPlayerIndex: 0, mode: 1 });
    await playAs(rowan);

    await page.goto(`/${again.id}`);
    await expect(status(page)).toHaveText("Route complete. You win!");
    await expect.poll(() => fake.callsTo("GET", "api/tour").length).toBe(1);
    await page.goto(`/${free.id}`);
    await expect(status(page)).toHaveText("Route complete. You win!");

    expect(fake.callsTo("GET", "api/tour")).toHaveLength(1);
    await expect(page.getByRole("dialog", { name: "Visa granted" })).toHaveCount(0);
  });
});

test("a game that doesn't exist says so", async ({ page }) => {
  await page.goto(`/${tinyUuid()}`);

  await expect(page.getByRole("heading", { name: "Game not found" })).toBeVisible();
  await expect(page.getByText("Check the link, or start a new game from the lobby.")).toBeVisible();
});

test("an address that isn't a page says so", async ({ page }) => {
  await page.goto("/no-such-page");

  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "start a new game from the lobby" }).click();
  await expect(page).toHaveURL("/");
});

test("dragging the map leaves its place names as they are, and zooming places them again", async ({ page, fake, playAs }) => {
  const rowan = fake.guest("Rowan");
  const game = europeGame(fake, rowan, { nextActionTypes: [4] });
  await playAs(rowan);
  await page.goto(`/${game.id}`);
  const shown = page.locator(css(".labels text.show"));
  await expect(shown.filter({ hasText: "France" }).first()).toBeAttached();
  const layer = page.locator('svg[aria-label="World map"] > g');
  const before = await layer.getAttribute("transform");

  // placing hundreds of names is slow, so a drag that writes to them makes the map stutter
  await page.evaluate(() => {
    const seen = { writes: 0 };
    Object.assign(window, { nameWrites: seen });
    const watch = new MutationObserver((changes) => (seen.writes += changes.length));
    for (const name of document.querySelectorAll("svg text[data-w]")) watch.observe(name, { attributes: true });
  });
  const writes = () => page.evaluate(() => (window as unknown as { nameWrites: { writes: number } }).nameWrites.writes);
  await page.mouse.move(700, 400);
  await page.mouse.down();
  await page.mouse.move(600, 380, { steps: 5 });
  await page.mouse.up();
  await expect(layer).not.toHaveAttribute("transform", before!);
  // the names would be written in the next frame
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  expect(await writes()).toBe(0);

  await page.mouse.wheel(0, 600);
  await expect.poll(writes).toBeGreaterThan(0);
});

test("a phone shows the short turn status @phone", async ({ page, fake, playAs }) => {
  const rowan = fake.guest("Rowan");
  const game = europeGame(fake, rowan, { nextActionTypes: [4] });
  await playAs(rowan);
  await page.goto(`/${game.id}`);

  await expect(page.getByRole("status").filter({ hasText: "Your turn" }).first()).toHaveText("Your turn: draw a tile");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
