/** What the turn status line is about: one phase per message `useTurnStatus` can show. */
export type TurnPhase =
  | "iWon"
  | "otherWon"
  | "choosingGoal"
  | "routeDoneGoalUnmet"
  | "othersTurn"
  | "drawOrPutBack"
  | "drawToSeed"
  | "draw"
  | "placeSeed"
  | "mustDiscard"
  | "tripNoSlot"
  | "tripPlace"
  | "destinationPlace"
  | "swap";

/** The facts the phase depends on, taken from the game and `useTurn`. */
export interface TurnFacts {
  finished: boolean;
  /** Finished games: whether the winner is this player. */
  iWon: boolean;
  choosingGoal: boolean;
  myTurn: boolean;
  hasHand: boolean;
  /** Goal games: whether my route is complete (whether or not it meets the goal). */
  routeComplete: boolean;
  canPutBack: boolean;
  seeding: boolean;
  mustDiscard: boolean;
  /** Whether the game is played on a trail or journey. */
  trip: boolean;
  /** Route games: whether the tile in hand fits any open slot. */
  hasOpenSlots: boolean;
  /** Whether the game is played to a destination. */
  destination: boolean;
}

/** Which status message applies. The order of the checks is the order of priority. */
export function turnPhase(f: TurnFacts): TurnPhase {
  if (f.finished) return f.iWon ? "iWon" : "otherWon";
  if (f.choosingGoal) return "choosingGoal";
  if (f.myTurn && !f.hasHand && f.routeComplete) return "routeDoneGoalUnmet";
  if (!f.myTurn) return "othersTurn";
  if (!f.hasHand) return f.canPutBack ? "drawOrPutBack" : f.seeding ? "drawToSeed" : "draw";
  if (f.seeding) return "placeSeed";
  if (f.mustDiscard) return "mustDiscard";
  if (f.trip) return f.hasOpenSlots ? "tripPlace" : "tripNoSlot";
  return f.destination ? "destinationPlace" : "swap";
}
