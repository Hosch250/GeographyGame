import type { PlayerHand, Route, Tile } from "./api/types";
import type { FakeApi, FakeGame, FakeUser } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const tile = (iso: string, name: string, borders: string[]): Tile => ({ name, iso, countInDeck: 1, bordersISOs: borders, icon: null });

const OLL = tile("OLL", "Ollantaytambo", ["KMA", "WAY", "POR"]);
const PAC = tile("PAC", "Pacaymayu", ["DWP", "CHA", "POR"]);
const CHA = tile("CHA", "Chaquicocha", ["PAC", "DWP", "MAC", "POR"]);
const MAC = tile("MAC", "Machu Picchu", ["CHA", "POR"]);
const RAIN = tile("~RAI", "Rain on the pass", []);

/** A small Inca Trail: three stages over three days, start and finish at either end. */
const TRAIL: Route = {
  title: "Inca Trail",
  kind: 0,
  countries: ["PER"],
  sections: ["Sacred Valley", "Dead Woman's Pass", "Cloud forest"],
  tripDays: 3,
  slots: [
    { day: 1, kind: 0, leg: null, gateway: false },
    { day: 1, kind: 1, leg: null, gateway: false },
    { day: 2, kind: 1, leg: null, gateway: false },
    { day: 2, kind: 2, leg: null, gateway: false },
    { day: 3, kind: 1, leg: null, gateway: false },
    { day: 3, kind: 3, leg: null, gateway: false },
  ],
  places: [
    { code: "OLL", name: "Ollantaytambo", fits: [0], section: 1, gateway: false, weatherDay: null, copies: 2 },
    { code: "KMA", name: "Km 82", fits: [1], section: 1, gateway: false, weatherDay: null, copies: 2 },
    { code: "WAY", name: "Wayllabamba", fits: [2], section: 1, gateway: false, weatherDay: null, copies: 2 },
    { code: "DWP", name: "Dead Woman's Pass", fits: [1], section: 2, gateway: false, weatherDay: null, copies: 2 },
    { code: "PAC", name: "Pacaymayu", fits: [2], section: 2, gateway: false, weatherDay: null, copies: 2 },
    { code: "CHA", name: "Chaquicocha", fits: [1], section: 3, gateway: false, weatherDay: null, copies: 2 },
    { code: "MAC", name: "Machu Picchu", fits: [3], section: 3, gateway: false, weatherDay: null, copies: 2 },
    { code: "POR", name: "Porters", fits: [1], section: null, gateway: false, weatherDay: null, copies: 2 },
    { code: "~RAI", name: "Rain on the pass", fits: [], section: null, gateway: false, weatherDay: 2, copies: 1 },
  ],
};

const hand = (extra: Partial<PlayerHand>): PlayerHand => ({
  tileSet: [OLL, null, null, PAC, null, null],
  tileInHand: null,
  nextActionTypes: [],
  slots: null,
  ...extra,
});

/** An Inca Trail game in play, this browser's player to move: Ollantaytambo on day 1, Pacaymayu camped on day 2. */
function trailGame(fake: FakeApi, me: FakeUser, mine: Partial<PlayerHand>, extra: Partial<FakeGame> = {}) {
  const ash = fake.guest("Ash");
  return fake.waitingGame(
    216,
    [
      { userId: me.userId, name: me.name, template: null },
      { userId: ash.userId, name: "Ash", template: null },
    ],
    { gameState: 1, routeLength: 6, route: TRAIL, hands: { [me.userId]: hand(mine), [ash.userId]: hand({}) }, ...extra },
  );
}

