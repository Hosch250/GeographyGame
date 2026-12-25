import { RouteDeckKind } from "../../api/types";
import { fitsWhere } from "../destination";
import { tripKind } from "../trip";
import { gamePlaceInfo } from "../geo/geo";
import { turnPhase } from "../turnPhase";
import { useGame } from "./GameSessionContext";
import { useTurn } from "./useTurn";

export type StatusState = "mine" | "won" | "waiting";

/** The one-line status shown in every shell. `short` is for the half-desktop top bar and the mobile pill. */
export function useTurnStatus(short = false): { text: string; state: StatusState } {
  const game = useGame();
  const turn = useTurn();
  const { hand } = turn;
  const winner = game.winningPlayerIndex ?? game.currentPlayerIndex;

  const phase = turnPhase({
    finished: turn.finished,
    iWon: !!game.players[winner]?.isMe,
    choosingGoal: turn.choosingGoal,
    myTurn: turn.myTurn,
    hasHand: !!hand,
    routeComplete: !!game.me?.goal?.routeComplete,
    canPutBack: turn.canPutBack,
    seeding: turn.seeding,
    mustDiscard: turn.mustDiscard,
    trip: !!turn.trip,
    hasOpenSlots: !!turn.openSlots?.length,
    destination: !!turn.destination,
  });

  const route = turn.trip ? (turn.trip.kind === RouteDeckKind.Trail ? "trail" : "journey") : null;
  const name = hand ? gamePlaceInfo(game, hand).name : "";
  const pile = turn.firstEmptyPile === -1 ? "any pile" : `Discard ${turn.firstEmptyPile + 1}`;
  const tripWhere = () => {
    const where = turn.trip && hand ? tripKind(turn.trip, hand) : null;
    return where ? ` (${where})` : "";
  };
  const mine = (shortText: string, longText: string) => ({ text: short ? shortText : longText, state: "mine" as const });

  switch (phase) {
    case "iWon":
      return { text: route ? `${route === "trail" ? "Trail" : "Journey"} complete. You win!` : "Route complete. You win!", state: "won" };
    case "otherWon": {
      const winnerName = game.players[winner]?.name ?? "Someone";
      return {
        text: short ? `${winnerName} wins!` : `${winnerName} ${route ? `finished the ${route}` : "completed their route"} and wins!`,
        state: "won",
      };
    }
    case "choosingGoal":
      return {
        text: short ? "Pack first: keep a goal" : "Pack your guidebook: keep one of your three goals before you draw.",
        state: turn.myTurn ? "mine" : "waiting",
      };
    case "routeDoneGoalUnmet":
      return mine(
        "Route complete, goal not met",
        "Your route is complete, but it doesn't meet your goal yet. Draw, and keep working on it.",
      );
    case "othersTurn": {
      const current = game.players[game.currentPlayerIndex]?.name ?? "Someone";
      return { text: `${current} is playing…`, state: "waiting" };
    }
    case "drawOrPutBack":
      return mine(
        "Your turn: draw, or put a tile back",
        "Your turn. Your route can no longer be finished: draw, or put one of your placed tiles back on a pile.",
      );
    case "drawToSeed":
      return mine("Your turn: draw a tile", "Your turn. Draw a tile to fill an empty stop on your route.");
    case "draw":
      return mine("Your turn: draw a tile", "Your turn. Draw from the deck or take the top of a discard pile.");
    case "placeSeed":
      return mine(`Place ${name} in an empty stop`, `Place ${name} in an empty stop on your route${turn.destination ? " that it fits" : ""}.`);
    case "mustDiscard":
      return mine(`Discard ${name} to end turn`, `Discard ${name} onto ${pile} to end your turn.`);
    case "tripNoSlot":
      return mine(
        `${name} fits no slot: discard it`,
        `${name}${tripWhere()} fits none of your open slots now. Discard it onto ${pile} to end your turn.`,
      );
    case "tripPlace":
      return mine(`Place ${name} or discard it`, `${name}${tripWhere()}. Place it in a lit slot, where it stays, or discard it.`);
    case "destinationPlace":
      return mine(`Place ${name} or discard it`, `${name} ${fitsWhere(turn.destination!, hand!)}. Swap it into a lit slot, or discard it.`);
    case "swap":
      return mine(`Place ${name} or discard it`, `Swap ${name} into a stop on your route, or discard it.`);
    default: {
      const unhandled: never = phase;
      throw new Error(`No status for turn phase ${unhandled}`);
    }
  }
}
