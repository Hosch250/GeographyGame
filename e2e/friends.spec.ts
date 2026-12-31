import type { Page } from "@playwright/test";
import type { PlayerHand } from "./api/types";
import type { FakeApi, FakeUser } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const friendsCard = (page: Page) => page.getByRole("region", { name: /^Friends/ });

const hand = (extra: Partial<PlayerHand> = {}): PlayerHand => ({ tileSet: Array(10).fill(null), tileInHand: null, nextActionTypes: [], slots: null, ...extra });

/** A finished Free play game (so no achievements card covers the board) that `me` and `other` played. */
function finishedGame(fake: FakeApi, me: FakeUser, other: FakeUser) {
  return fake.waitingGame(
    2,
    [
      { userId: me.userId, name: me.name, template: null },
      { userId: other.userId, name: other.name, template: null },
    ],
    { gameState: 2, winningPlayerIndex: 1, mode: 1, hands: { [me.userId]: hand(), [other.userId]: hand() } },
  );
}

test.describe("friends on the account page", () => {
  test("the Friends tab counts requests and opens from the keyboard", async ({ page, fake, playAs }) => {
    const rowan = fake.member("rowan", "correct horse battery", { name: "Rowan" });
    fake.friends.ask(fake.member("bea", "correct horse battery", { name: "Bea" }), rowan);
    await playAs(rowan);
    await page.goto("/account");

    const overview = page.getByRole("tab", { name: "Overview" });
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: "Friends 1 request" })).toBeVisible();
    await overview.focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Stamps" })).toBeFocused();
    await expect(page).toHaveURL(/\/account#stamps$/);
    await page.keyboard.press("End");

    await expect(page.getByRole("tab", { name: /^Friends/ })).toBeFocused();
    await expect(page.getByRole("tabpanel", { name: /^Friends/ })).toContainText("Asked to be your friend");
    await expect(page).toHaveURL(/\/account#friends$/);
  });

  test("a guest is offered sign-up instead of a friends list", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/account#friends");

    await expect(friendsCard(page)).toContainText("Sign up to add the players you meet as friends");
    await friendsCard(page).getByRole("button", { name: "Sign up" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("lists friends, answers requests and shows the friend link", async ({ page, fake, playAs }) => {
    const rowan = fake.member("rowan", "correct horse battery", { name: "Rowan" });
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    const bea = fake.member("bea", "correct horse battery", { name: "Bea" });
    const cy = fake.member("cy", "correct horse battery", { name: "Cy" });
    fake.friends.befriend(rowan, ash);
    fake.friends.ask(bea, rowan);
    fake.friends.ask(rowan, cy);
    await playAs(rowan);
    await page.goto("/account#friends");

    const card = friendsCard(page);
    await expect(card.getByRole("heading", { name: "Friends · 1" })).toBeVisible();
    await expect(card.getByRole("link", { name: "Ash" })).toHaveAttribute("href", `/friends/${ash.userId}`);
    await expect(card.getByRole("textbox", { name: "Your friend link" })).toHaveValue(/\/invite\/code/);

    await card.getByRole("button", { name: "Accept" }).click();
    await expect(card.getByRole("status")).toHaveText("You and Bea are friends now.");
    await expect(card.getByRole("heading", { name: "Friends · 2" })).toBeVisible();

    await card.getByRole("button", { name: "Take back" }).click();
    await expect(card.getByRole("status")).toHaveText("Took back your request to Cy.");
    await expect(card.getByText("Waiting for an answer")).toHaveCount(0);
  });

  test("removing a friend asks once more, with focus on the choice", async ({ page, fake, playAs }) => {
    const rowan = fake.member("rowan", "correct horse battery", { name: "Rowan" });
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    fake.friends.befriend(rowan, ash);
    await playAs(rowan);
    await page.goto("/account#friends");

    const card = friendsCard(page);
    await card.getByRole("button", { name: "Remove" }).click();
    await expect(card.getByRole("button", { name: "Remove Ash" })).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(card.getByRole("status")).toHaveText("Removed Ash from your friends.");
    await expect(card.getByText("No friends yet.")).toBeVisible();
  });
});

test.describe("a friend's passport", () => {
  test("shows their stats and finished games", async ({ page, fake, playAs }) => {
    const rowan = fake.member("rowan", "correct horse battery", { name: "Rowan" });
    const ash = fake.member("ash", "correct horse battery", { name: "Ash", played: 3, won: 2 });
    fake.friends.befriend(rowan, ash);
    await playAs(rowan);
    await page.goto(`/friends/${ash.userId}`);

    await expect(page.getByRole("heading", { level: 1, name: "Ash's passport" })).toBeVisible();
    await expect(page.locator(css(".acct-stats .stat"), { hasText: "Wins" }).locator("b").first()).toHaveText("2");
    await expect(page.getByText("Ash hasn't finished a game yet.")).toBeVisible();
    // their friends are their own
    await expect(page.getByRole("tab")).toHaveText(["Overview", "Stamps", "Achievements", "Games"]);
    await page.getByRole("button", { name: "See all games" }).click();
    await expect(page).toHaveURL(new RegExp(`/friends/${ash.userId}#games$`));
    await expect(page.getByRole("tabpanel", { name: "Games" })).toContainText("Ash hasn't finished a game yet.");
    await expect(page.getByRole("link", { name: "← Your friends" })).toHaveAttribute("href", "/account#friends");
  });

  test("isn't shown to someone who isn't a friend", async ({ page, fake, playAs }) => {
    await playAs(fake.member("rowan", "correct horse battery", { name: "Rowan" }));
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    await page.goto(`/friends/${ash.userId}`);

    await expect(page.getByRole("alert")).toHaveText("Only friends can see each other's profiles.");
  });
});

test.describe("a friend link", () => {
  test("asks its owner to be friends", async ({ page, fake, playAs }) => {
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    fake.friends.codes.set(ash.userId, "ashcode123456789");
    await playAs(fake.member("rowan", "correct horse battery", { name: "Rowan" }));
    await page.goto("/invite/ashcode123456789");

    await expect(page.getByRole("heading", { level: 1, name: "Be friends with Ash?" })).toBeVisible();
    await page.getByRole("button", { name: "Ask Ash to be friends" }).click();
    await expect(page.getByRole("status")).toHaveText("You asked Ash to be friends. They'll see it on their account page.");
    await expect(page.getByRole("heading", { level: 1, name: "You asked Ash" })).toBeVisible();
  });

  test("asks a guest to sign up or log in first", async ({ page, fake, playAs }) => {
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    fake.friends.codes.set(ash.userId, "ashcode123456789");
    await playAs(fake.guest("Rowan"));
    await page.goto("/invite/ashcode123456789");

    await expect(page.getByRole("status")).toHaveText("Ash sent you their friend link. Sign up or log in to ask them to be friends.");
    await expect(page.locator("main").getByRole("button", { name: "Sign up" })).toBeVisible();
    await expect(page.locator("main").getByRole("button", { name: "Log in" })).toBeVisible();
  });

  test("that was replaced says so", async ({ page, fake, playAs }) => {
    await playAs(fake.member("rowan", "correct horse battery", { name: "Rowan" }));
    await page.goto("/invite/nolongerworking1");

    await expect(page.getByRole("heading", { level: 1, name: "This friend link doesn't work" })).toBeVisible();
  });
});

test.describe("after a game", () => {
  test("the other signed-up players can be asked to be friends", async ({ page, fake, playAs }) => {
    const rowan = fake.member("rowan", "correct horse battery", { name: "Rowan" });
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    const game = finishedGame(fake, rowan, ash);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    const friends = page.getByRole("group", { name: "Friends:" });
    await friends.getByRole("button", { name: "Add Ash" }).click();
    await expect(friends.getByText("Asked Ash", { exact: true })).toBeVisible();
    await expect(friends.getByRole("status")).toHaveText("Asked Ash to be friends.");
  });

  test("a guest is pointed to signing up", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    const ash = fake.member("ash", "correct horse battery", { name: "Ash" });
    const game = finishedGame(fake, rowan, ash);
    await playAs(rowan);
    await page.goto(`/${game.id}`);

    await expect(page.getByText("to add Ash as a friend.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/account");
  });
});
