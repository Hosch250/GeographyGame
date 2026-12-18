import { request } from "./http";

/**
 * An achievement earned in a game (AchievementEndpoints.cs). Home turf tiers are earned once for each deck and carry
 * it as `deck`; `why` says what in the game earned it, or is null when the rule says it all.
 */
export type AchievementEarned = { id: string; gameId: string; on: Date; why: string | null; deck: number | null };

/** How far along an achievement not earned yet is. `deck` is a tier's current run; `done` the parts done. */
export type AchievementProgress = { id: string; have: number; need: number; deck: number | null; done: string[] | null };

/** Where the trip achievements can be earned, from the deck data. */
export type AchievementHints = {
  earlyBird: number[];
  nightOwl: number[];
  dawnToDusk: { tileSet: number; morning: string; evening: string }[];
};

export type Achievements = { earned: AchievementEarned[]; progress: AchievementProgress[]; hints: AchievementHints };

/** What one game earned the player, and the achievement they're closest to next. */
export type GameAchievements = { earned: AchievementEarned[]; nearly: AchievementProgress | null };

/** The server sends UTC timestamps without an offset; without a "Z" the browser would read them as local time. */
const parseUtc = (value: string) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`);

type RawEarned = Omit<AchievementEarned, "on"> & { on: string };

export const parseEarned = (raw: RawEarned[]): AchievementEarned[] => raw.map((e) => ({ ...e, on: parseUtc(e.on) }));

export type RawAchievements = Omit<Achievements, "earned"> & { earned: RawEarned[] };

export async function getGameAchievements(userId: string, gameId: string): Promise<GameAchievements> {
  const raw = await request<{ earned: RawEarned[]; nearly: AchievementProgress | null }>(
    "GET",
    `api/games/${gameId}/achievements`,
    userId,
  );
  return { earned: parseEarned(raw.earned), nearly: raw.nearly };
}