test("a trail shows its stages in order, and which stages each day can still hold", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  const game = trailGame(fake, me, { nextActionTypes: [4] });
  await playAs(me);
  await page.goto(`/${game.id}`);

  const stages = page.getByLabel("Stages in order");
  await expect(stages.locator("li")).toHaveText(["1 Sacred Valley", "2 Dead Woman's Pass", "3 Cloud forest"]);
  // Pacaymayu is stage 2, so the day after it can only be stage 2 or 3, and the days before it stage 1 or 2
  await expect(page.locator(css(".trip-board .db-day .db-stage"))).toHaveText(["Stages 1–2", "Stages 1–2", "Stages 2–3"]);
  // a placed tile's band numbers its stage
  await expect(page.locator(css(".trip-board .tile .t-band")).first()).toContainText("1 · Sacred Valley");
});

test("a held tile lights a linked stop only when an open slot beside it can take the tile", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  // Chaquicocha links Pacaymayu (day 2 camp), but the server says it fits none of the open slots
  const game = trailGame(fake, me, { tileInHand: CHA, nextActionTypes: [6], openSlots: [] });
  await playAs(me);
  await page.goto(`/${game.id}`);

  const details = page.locator(css(".hand-details"));
  await expect(details.locator(css(".hd-sub"))).toContainText("fits none of your open slots now");
  await expect(details.locator(css(".hd-chips li.on"))).toHaveCount(0);
  await expect(page.locator(css(".trip-board .tile.borders"))).toHaveCount(0);

  // the slot after Pacaymayu is open to it: now the link counts
  game.hands[me.userId] = hand({ tileInHand: CHA, nextActionTypes: [5, 6], openSlots: [4] });
  await page.reload();
  await expect(details.locator(css(".hd-sub"))).toContainText("fits 1 open slot, beside 1 of your stops");
  await expect(details.locator(css(".hd-chips li.on"))).toHaveText(["Pacaymayuday 2 Camp"]);
  await expect(page.locator(css(".trip-board .tile.borders"))).toHaveCount(1);
});

test("a previewed discard lights the slots the server says it could take", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  const game = trailGame(fake, me, { nextActionTypes: [4], pileOpenSlots: [[4], [], []] }, { discards: [[CHA], [], []] });
  await playAs(me);
  await page.goto(`/${game.id}`);

  await page.locator('[title="Take Chaquicocha from Discard 1"]').hover();
  await expect(page.locator(css(".hand-details .hd-sub"))).toContainText("fits 1 open slot, beside 1 of your stops");
  await expect(page.locator(css(".trip-board .tile.borders"))).toHaveCount(1);
});

test("weather you drew stays in your hand until your next turn, and you're told to draw again", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  const game = trailGame(fake, me, { nextActionTypes: [4] }, { weather: { tile: RAIN, day: 2, player: 0 } });
  await playAs(me);
  await page.goto(`/${game.id}`);

  const card = page.locator(css(".weather-card")).first();
  await expect(card).toContainText("Rain on the pass");
  await expect(card).toContainText("Locks day 2");
  await expect(page.getByText("You drew Rain on the pass: it locks day 2 for everyone until your next turn. Draw again.")).toBeVisible();

  // once the second draw arrives the weather stays, pinned to the tile drawn after it
  game.hands[me.userId] = hand({ tileInHand: CHA, nextActionTypes: [5, 6], openSlots: [4] });
  await page.reload();
  await expect(page.locator(css(".hand-with-weather .weather-card.small"))).toContainText("Day 2 locked");
});

test("the ⓘ on a trail tile opens its guidebook", async ({ page, fake, playAs }) => {
  const me = fake.guest("Rowan");
  const game = trailGame(fake, me, { tileInHand: MAC, nextActionTypes: [5, 6], openSlots: [5] });
  await playAs(me);
  await page.goto(`/${game.id}`);

  // the tile in hand floats, so it never holds still for a click: press the button instead
  await page.getByRole("button", { name: "Machu Picchu in the guidebook" }).first().press("Enter");
  const sheet = page.getByRole("article", { name: "Guidebook: Machu Picchu" });
  await expect(sheet).toBeVisible();
  await expect(sheet.locator(css(".pd-blurb"))).not.toBeEmpty();
});
