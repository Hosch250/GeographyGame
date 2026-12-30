import { test as base, expect } from "@playwright/test";
import type { Me } from "./api/types";
import { FakeApi, type FakeUser } from "./fakeApi";

type Fixtures = {
  /** The fake API this test's browser talks to. */
  fake: FakeApi;
  /** Plays as `user` in this browser, as if it had been here before (a session of theirs in the cookie). */
  playAs(user: FakeUser): Promise<void>;
  /** Who the browser plays as now, by its session cookie, as the API would answer /api/me. */
  cookieUser(): Promise<Me | null>;
};

/**
 * A selector for elements by the class names in the stylesheets. The CSS modules give each name an ending of its own
 * ("tile" is "tile_3f9a1c" in the page), so ".tile .gdot" looks for classes that start with "tile_" and "gdot_". A class
 * with no styles has no ending and matches as it is.
 */
export const css = (selector: string) =>
  selector.replace(/\.([a-z][\w-]*)(?=[^"\]]*(?:$|\[|"[^"]*"))/g, (_, name: string) => `:is([class^="${name}_"], [class*=" ${name}_"], .${name})`);

export const test = base.extend<Fixtures>({
  // every test gets one, used or not, so no page ever reaches a real server
  fake: [
    async ({ context, baseURL }, use) => {
      const fake = new FakeApi();
      await fake.attach(context, baseURL!);
      await use(fake);
    },
    { auto: true },
  ],

  playAs: async ({ fake }, use) => {
    await use((user) => fake.signIn(user));
  },

  cookieUser: async ({ fake }, use) => {
    await use(async () => {
      const user = await fake.signedIn();
      return user ? { userId: user.userId, name: user.name, color: user.color, ...(user.username ? { username: user.username } : {}) } : null;
    });
  },

  // an uncaught error in the page fails the test, whatever it was checking
  page: async ({ page }, use, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // an error while rendering is caught and logged, not thrown, so a failed test shows the log
    const log: string[] = [];
    page.on("console", (message) => message.type() === "error" && log.push(message.text()));
    await use(page);
    if (info.status !== info.expectedStatus && log.length) console.log(log.join("\n"));
    expect(errors, "uncaught errors in the page").toEqual([]);
  },
});

export { expect };
