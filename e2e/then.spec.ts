import type { Page } from "@playwright/test";
import type { PlayerHand, Tile } from "./api/types";
import { css, expect, test } from "./fixtures";
import { HISTORY_TREE } from "./historyTree";

const tour = (page: Page) => page.locator(css("section.tour"));
const panel = (page: Page) => page.getByRole("complementary", { name: "Deck details" });
const stage = (page: Page) => tour(page).locator(css(".stage"));
const node = (page: Page, name: string) => stage(page).getByRole("button", { name: new RegExp(`^${name}\\b`) });
const toThen = (page: Page) => page.getByRole("group", { name: "Era" }).getByRole("button", { name: /Then/ }).click();

const ROMAN = 248;
const POMPEII = 247;

test.describe("the past", () => {
  test("Then swaps today's tree for the past's, where empires and starting decks are open to everyone", async ({ page }) => {
    await page.goto("/");
    await toThen(page);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour, in the past.");
    const built = HISTORY_TREE.filter(([, , kind, , tileSet]) => kind !== 6 && tileSet !== null).length;
    await expect(tour(page).locator(css(".meter"))).toContainText(`Then 0 of ${built} built decks stamped`);

    await node(page, "Europe").click();
    await expect(node(page, "Roman Empire")).toContainText("AD 117");
    await node(page, "Roman Empire").click();
    await expect(panel(page)).toContainText("Empire · inside Europe, Africa, Asia");
    await expect(panel(page).locator(css(".p-year"))).toHaveText(/AD 117/);
    await expect(panel(page)).toContainText("Open to everyone");
    await expect(panel(page).getByRole("button", { name: "Play Roman Empire" })).toBeEnabled();

    // Pompeii sits inside the empire, so it needs a win on it
    await node(page, "Pompeii").click();
    await expect(panel(page)).toContainText("Visa needed");
    await expect(panel(page).getByRole("listitem")).toHaveText(["Win a game on Roman Empire"]);

    // Now goes back to today's tree
    await page.getByRole("group", { name: "Era" }).getByRole("button", { name: "Now" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour.");
  });

  test("a win on an empire opens the decks inside it, and today's visas don't count", async ({ page, fake, playAs }) => {
    // a win on today's Europe opens nothing in the past
    await playAs(fake.guest("Rowan", { stamps: [{ tileSet: ROMAN, played: 1, won: 1 }, { tileSet: 2, played: 1, won: 1 }] }));
    await page.goto("/?era=then&at=rom117");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour, in the past.");
    await expect(tour(page).locator(css(".meter"))).toContainText("Then 1 of");
    await node(page, "Pompeii").click();
    await expect(panel(page)).toContainText("Visa granted");
    await panel(page).getByRole("button", { name: "Play Pompeii" }).click();
    await expect(page.getByRole("heading", { name: "Waiting for players" })).toBeVisible();
    expect(fake.callsTo("POST", `api/games/create/${POMPEII}`)).toHaveLength(1);
  });

  test("the timeline puts every deck at its year, one lane per region", async ({ page }) => {
    await page.goto("/?era=then");
    await tour(page).getByRole("button", { name: /Timeline/ }).click();

    const timeline = tour(page).getByLabel("Timeline");
    await expect(timeline.getByRole("region")).toHaveCount(6);
    await timeline.getByRole("button", { name: /^Hannibal's march, 218 BC/ }).click();
    await expect(timeline.locator(css(".tl-dot.sel .tl-tag"))).toHaveText("Hannibal's march · 218 BC");
    await expect(panel(page).getByRole("heading", { name: "Hannibal's march" })).toBeVisible();
    await expect(panel(page)).toContainText("Polybius; Livy");
  });
});

test("a phone shows the past as a list, and its timeline as rows in year order @phone", async ({ page }) => {
  await page.goto("/");
  await toThen(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Grand Tour, in the past.");

  await page.getByRole("group", { name: "View" }).getByRole("button", { name: "Timeline" }).click();
  await page.getByRole("group", { name: "Region" }).getByRole("button", { name: "Europe" }).click();
  const years = await tour(page).locator(css(".tl-list .tl-year")).allTextContents();
  const value = (y: string) => (y.endsWith(" BC") ? -parseInt(y) : parseInt(y.replace("AD ", "")));
  expect(years.length).toBeGreaterThan(5);
  expect(years.map(value)).toEqual([...years.map(value)].sort((a, b) => a - b));

  await tour(page).getByRole("button", { name: /^218 BC.*Hannibal's march/ }).click();
  const sheet = page.getByRole("dialog", { name: "Deck details" });
  await expect(sheet.getByRole("heading", { name: "Hannibal's march" })).toBeVisible();
  await expect(sheet).toContainText("Open to everyone");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

const tile = (iso: string, name: string, borders: string[]): Tile => ({ name, iso, countInDeck: 1, bordersISOs: borders, icon: null });
const hand = (extra: Partial<PlayerHand>): PlayerHand => ({ tileSet: Array(10).fill(null), tileInHand: null, nextActionTypes: [], slots: null, ...extra });

test("an empire game carries its year, and its guidebook tells each province's history", async ({ page, fake, playAs }) => {
  // the game screen loads the whole atlas, which takes a while when the suite runs in parallel
  test.slow();
  // the tile in hand floats without end, and a click waits for its target to hold still
  await page.emulateMedia({ reducedMotion: "reduce" });
  const rowan = fake.guest("Rowan");
  const ash = fake.guest("Ash");
  const italia = tile("ITL", "Italia", ["$INT", "ALM", "ACO", "APN", "RAE", "NRC", "PSU", "DAL", "SIC", "$ADR"]);
  const game = fake.waitingGame(
    ROMAN,
    [
      { userId: rowan.userId, name: "Rowan", template: null },
      { userId: ash.userId, name: "Ash", template: null },
    ],
    { gameState: 1, hands: { [rowan.userId]: hand({ tileInHand: italia, nextActionTypes: [5, 6] }), [ash.userId]: hand({}) } },
  );
  await playAs(rowan);
  await page.goto(`/${game.id}`);

  await expect(page.locator(css(".deck-chip")).first()).toContainText("Roman Empire⏳ AD 117");
  await page.getByRole("button", { name: "Italia in the guidebook" }).first().click();
  const guide = page.getByRole("article", { name: "Guidebook: Italia" });
  await expect(guide).toContainText("Italy, the Alps and the islands");
  // the history comes from the deck's facts file, fetched when the guidebook first opens
  await expect(guide).toContainText("Rome's homeland, not a province", { timeout: 30_000 });
  await expect(guide.locator(css(".pd-hist"))).toHaveText([/^Today\s*Italy$/]);
  // neighbours show by their Latin names, not their codes
  await expect(guide.getByRole("button", { name: /Dalmatia/ })).toBeVisible();
});
