/* What the API sends, as the fake API answers it: the same shapes as in GeographyGame.Client/Api. */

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

type RawEarned = Omit<AchievementEarned, "on"> & { on: string };

export type RawAchievements = Omit<Achievements, "earned"> & { earned: RawEarned[] };

/** Matches the backend's FeedbackKind. */
export type FeedbackKind = "Bug" | "WrongFact" | "Idea" | "Other";

export type FeedbackItem = {
  id: number;
  createdOn: Date;
  userId: string;
  name: string;
  kind: FeedbackKind;
  message: string;
  page: string | null;
  deck: string | null;
  place: string | null;
  placeName: string | null;
  resolvedOn: Date | null;
};
