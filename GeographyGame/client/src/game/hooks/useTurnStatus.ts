import { RouteDeckKind } from "../../api/types";
import { fitsWhere } from "../destination";
import { tripKind } from "../trip";
import { gamePlaceInfo } from "../geo/geo";
import { useGame } from "./GameSessionContext";
import { useTurn } from "./useTurn";

export type StatusState = "mine" | "won" | "waiting";

/** The one-line status shown in every shell. `short` is for the half-desktop top bar and the mobile pill. */
export function useTurnStatus(short = false): { text: string; state: StatusState } {
  const game = useGame();
  const turn = useTurn();
  const { hand } = turn;

  if (turn.finished) {
    const winner = game.winningPlayerIndex ?? game.currentPlayerIndex;
    const name = game.players[winner]?.name ?? "Someone";
    const route = turn.trip ? (turn.trip.kind === RouteDeckKind.Trail ? "trail" : "journey") : null;
    if (game.players[winner]?.isMe) {
      return { text: route ? `${route === "trail" ? "Trail" : "Journey"} complete. You win!` : "Route complete. You win!", state: "won" };
    }
    return { text: short ? `${name} wins!` : `${name} ${route ? `finished the ${route}` : "completed their route"} and wins!`, state: "won" };
  }

  if (turn.choosingGoal) {
    return {
      text: short ? "Pack first: keep a goal" : "Pack your guidebook: keep one of your three goals before you draw.",
      state: turn.myTurn ? "mine" : "waiting",
    };
  }

  if (turn.myTurn && !hand && game.me?.goal?.routeComplete) {
    return {
      text: short ? "Route complete, goal not met" : "Your route is complete, but it doesn't meet your goal yet. Draw, and keep working on it.",
      state: "mine",
    };
  }

  if (!turn.myTurn) {
    const current = game.players[game.currentPlayerIndex]?.name ?? "Someone";
    return { text: `${current} is playing…`, state: "waiting" };
  }

  if (!hand) {
    if (turn.canPutBack) {
      return {
        text: short
          ? "Your turn: draw, or put a tile back"
          : "Your turn. Your route can no longer be finished: draw, or put one of your placed tiles back on a pile.",
        state: "mine",
      };
    }
    if (turn.seeding) {
      return { text: short ? "Your turn: draw a tile" : "Your turn. Draw a tile to fill an empty stop on your route.", state: "mine" };
    }
    return {
      text: short ? "Your turn: draw a tile" : "Your turn. Draw from the deck or take the top of a discard pile.",
      state: "mine",
    };
  }

  const name = gamePlaceInfo(game, hand).name;
  if (turn.seeding) {
    return { text: short ? `Place ${name} in an empty stop` : `Place ${name} in an empty stop on your route${turn.destination ? " that it fits" : ""}.`, state: "mine" };
  }

  const pile = turn.firstEmptyPile === -1 ? "any pile" : `Discard ${turn.firstEmptyPile + 1}`;
  if (turn.mustDiscard) {
    return { text: short ? `Discard ${name} to end turn` : `Discard ${name} onto ${pile} to end your turn.`, state: "mine" };
  }

  if (turn.trip) {
    const where = tripKind(turn.trip, hand);
    if (!turn.openSlots?.length) {
      return {
        text: short
          ? `${name} fits no slot: discard it`
          : `${name}${where ? ` (${where})` : ""} fits none of your open slots now. Discard it onto ${pile} to end your turn.`,
        state: "mine",
      };
    }
    return {
      text: short
        ? `Place ${name} or discard it`
        : `${name}${where ? ` (${where})` : ""}. Place it in a lit slot, where it stays, or discard it.`,
      state: "mine",
    };
  }

  if (turn.destination) {
    const where = fitsWhere(turn.destination, hand);
    return {
      text: short ? `Place ${name} or discard it` : `${name} ${where}. Swap it into a lit slot, or discard it.`,
      state: "mine",
    };
  }

  return { text: short ? `Place ${name} or discard it` : `Swap ${name} into a stop on your route, or discard it.`, state: "mine" };
}
