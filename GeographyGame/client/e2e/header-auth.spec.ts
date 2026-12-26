import { expect, test } from "./fixtures";

const header = (page: import("@playwright/test").Page) => page.locator("header.site-header");

test.describe("site header", () => {
  test("a first visit gets a player id without signing up", async ({ page, fake, cookieUser }) => {
    await page.goto("/");

    await expect(header(page).getByRole("button", { name: "Sign up" })).toBeVisible();
    await expect(header(page).getByRole("link", { name: /No name yet/ })).toBeVisible();
    const me = await cookieUser();
    expect(me?.userId).toBeTruthy();
    expect(me?.username).toBeUndefined();
    expect(fake.users.has(me!.userId)).toBe(true);
  });

  test("a returning guest keeps their player id", async ({ page, fake, playAs }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    await expect(header(page).getByRole("link", { name: /Rowan/ })).toBeVisible();
    // the session cookie names the player: no new guest is made
    expect(fake.callsTo("GET", "api/me").map((c) => c.userId)).toContain(rowan.userId);
    expect(fake.users.size).toBe(1);
    // the lobby asks for joinable games after the header has its name: wait for that call
    await expect.poll(() => fake.callsTo("GET", "api/games/joinable")[0]?.userId).toBe(rowan.userId);
  });

  test("edits the player's name", async ({ page, fake, playAs, cookieUser }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    await header(page).getByRole("button", { name: "Edit your name" }).click();
    const dialog = page.getByRole("dialog", { name: "Your name" });
    await dialog.getByRole("textbox", { name: "Your name" }).fill("  Rowan B  ");
    await dialog.getByRole("button", { name: "Save" }).click();

    await expect(dialog).toBeHidden();
    await expect(header(page).getByRole("link", { name: /Rowan B/ })).toBeVisible();
    expect((await cookieUser())?.name).toBe("Rowan B");
    await expect.poll(() => fake.users.get(rowan.userId)?.name).toBe("Rowan B");
  });

  test("a blank name can't be saved", async ({ page, fake, playAs }) => {
    await playAs(fake.guest("Rowan"));
    await page.goto("/");

    await header(page).getByRole("button", { name: "Edit your name" }).click();
    const dialog = page.getByRole("dialog", { name: "Your name" });
    await dialog.getByRole("textbox", { name: "Your name" }).fill("   ");
    await expect(dialog.getByRole("button", { name: "Save" })).toBeDisabled();
  });
});

test.describe("signing up", () => {
  test("keeps the guest's player id, name and games", async ({ page, fake, playAs, cookieUser }) => {
    const rowan = fake.guest("Rowan");
    await playAs(rowan);
    await page.goto("/");

    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    await dialog.getByLabel("Username").fill("rowan");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Create account" }).click();

    await expect(page.locator(".toast")).toHaveText("You're signed up as rowan");
    await expect(dialog).toBeHidden();
    await expect(header(page).getByRole("button", { name: "Sign up" })).toBeHidden();
    await expect(header(page).getByRole("button", { name: "Log in" })).toBeHidden();
    expect(await cookieUser()).toMatchObject({ userId: rowan.userId, name: "Rowan", username: "rowan" });
    expect(fake.users.get(rowan.userId)).toMatchObject({ username: "rowan", password: "correct horse 1" });
    expect(fake.callsTo("POST", "api/account/register")[0].userId).toBe(rowan.userId);
  });

  test("a guest with no name is named after their username", async ({ page, fake, playAs }) => {
    await playAs(fake.guest(""));
    await page.goto("/");

    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    await dialog.getByLabel("Username").fill("marlo");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Create account" }).click();

    await expect(header(page).getByRole("link", { name: /marlo/ })).toBeVisible();
  });

  test("checks the username and password before sending", async ({ page, fake }) => {
    await page.goto("/");
    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    const username = dialog.getByLabel("Username");
    const password = dialog.getByLabel("Password", { exact: true });
    const submit = dialog.getByRole("button", { name: "Create account" });

    await expect(username).toHaveAccessibleDescription("Only you see it. Your name in games stays as it is.");

    await username.fill("ro");
    await password.fill("correct horse 1");
    await expect(username).toHaveAccessibleDescription("3 to 20 characters");
    await expect(username).toHaveAttribute("aria-invalid", "true");
    await expect(submit).toBeDisabled();

    await username.fill("ro wan!");
    await expect(username).toHaveAccessibleDescription("Letters, numbers, dots, dashes and underscores only");
    await expect(submit).toBeDisabled();

    await username.fill("ro.wan_b-1");
    await password.fill("short");
    await expect(password).toHaveAttribute("aria-invalid", "true");
    await expect(submit).toBeDisabled();

    await password.fill("long enough");
    await expect(submit).toBeEnabled();
    expect(fake.callsTo("POST", "api/account/register")).toHaveLength(0);
  });

  test("says what's wrong with a guessable password as it's typed, and shows the server's answer to a common one", async ({ page, fake }) => {
    await page.goto("/");
    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    const password = dialog.getByLabel("Password", { exact: true });
    const submit = dialog.getByRole("button", { name: "Create account" });
    await dialog.getByLabel("Username").fill("rowan");

    await expect(password).toHaveAccessibleDescription("10 characters or more. A few unrelated words work well.");
    for (const [typed, problem] of [
      ["abcdefghij", "Avoid simple runs like 123456 or abcdef."],
      ["aaaaabbbbb", "Use at least 5 different characters."],
      ["rowan rocks!", "Your password can't contain your username."],
    ]) {
      await password.fill(typed);
      await expect(password).toHaveAccessibleDescription(problem);
      await expect(submit).toBeDisabled();
    }

    await password.fill("Password123!");
    await submit.click();
    await expect(dialog.getByRole("alert")).toHaveText("That password is too common. A few unrelated words together work well.");
    expect(fake.callsTo("POST", "api/account/register")).toHaveLength(1);
  });

  test("shows and hides the password", async ({ page }) => {
    await page.goto("/");
    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    const password = dialog.getByLabel("Password", { exact: true });

    await expect(password).toHaveAttribute("type", "password");
    await dialog.getByLabel("Show password").check();
    await expect(password).toHaveAttribute("type", "text");
  });

  test("a taken username is refused and the form stays open", async ({ page, fake }) => {
    fake.member("Rowan", "someone else's");
    await page.goto("/");

    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    await dialog.getByLabel("Username").fill("rowan");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Create account" }).click();

    await expect(dialog.getByRole("alert")).toHaveText("That username is taken. Try another.");
    await expect(dialog).toBeVisible();
    await expect(header(page).getByRole("button", { name: "Sign up" })).toBeVisible();
  });

  test("cancel closes the form without sending", async ({ page, fake }) => {
    await page.goto("/");
    await header(page).getByRole("button", { name: "Sign up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create an account" });
    await dialog.getByLabel("Username").fill("rowan");
    await dialog.getByRole("button", { name: "Cancel" }).click();

    await expect(dialog).toBeHidden();
    expect(fake.callsTo("POST", "api/account/register")).toHaveLength(0);

    // it opens empty again
    await header(page).getByRole("button", { name: "Sign up" }).click();
    await expect(page.getByRole("dialog", { name: "Create an account" }).getByLabel("Username")).toHaveValue("");
  });
});

