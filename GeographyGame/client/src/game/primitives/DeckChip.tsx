import type { CSSProperties } from "react";
import { GameMode } from "../../api/types";
import { gameRegionFor } from "../../HomePage/destinations";
import { useGame } from "../hooks/GameSessionContext";

/** Which game this is, once it has started: the deck's colour and name, and Grand Tour or Free play. */
export function DeckChip() {
  const game = useGame();
  const deck = gameRegionFor(game.tileSet);
  const mode = game.mode === GameMode.FreePlay ? "Free play" : "Grand Tour";
  return (
    <div className="deck-chip" style={{ "--c": deck.color } as CSSProperties} aria-label={`${deck.name}, ${mode}`}>
      <i aria-hidden="true" />
      <b>{deck.name}</b>
      <span>{mode}</span>
    </div>
  );
}
