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
const parseUtc = (value: string) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`);

/** As the server checks them in AccountEndpoints; checked here too so the form can say so before sending. */
export const USERNAME_LENGTH = { min: 3, max: 20 };
export const PASSWORD_MIN_LENGTH = 8;

/** The player to play as after signing up or logging in. */
export type SignedIn = Me & { username: string; color: string };

export function accountApi(userId: string) {
  return {
    async get(): Promise<Account> {
      type Raw = Omit<Account, "since" | "games" | "achievements"> & {
        since: string;
        achievements: RawAchievements;
        games: (Omit<AccountGame, "lastActiveOn"> & { lastActiveOn: string })[];
      };
      const raw = await request<Raw>("GET", "api/account", userId);
      return {
        ...raw,
        since: parseUtc(raw.since),
        games: raw.games.map((g) => ({ ...g, lastActiveOn: parseUtc(g.lastActiveOn) })),
        achievements: { ...raw.achievements, earned: parseEarned(raw.achievements.earned) },
      };
    },
    saveProfile: (profile: { name?: string; color?: string }) =>
      request<{ name: string; color: string }>("POST", "api/account/profile", userId, profile),
    /** Puts a username and password on the guest this browser plays as, keeping its games. */
    register: (username: string, password: string) =>
      request<SignedIn>("POST", "api/account/register", userId, { username, password }),
    /** The account those details open; this browser then plays as it. */
    login: (username: string, password: string) =>
      request<SignedIn>("POST", "api/account/login", userId, { username, password }),
    changePassword: (current: string, password: string) =>
      request<object>("POST", "api/account/password", userId, { current, password }),
  };
}
