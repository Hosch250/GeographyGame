import type { Page } from "@playwright/test";
import type { Goal, PlayerHand, Tile } from "./api/types";
import type { FakeApi, FakeUser } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const tile = (iso: string, name: string, borders: string[]): Tile => ({ name, iso, countInDeck: 1, bordersISOs: borders, icon: null });

// a chain of ten that border each other in order
const ROUTE = [
  tile("PRT", "Portugal", ["ESP"]),
  tile("ESP", "Spain", ["PRT", "FRA"]),
  tile("FRA", "France", ["ESP", "BEL"]),
  tile("BEL", "Belgium", ["FRA", "NLD"]),
  tile("NLD", "Netherlands", ["BEL", "DEU"]),
  tile("DEU", "Germany", ["NLD", "POL"]),
  tile("POL", "Poland", ["DEU", "LTU"]),
  tile("LTU", "Lithuania", ["POL", "LVA"]),
  tile("LVA", "Latvia", ["LTU", "EST"]),
  tile("EST", "Estonia", ["LVA"]),
];

const goal = (id: string, family: Goal["family"], icon: string, title: string, rule: string, rate: number, lookIn: string): Goal => ({
  id,
  family,
  icon,
  title,
  rule,
  lookIn,
  rate,
});

const CITY = goal("urban", "People", "🌃", "City Lights", "3 places over 80% urban", 43, "People → Urban share");
const CARS = goal("cars", "Trade", "🚗", "Motor Show", "5 places exporting cars", 33, "Trade → Exports");
const POCKET = goal("pocket", "Land", "🔍", "Small Wonders", "2 places under 30,000 km²", 42, "Land → Area");
const OFFER = [CITY, CARS, POCKET];

const hand = (extra: Partial<PlayerHand>): PlayerHand => ({
  tileSet: Array(10).fill(null),
  tileInHand: null,
  nextActionTypes: [],
  slots: null,
  ...extra,
});

/** A Europe game with goal cards, in play: this browser's player in the first seat, Ash in the second. */
function goalGame(fake: FakeApi, me: FakeUser, mine: Partial<PlayerHand>, ash: Partial<PlayerHand> = {}) {
  const other = fake.guest("Ash");
  const game = fake.waitingGame(
    2,
    [
      { userId: me.userId, name: me.name, template: null },
      { userId: other.userId, name: "Ash", template: null },
    ],
    { gameState: 1, goalsOn: true, hands: { [me.userId]: hand(mine), [other.userId]: hand(ash) } },
  );
  return { game, ash: other };
}

