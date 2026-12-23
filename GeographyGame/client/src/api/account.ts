import { parseEarned, type Achievements, type RawAchievements } from "./achievements";
import { request } from "./http";
import type { Me } from "./types";

export type GameResult = "Waiting" | "Playing" | "Won" | "Lost" | "Left";

export type AccountGame = {
  id: string;
  tileSet: number;
  result: GameResult;
  players: number;
  /** Tiles the player drew: their turns in that game. */
  turns: number;
  lastActiveOn: Date;
  /** Grand Tour or Free play (the API's GameMode); only Grand Tour games count towards the stats and stamps. */
  mode: number;
};

/** Finished Grand Tour games and wins on one deck. */
export type AccountStamp = { tileSet: number; played: number; won: number };

export type Account = {
  name: string;
  color: string;
  since: Date;
  /** The login name, or null for a guest who hasn't signed up. */
  username: string | null;
  /** Finished Grand Tour games the player was in at the end. */
  played: number;
  won: number;
  stamps: AccountStamp[];
  games: AccountGame[];
  /** Earned from the same games as the stamps. */
  achievements: Achievements;
};

/** The colours the server accepts, as in AccountEndpoints.Colors; the first is the default. */
export const ACCOUNT_COLORS = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];

/** The server sends UTC timestamps without an offset; without a "Z" the browser would read them as local time. */
export const parseUtc = (value: string) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`);

/** An account as the API sends it, its dates still strings. */
export type RawAccount = Omit<Account, "since" | "games" | "achievements"> & {
  since: string;
  achievements: RawAchievements;
  games: (Omit<AccountGame, "lastActiveOn"> & { lastActiveOn: string })[];
};

/** An account page's view, the player's own or a friend's, with its dates read. */
export const parseAccount = (raw: RawAccount): Account => ({
  ...raw,
  since: parseUtc(raw.since),
  games: raw.games.map((g) => ({ ...g, lastActiveOn: parseUtc(g.lastActiveOn) })),
  achievements: { ...raw.achievements, earned: parseEarned(raw.achievements.earned) },
});

/** The player to play as after signing up or logging in. */
export type SignedIn = Me & { username: string; color: string };

/** The signed-in player's account calls; the session cookie says who that is. */
export function accountApi() {
  return {
    get: async () => parseAccount(await request<RawAccount>("GET", "api/account")),
    saveProfile: (profile: { name?: string; color?: string }) =>
      request<{ name: string; color: string }>("POST", "api/account/profile", profile),
    /** Puts a username and password on the guest this browser plays as, keeping its games. */
    register: (username: string, password: string) =>
      request<SignedIn>("POST", "api/account/register", { username, password }),
    /** The account those details open; this browser then plays as it. */
    login: (username: string, password: string) =>
      request<SignedIn>("POST", "api/account/login", { username, password }),
    /** Ends this browser's session: it starts over as a new guest. */
    logout: () => request<object>("POST", "api/account/logout", {}),
    changePassword: (current: string, password: string) =>
      request<object>("POST", "api/account/password", { current, password }),
  };
}
