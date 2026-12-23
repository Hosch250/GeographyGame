import type { AchievementEarned, AchievementProgress, Achievements } from "../api/achievements";
import { gameRegionFor } from "../HomePage/destinations";
import { ACHIEVEMENTS, TIERS, type AchievementDef } from "./catalog";

/** One achievement with the player's state: when it was earned, or how far along it is. */
export type AchievementItem = {
  def: AchievementDef;
  /** When it was first earned. */
  earned?: AchievementEarned;
  progress?: AchievementProgress;
  /** Achievements earned once for each deck: each deck it was earned for, newest first. */
  decks: AchievementEarned[];
};

export const deckLabel = (tileSet: number) => gameRegionFor(tileSet).name;

export function achievementItems(achievements: Achievements): AchievementItem[] {
  return ACHIEVEMENTS.map((def) => {
    const mine = achievements.earned.filter((e) => e.id === def.id);
    return {
      def,
      earned: mine[0],
      progress: achievements.progress.find((p) => p.id === def.id),
      decks: def.need || def.perDeck ? [...mine].reverse() : [],
    };
  });
}

/** The highest Home turf tier earned on a deck, for its passport stamp. */
export function tierOn(achievements: Achievements, tileSet: number): AchievementDef | undefined {
  return [...TIERS].reverse().find((t) => achievements.earned.some((e) => e.id === t.id && e.deck === tileSet));
}

export const formatDay = (date: Date) => date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

/** An earned achievement's title: one earned for each deck names it, as in "Local · Cape Town". */
export const earnedTitle = (def: AchievementDef, e: AchievementEarned) =>
  (def.need || def.perDeck) && e.deck !== null ? `${def.name} · ${deckLabel(e.deck)}` : def.name;

/** One line on how far along an achievement is, as in "Native: Peru, 5 of 10 in a row". */
export function progressText(def: AchievementDef, p: AchievementProgress) {
  if (def.need && p.deck !== null) return `${def.name}: ${deckLabel(p.deck)}, ${p.have} of ${p.need} in a row`;
  return `${def.name}: ${p.have} of ${p.need}`;
}
