import { test as base, expect } from "@playwright/test";
import type { Me } from "../src/api/types";
import { FakeApi, type FakeUser } from "./fakeApi";

type Fixtures = {
  /** The fake API this test's browser talks to. */
  fake: FakeApi;
  /** Plays as `user` in this browser, as if it had been here before (the `user` cookie). */
  playAs(user: FakeUser): Promise<void>;
  /** Who the browser plays as now, from its cookie. */
  cookieUser(): Promise<Me | null>;
};

export const test = base.extend<Fixtures>({
  // every test gets one, used or not, so no page ever reaches a real server
  fake: [
    async ({ context }, use) => {
      const fake = new FakeApi();
      await fake.attach(context);
      await use(fake);
    },
    { auto: true },
  ],

  playAs: async ({ context, baseURL }, use) => {
    await use(async (user) => {
      const me: Me = { userId: user.userId, name: user.name, ...(user.username ? { username: user.username, color: user.color } : {}) };
      await context.addCookies([{ name: "user", value: encodeURIComponent(JSON.stringify(me)), url: baseURL! }]);
    });
  },

  cookieUser: async ({ context, baseURL }, use) => {
    await use(async () => {
      const cookie = (await context.cookies(baseURL)).find((c) => c.name === "user");
      return cookie ? (JSON.parse(decodeURIComponent(cookie.value)) as Me) : null;
    });
  },

  // an uncaught error in the page fails the test, whatever it was checking
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await use(page);
    expect(errors, "uncaught errors in the page").toEqual([]);
  },
});

export { expect };