const status = (page: Page) => page.locator(css(".status-pill [role=status]"));
const SHOTS = process.env.GOAL_SHOTS;
const shot = async (page: Page, name: string) => {
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` });
};

test.describe("goal cards", () => {
  test("the host turns goal cards on in the waiting room", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const game = fake.waitingGame(2, [{ userId: rowan.userId, name: "Rowan", template: null }], {
      hands: { [rowan.userId]: hand({ nextActionTypes: [3, 7, 11, 12] }) },
    });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const toggle = page.getByRole("checkbox", { name: /Goal cards/ });
    await expect(toggle).not.toBeChecked();
    await toggle.click();
    await expect(toggle).toBeChecked();
    expect(fake.callsTo("POST", `api/games/${game.id}/act/12`)[0].body).toEqual({ on: true });
    await shot(page, "waiting-room");
  });

  test("a player keeps one of three goals, then sees it with its progress", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const { game } = goalGame(fake, rowan, { goalOffer: OFFER, nextActionTypes: [13] });
    game.goalProgress = { cars: { met: false, have: 2, need: 5, counting: ["ESP", "DEU"] } };
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const picker = page.getByRole("dialog", { name: "Pack your guidebook" });
    await expect(picker).toBeVisible();
    await expect(status(page)).toHaveText("Pack your guidebook: keep one of your three goals before you draw.");
    const cards = picker.getByRole("radiogroup", { name: "Keep 1 goal" }).getByRole("radio");
    await expect(cards).toHaveCount(3);
    await expect(picker.getByRole("button", { name: "Pick a goal to keep" })).toBeDisabled();
    await shot(page, "picker-desktop");

    await cards.nth(1).click();
    await expect(cards.nth(1)).toHaveAttribute("aria-checked", "true");
    await picker.getByRole("button", { name: "Keep Motor Show" }).click();

    expect(fake.callsTo("POST", `api/games/${game.id}/act/13`)[0].body).toEqual({ goal: "cars" });
    await expect(picker).toBeHidden();
    await expect(page.getByText("Packed. Waiting for Ash.")).toBeVisible();
    const panel = page.locator(css(".d-goal"));
    await expect(panel).toContainText("Motor Show");
    await expect(panel).toContainText("5 places exporting cars");
    await expect(panel.getByRole("status")).toHaveText("Route 0 of 9 links·Goal 2 of 5");
    await expect(page.locator(css(".d-activity"))).toContainText("You kept 🚗 Motor Show as your goal.");
  });

  test("the picker closes to look at the map and a pill brings it back", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const { game } = goalGame(fake, rowan, { goalOffer: OFFER, nextActionTypes: [13] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await page.getByRole("button", { name: "Close, to look at the map" }).click();
    await expect(page.getByRole("dialog", { name: "Pack your guidebook" })).toBeHidden();
    await page.getByRole("button", { name: "🎒 Pack your guidebook" }).click();
    await expect(page.getByRole("dialog", { name: "Pack your guidebook" })).toBeVisible();
  });

  test("a finished route that misses the goal says so, and the counting tiles carry a dot", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const kept: Goal = { ...CITY, progress: { met: false, have: 2, need: 3, counting: ["BEL", "NLD"] }, routeComplete: true };
    const { game } = goalGame(fake, rowan, { tileSet: ROUTE, goal: kept, nextActionTypes: [4] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const goalStatus = page.locator(css(".d-goal")).getByRole("status");
    await expect(goalStatus).toHaveText("Route 9 of 9 links·Goal 2 of 3");
    await expect(goalStatus).toHaveClass(/amber/);
    await expect(status(page)).toHaveText("Your route is complete, but it doesn't meet your goal yet. Draw, and keep working on it.");
    await expect(page.locator(css(".tile .gdot"))).toHaveCount(2);
    await expect(page.locator(css(".d-goal"))).toContainText("Belgium, Netherlands");

    // hovering the goal lights up the places that count
    await page.locator(css(".d-goal .g-compact")).hover();
    await expect(page.locator(css(".tile.goal-hl"))).toHaveCount(2);
    await shot(page, "in-game-desktop");

    // it collapses to one line, like Activity, and stays that way
    await page.getByRole("button", { name: "Collapse goal" }).click();
    await expect(page.locator(css(".d-goal .g-compact"))).toBeHidden();
    await expect(page.locator(css(".d-goal .g-sum"))).toContainText("City Lights");
    await expect(page.locator(css(".d-goal .g-sum"))).toContainText("2 of 3");
    await shot(page, "in-game-desktop-collapsed");
    await page.reload();
    await expect(page.locator(css(".d-goal .g-sum"))).toBeVisible();
  });

  test("once the game is won, everyone's goals are shown", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const mine: Goal = { ...CITY, progress: { met: false, have: 2, need: 3, counting: ["BEL", "NLD"] }, routeComplete: true };
    const { game, ash } = goalGame(fake, rowan, { tileSet: ROUTE, goal: mine }, { tileSet: ROUTE });
    game.gameState = 2;
    game.winningPlayerIndex = 1;
    game.mode = 1;
    game.revealed = {
      [rowan.userId]: mine,
      [ash.userId]: { ...CARS, progress: { met: true, have: 5, need: 5, counting: ["ESP", "FRA", "BEL", "DEU", "POL"] } },
    };
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const panel = page.locator(css(".d-goal"));
    await expect(panel).toContainText("Ash's route met 🚗 Motor Show: Spain, France, Belgium, Germany, Poland");
    const rows = panel.locator("li");
    await expect(rows).toHaveCount(2);
    await expect(rows.nth(0)).toContainText("Ash");
    await expect(rows.nth(0)).toContainText("met");
    await expect(rows.nth(1)).toContainText("You");
    await expect(rows.nth(1)).toContainText("2 of 3 · route complete");
    await shot(page, "game-over-desktop");
  });

  test("half desktop shows the goal in a panel that collapses to one line", async ({ page, fake, playAs }) => {
    await page.setViewportSize({ width: 960, height: 760 });
    const rowan = fake.guest("Rowan");
    const kept: Goal = { ...CITY, progress: { met: false, have: 2, need: 3, counting: ["BEL", "NLD"] } };
    const { game } = goalGame(fake, rowan, { tileSet: ROUTE, goal: kept, nextActionTypes: [4] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const panel = page.locator(css(".h-goal"));
    await expect(panel).toContainText("3 places over 80% urban");
    await expect(panel.getByRole("status")).toHaveText("Route 9 of 9 links·Goal 2 of 3");
    // the card's title shows once: in the card, not again above it
    await expect(panel.getByText("City Lights")).toHaveCount(1);
    await shot(page, "in-game-half");

    await page.getByRole("button", { name: "Collapse goal" }).click();
    await expect(panel.locator(css(".g-compact"))).toBeHidden();
    await expect(panel.locator(css(".g-sum"))).toContainText("City Lights");
    await expect(panel.locator(css(".g-sum"))).toContainText("2 of 3");
    await shot(page, "in-game-half-collapsed");
  });

  test("half desktop picker @half", async ({ page, fake, playAs }) => {
    await page.setViewportSize({ width: 960, height: 760 });
    const rowan = fake.guest("Rowan");
    const { game } = goalGame(fake, rowan, { goalOffer: OFFER, nextActionTypes: [13] });
    await playAs(rowan);
    await page.goto(`/${game.id}`);
    await expect(page.getByRole("dialog", { name: "Pack your guidebook" })).toBeVisible();
    await shot(page, "picker-half");
  });
});

test.describe("goal cards on a phone @phone", () => {
  test("the picker is a sheet, and the goal gets its own tab", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const { game } = goalGame(fake, rowan, { tileSet: ROUTE, goalOffer: OFFER, nextActionTypes: [13] });
    game.goalProgress = { urban: { met: false, have: 2, need: 3, counting: ["BEL", "NLD"] } };
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const picker = page.getByRole("dialog", { name: "Pack your guidebook" });
    await expect(picker).toBeVisible();
    await shot(page, "picker-phone");
    await picker.getByRole("radio").first().click();
    await picker.getByRole("button", { name: "Keep City Lights" }).click();
    await expect(picker).toBeHidden();

    // the closed sheet's peek ends with the goal chip; the Goal tab holds the card
    await expect(page.locator(css(".mob-peek .g-chip"))).toBeVisible();
    await page.getByRole("button", { name: "Goal" }).click();
    await page
      .getByRole("button", { name: /Expand sheet/ })
      .first()
      .click();
    await expect(page.locator(css(".sheet"))).toContainText("3 places over 80% urban");
    await expect(page.locator(css(".sheet [role=status]")).last()).toHaveText("Route 9 of 9 links·Goal 2 of 3");
    await shot(page, "in-game-phone");
  });
});