test.describe("logging in", () => {
  test("plays as the account in this browser", async ({ page, fake, cookieUser }) => {
    const marlo = fake.member("marlo", "correct horse 1", { name: "Marlo", color: "#4f7fd1" });
    await page.goto("/");

    await header(page).getByRole("button", { name: "Log in" }).click();
    const dialog = page.getByRole("dialog", { name: "Log in" });
    // usernames match whatever the case, and stray spaces don't count
    await dialog.getByLabel("Username").fill(" MARLO ");
    await dialog.getByLabel("Password", { exact: true }).fill("correct horse 1");
    await dialog.getByRole("button", { name: "Log in" }).click();

    await expect(page.locator(".toast")).toHaveText("Welcome back, Marlo");
    await expect(header(page).getByRole("link", { name: /Marlo/ })).toBeVisible();
    expect(await cookieUser()).toEqual({ userId: marlo.userId, name: "Marlo", color: "#4f7fd1", username: "marlo" });
    // the next requests are made as the account
    await page.reload();
    await expect.poll(() => fake.callsTo("GET", "api/games/joinable").at(-1)?.userId).toBe(marlo.userId);
  });

  test("a wrong password is refused", async ({ page, fake, cookieUser }) => {
    fake.member("marlo", "correct horse 1");
    await page.goto("/");
    await expect(header(page).getByRole("button", { name: "Log in" })).toBeVisible();
    const guest = await cookieUser();

    await header(page).getByRole("button", { name: "Log in" }).click();
    const dialog = page.getByRole("dialog", { name: "Log in" });
    await dialog.getByLabel("Username").fill("marlo");
    await dialog.getByLabel("Password", { exact: true }).fill("wrong password");
    await dialog.getByRole("button", { name: "Log in" }).click();

    await expect(dialog.getByRole("alert")).toHaveText("Wrong username or password.");
    expect((await cookieUser())?.userId).toBe(guest?.userId);
  });

  test("too many tries are turned away", async ({ page, fake }) => {
    fake.fail("POST", /^api\/account\/login$/, 429, "Too many tries. Wait a few minutes and try again.");
    await page.goto("/");

    await header(page).getByRole("button", { name: "Log in" }).click();
    const dialog = page.getByRole("dialog", { name: "Log in" });
    await dialog.getByLabel("Username").fill("marlo");
    await dialog.getByLabel("Password", { exact: true }).fill("anything");
    await dialog.getByRole("button", { name: "Log in" }).click();

    await expect(dialog.getByRole("alert")).toHaveText("Too many tries. Wait a few minutes and try again.");
  });

  test("switches between logging in and signing up", async ({ page }) => {
    await page.goto("/");
    await header(page).getByRole("button", { name: "Log in" }).click();

    await page.getByRole("dialog", { name: "Log in" }).getByRole("button", { name: "Create an account" }).click();
    const signUp = page.getByRole("dialog", { name: "Create an account" });
    await expect(signUp.getByRole("button", { name: "Create account" })).toBeVisible();

    await signUp.getByRole("button", { name: "Log in" }).click();
    await expect(page.getByRole("dialog", { name: "Log in" }).getByText("New here?")).toBeVisible();
  });
});

test("a signed-in player sees no sign-up buttons @phone", async ({ page, fake, playAs }) => {
  await playAs(fake.member("marlo", "correct horse 1", { name: "Marlo" }));
  await page.goto("/");

  await expect(header(page).getByRole("link", { name: /Marlo/ })).toBeVisible();
  await expect(header(page).getByRole("button", { name: "Sign up" })).toHaveCount(0);
});

test("a guest's header fits a phone @phone", async ({ page }) => {
  await page.goto("/");

  await expect(header(page).getByRole("button", { name: "Sign up" })).toBeVisible();
  // log in moves to the sign-up form on a phone, to leave room for the name
  await expect(header(page).getByRole("button", { name: "Log in" })).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
