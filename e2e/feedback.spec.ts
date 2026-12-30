import type { Page } from "@playwright/test";
import { utc } from "./fakeApi";
import { css, expect, test } from "./fixtures";

const feedbackDialog = (page: Page) => page.getByRole("dialog", { name: /Send feedback|Thanks!/ });

test.describe("sending feedback", () => {
  test("sends a note from the home page", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    await page.getByRole("button", { name: "💬 Feedback" }).click();
    const dialog = feedbackDialog(page);
    await expect(dialog.getByText("Sent as Rowan")).toBeVisible();
    await expect(dialog.getByRole("radio", { name: "💡 Idea" })).toHaveAttribute("aria-checked", "true");
    await expect(dialog.getByRole("button", { name: "Send" })).toBeDisabled();

    await dialog.getByRole("radio", { name: "🐞 Something's broken" }).click();
    await dialog.getByRole("textbox", { name: "Your feedback" }).fill("  The deck search forgets my query.  ");
    await expect(dialog.getByText("37 / 2000")).toBeVisible();
    await dialog.getByRole("button", { name: "Send" }).click();

    await expect(dialog.getByRole("heading", { name: "Thanks!" })).toBeVisible();
    expect(fake.feedback).toMatchObject([
      { userId: rowan.userId, name: "Rowan", kind: "Bug", message: "The deck search forgets my query.", page: "/" },
    ]);

    await dialog.getByRole("button", { name: "Done" }).click();
    await expect(dialog).toBeHidden();
    // the next note starts fresh
    await page.getByRole("button", { name: "💬 Feedback" }).click();
    await expect(feedbackDialog(page).getByRole("textbox", { name: "Your feedback" })).toHaveValue("");
  });

  test("keeps the note when sending fails", async ({ page, fake }) => {
    fake.fail("POST", /^api\/feedback$/, 429, "Too much feedback. Try again later.");
    await page.goto("/");

    await page.getByRole("button", { name: "💬 Feedback" }).click();
    const dialog = feedbackDialog(page);
    await dialog.getByRole("textbox", { name: "Your feedback" }).fill("A dark mode, please");
    await dialog.getByRole("button", { name: "Send" }).click();

    await expect(dialog.getByRole("alert")).toHaveText("Too much feedback. Try again later.");
    await expect(dialog.getByRole("textbox", { name: "Your feedback" })).toHaveValue("A dark mode, please");
  });
});

test.describe("reviewing feedback", () => {
  const note = (id: number, message: string, extra: object = {}) => ({
    id,
    createdOn: utc(new Date(Date.now() - id * 60_000)),
    userId: crypto.randomUUID(),
    name: "Ash",
    kind: "Idea" as const,
    message,
    page: "/",
    deck: null,
    place: null,
    placeName: null,
    resolvedOn: null,
    ...extra,
  });

  test("asks for the review key, and refuses a wrong one", async ({ page, fake }) => {
    fake.feedback.push(note(1, "More decks"));
    await page.goto("/feedback");

    await page.getByLabel("Review key").fill("not the key");
    await page.getByRole("button", { name: "Open" }).click();
    await expect(page.getByRole("alert")).toHaveText("Wrong review key.");

    await page.getByLabel("Review key").fill(fake.reviewKey);
    await page.getByRole("button", { name: "Open" }).click();
    await expect(page.getByText("More decks")).toBeVisible();

    // the key is remembered in this browser
    await page.reload();
    await expect(page.getByText("More decks")).toBeVisible();
  });

  test("resolves, reopens and deletes notes", async ({ page, fake }) => {
    fake.feedback.push(
      note(1, "More decks"),
      note(2, "Lima's population is out of date", { kind: "WrongFact", deck: "peru", place: "LIM", placeName: "Lima" }),
    );
    await page.goto("/feedback");
    await page.getByLabel("Review key").fill(fake.reviewKey);
    await page.getByRole("button", { name: "Open" }).click();

    const items = page.locator(css(".fr-item"));
    await expect(items).toHaveCount(2);
    await expect(items.filter({ hasText: "Lima's population" })).toContainText("📍 Lima (peru · LIM)");

    await items.filter({ hasText: "More decks" }).getByRole("button", { name: "✓ Resolve" }).click();
    await expect(items).toHaveCount(1);
    const status = page.getByRole("group", { name: "Status" });
    await expect(status.getByRole("button", { name: /^Resolved/ })).toContainText("1");

    await status.getByRole("button", { name: /^Resolved/ }).click();
    await items.filter({ hasText: "More decks" }).getByRole("button", { name: "Reopen" }).click();
    await expect(page.getByText("No feedback here.")).toBeVisible();

    await status.getByRole("button", { name: /^Open/ }).click();
    page.once("dialog", (d) => d.accept());
    await items.filter({ hasText: "More decks" }).getByRole("button", { name: "Delete" }).click();
    await expect(items).toHaveCount(1);
    expect(fake.feedback.map((f) => f.message)).toEqual(["Lima's population is out of date"]);
  });

  test("filters by kind", async ({ page, fake }) => {
    fake.feedback.push(note(1, "More decks"), note(2, "The map is blank", { kind: "Bug" }));
    await page.goto("/feedback");
    await page.getByLabel("Review key").fill(fake.reviewKey);
    await page.getByRole("button", { name: "Open" }).click();

    await page.getByRole("group", { name: "Kind" }).getByRole("button", { name: "🐞 Bug" }).click();
    await expect(page.locator(css(".fr-item"))).toHaveCount(1);
    await expect(page.locator(css(".fr-item"))).toContainText("The map is blank");
  });
});
