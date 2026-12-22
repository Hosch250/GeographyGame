import { createContext, useContext } from "react";
import type { Game, Goal, GoalFamily, GoalProgress } from "../../api/types";
import { gamePlaceName } from "../geo/geo";

/** Each family's colour. Every card also shows the family's name and an icon, so colour is never the only cue. */
export const FAMILY_COLOR: Record<GoalFamily, string> = {
  People: "#ff7a6b",
  Trade: "#e9a23b",
  Land: "#5cbf7a",
  Climate: "#5aa9e6",
  Holidays: "#f687b3",
  History: "#c49464",
  Language: "#a78bfa",
  Transport: "#2dd4bf",
};

/** One to three dots from the tuned rate: over 45% of random winning routes meet it, 25–45%, or under 25%. */
export const difficulty = (rate: number) => (rate > 45 ? 1 : rate >= 25 ? 2 : 3);
export const DIFFICULTY_TEXT = ["", "Easier", "Medium", "Harder"];

/** How progress is drawn: pips for small counts, a bar for totals and spans, a tick for a single condition. */
export type ProgressShape = "pips" | "bar" | "check";

export function progressShape(p: GoalProgress): ProgressShape {
  if (p.need <= 0) return "check";
  return Number.isInteger(p.need) && Number.isInteger(p.have) && p.need <= 10 ? "pips" : "bar";
}

const compact = (n: number) => {
  const abs = Math.abs(n);
  if (abs >= 1e12) return `${+(n / 1e12).toFixed(1)} trillion`;
  if (abs >= 1e9) return `${+(n / 1e9).toFixed(1)}bn`;
  if (abs >= 1e6) return `${+(n / 1e6).toFixed(1)}M`;
  return n.toLocaleString("en", { maximumFractionDigits: 1 });
};

/** The progress in words, as screen readers hear it: "2 of 3", "212M of 300M", "met". */
export function progressText(p: GoalProgress): string {
  if (progressShape(p) === "check") return p.met ? "met" : "not met";
  return `${compact(p.have)} of ${compact(p.need)}`;
}

/** The places (or transport tiles) that count, by name. */
export const countingNames = (game: Game, p: GoalProgress | null | undefined) =>
  (p?.counting ?? []).map((iso) => gamePlaceName(game, iso));

/** "Trade → Exports" as the Guidebook's breadcrumb. */
export const lookInText = (goal: Goal) => goal.lookIn.replace("→", "›");

/** The goal tiles to light up while a goal card is hovered or tapped: its counting codes, or none. */
export type GoalHover = { isos: string[]; color: string | null; set(isos: string[], color: string | null): void };

export const GoalHoverContext = createContext<GoalHover>({ isos: [], color: null, set: () => {} });

export const useGoalHover = () => useContext(GoalHoverContext);
