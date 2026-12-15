import { displayCode } from "../regions";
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
    if (game.players[winner]?.isMe) {
      return { text: "Route complete. You win!", state: "won" };
    }
    return { text: short ? `${name} wins!` : `${name} completed their route and wins!`, state: "won" };
  }

  if (!turn.myTurn) {
    const current = game.players[game.currentPlayerIndex]?.name ?? "Someone";
    return { text: `${current} is playing…`, state: "waiting" };
  }

  if (!hand) {
    if (turn.seeding) {
      return { text: short ? "Your turn: draw a tile" : "Your turn. Draw a tile to fill an empty stop on your route.", state: "mine" };
    }
    return {
      text: short ? "Your turn: draw a tile" : "Your turn. Draw from the deck or take the top of a discard pile.",
      state: "mine",
    };
  }

  const code = displayCode(hand.iso);
  if (turn.seeding) {
    return { text: short ? `Place ${code} in an empty stop` : `Place ${hand.name} in an empty stop on your route.`, state: "mine" };
  }

  const pile = turn.firstEmptyPile === -1 ? "any pile" : `Discard ${turn.firstEmptyPile + 1}`;
  if (turn.mustDiscard) {
    return { text: short ? `Discard ${code} to end turn` : `Discard ${hand.name} onto ${pile} to end your turn.`, state: "mine" };
  }

  return { text: short ? `Place ${code} or discard it` : `Swap ${hand.name} into a stop on your route, or discard it.`, state: "mine" };
}
