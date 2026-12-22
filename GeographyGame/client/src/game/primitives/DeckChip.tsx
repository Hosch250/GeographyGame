import type { CSSProperties } from "react";
import { GameMode } from "../../api/types";
import { destinationFor, gameRegionFor, yearText } from "../../HomePage/destinations";
import { useGame } from "../hooks/GameSessionContext";

/**
 * Which game this is, once it has started: the deck's colour and name, and Grand Tour or Free play. A history deck
 * also carries its year, so a game in the past never reads as today's.
 */
export function DeckChip() {
  const game = useGame();
  const deck = gameRegionFor(game.tileSet);
  const mode = game.mode === GameMode.FreePlay ? "Free play" : "Grand Tour";
  const year = destinationFor(game.tileSet)?.year;
  return (
    <div className="deck-chip" style={{ "--c": deck.color } as CSSProperties} aria-label={`${deck.name}${year != null ? `, ${yearText(year)}` : ""}, ${mode}`}>
      <i aria-hidden="true" />
      <b>{deck.name}</b>
      {year != null && <em className="era">⏳ {yearText(year)}</em>}
      <span>{mode}</span>
    </div>
  );
}
