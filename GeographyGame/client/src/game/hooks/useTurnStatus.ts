import { fitsWhere } from "../destination";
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

  const name = gamePlaceInfo(game, hand).name;
  if (turn.seeding) {
    return { text: short ? `Place ${name} in an empty stop` : `Place ${name} in an empty stop on your route${turn.destination ? " that it fits" : ""}.`, state: "mine" };
  }

  const pile = turn.firstEmptyPile === -1 ? "any pile" : `Discard ${turn.firstEmptyPile + 1}`;
  if (turn.mustDiscard) {
    return { text: short ? `Discard ${name} to end turn` : `Discard ${name} onto ${pile} to end your turn.`, state: "mine" };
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
