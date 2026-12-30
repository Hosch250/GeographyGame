import type { Page } from "@playwright/test";
import type { FakeApi } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const PERU = 6;

const tile = (name: string, iso: string, countInDeck: number, bordersISOs: string[]) => ({ name, iso, countInDeck, bordersISOs });

/** A small trip deck: two full days, two half days (one morning only) and a transport link. */
function peruDeck(fake: FakeApi) {
  fake.decks.set(PERU, {
    tileSet: PERU,
    tiles: [
      tile("Machu Picchu", "MAC", 2, ["CUS", "$TR"]),
      tile("Cusco", "CUS", 3, ["MAC", "LIM", "$TR"]),
      tile("Lima", "LIM", 3, ["CUS", "$TR"]),
      tile("Lake Titicaca", "TIT", 1, ["$TR"]),
      tile("PeruRail", "$TR", 1, ["MAC", "CUS", "LIM", "TIT"]),
    ],
    destination: {
      title: "Peru",
      country: "PER",
      tripDays: 3,
      templates: [[0], [1], [2]],
      places: [
        { code: "MAC", name: "Machu Picchu", fullDay: true, only: null, copies: 2 },
        { code: "CUS", name: "Cusco", fullDay: false, only: null, copies: 3 },
        { code: "LIM", name: "Lima", fullDay: false, only: 1, copies: 3 },
        { code: "TIT", name: "Lake Titicaca", fullDay: true, only: null, copies: 1 },
        { code: "$TR", name: "PeruRail", fullDay: false, only: null, copies: 1 },
      ],
    },
    route: null,
  });
}

const group = (page: Page, name: string) => page.getByRole("region", { name });
const side = (page: Page) => page.locator(css(".dx-side"));

test("a deck's panel opens every tile in the deck", async ({ page, fake, playAs }) => {
  peruDeck(fake);
  await playAs(fake.guest("Rowan"));
  await page.goto("/");

  await page.getByRole("group", { name: "Game mode" }).getByRole("button", { name: /Free play/ }).click();
  await page.locator(css("section.tour .stage")).getByRole("button", { name: /^South America\b/ }).click();
  await page.locator(css("section.tour .stage")).getByRole("button", { name: /^Peru\b/ }).click();
  await page.getByRole("complementary", { name: "Deck details" }).getByRole("link", { name: "Explore every tile →" }).click();

  await expect(page).toHaveURL(`/deck/${PERU}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Peru: every tile");
  await expect(page.getByText("5 places · 10 tiles in the deck")).toBeVisible();

  await page.getByRole("button", { name: "← Back" }).click();
  await expect(page).toHaveURL("/");
});

test("the explorer's back button still returns to the last page after a reload", async ({ page, fake, playAs }) => {
  peruDeck(fake);
  await playAs(fake.guest("Rowan"));
  await page.goto("/guide");
  await page.getByRole("banner").getByRole("link").first().click();
  await expect(page).toHaveURL("/");
  await page.getByRole("group", { name: "Game mode" }).getByRole("button", { name: /Free play/ }).click();
  await page.locator(css("section.tour .stage")).getByRole("button", { name: /^South America\b/ }).click();
  await page.locator(css("section.tour .stage")).getByRole("button", { name: /^Peru\b/ }).click();
  await page.getByRole("complementary", { name: "Deck details" }).getByRole("link", { name: "Explore every tile →" }).click();
  await expect(page).toHaveURL(`/deck/${PERU}`);
  await page.reload();

  await page.getByRole("button", { name: "← Back" }).click();
  await expect(page).toHaveURL("/");
  // it went back, and didn't open the home page anew
  await page.goBack();
  await expect(page).toHaveURL("/guide");
});

test("the back button of an explorer that was opened on its own goes home", async ({ page, fake, playAs }) => {
  peruDeck(fake);
  await playAs(fake.guest("Rowan"));
  await page.goto(`/deck/${PERU}`);
  await page.getByRole("button", { name: "← Back" }).click();
  await expect(page).toHaveURL("/");
});

test("the explorer groups the tiles, counts their copies and shows what each links to", async ({ page, fake }) => {
  peruDeck(fake);
  await page.goto(`/deck/${PERU}`);

  await expect(group(page, "Full day")).toContainText("Machu Picchu");
  await expect(group(page, "Full day")).toContainText("Lake Titicaca");
  await expect(group(page, "Half day")).toContainText("Cusco");
  await expect(group(page, "Morning only")).toContainText("Lima");
  await expect(page.locator(css("#dx-CUS .dx-copies"))).toHaveText("×3");
  await expect(page.locator(css("#dx-TIT .dx-copies"))).toHaveCount(0);
  await expect(side(page)).toHaveText("Pick a tile to see what it links to.");

  await page.locator(css("#dx-CUS .tile")).click();
  await expect(side(page).getByRole("heading", { name: "Cusco" })).toBeVisible();
  await expect(side(page)).toContainText("Half day · 3 copies");
  await expect(side(page)).toContainText("Links to 3 places");
  await expect(page.locator(css("#dx-MAC .tile"))).toHaveClass(/borders/);
  await expect(page.locator(css("#dx-TIT .tile"))).toHaveClass(/misfit/);

  // a link picks the place it names
  await side(page).getByRole("button", { name: "PeruRail" }).click();
  await expect(side(page).getByRole("heading", { name: "PeruRail" })).toBeVisible();
  await expect(side(page)).toContainText("Links to 4 places");

  await side(page).getByRole("button", { name: "Clear the pick" }).click();
  await expect(page.locator(css("#dx-TIT .tile"))).not.toHaveClass(/misfit/);
});

test("the explorer finds a place by name", async ({ page, fake }) => {
  peruDeck(fake);
  await page.goto(`/deck/${PERU}`);

  await page.getByRole("searchbox", { name: "Find a place" }).fill("lake");
  await expect(page.locator(css(".dx-tile"))).toHaveCount(1);
  await expect(group(page, "Full day")).toContainText("Lake Titicaca");

  await page.getByRole("searchbox", { name: "Find a place" }).fill("nowhere");
  await expect(page.getByText("No place in this deck matches “nowhere”.")).toBeVisible();
});

test("a deck that doesn't exist says so", async ({ page }) => {
  await page.goto("/deck/9999");

  await expect(page.getByRole("heading", { name: "Deck not found" })).toBeVisible();
});

test("a phone shows the picked tile in a bar along the bottom @phone", async ({ page, fake }) => {
  peruDeck(fake);
  await page.goto(`/deck/${PERU}`);

  await page.locator(css("#dx-LIM .tile")).click();

  await expect(side(page)).toContainText("Morning only · 3 copies");
  const box = (await side(page).boundingBox())!;
  expect(box.y + box.height).toBeGreaterThan(page.viewportSize()!.height - 20);
});
