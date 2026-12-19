import { ActivityType } from "../../../api/types";
import { useGame } from "../../hooks/GameSessionContext";

/** Where the tile in hand came from, read from the latest of your own draws in the activity. */
export function useHandSource(): string {
  const game = useGame();
  const meIndex = game.players.findIndex((p) => p.isMe);
  const draw = [...game.activity].reverse().find(
    (a) => a.player === meIndex && (a.type === ActivityType.DrewFromDeck || a.type === ActivityType.TookFromDiscard),
  );
  if (draw?.type === ActivityType.TookFromDiscard && draw.pile != null) {
    return `You took it from Discard ${draw.pile + 1}`;
  }
  return draw?.type === ActivityType.DrewFromDeck ? "You drew it from the deck" : "In hand";
}
