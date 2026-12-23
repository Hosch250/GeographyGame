import { ATLAS_DECK_IDS } from "../../../atlas/data";
import { ActionType } from "../../../api/types";
import { DECK_LABELS, deckForTileSet } from "../../../details/decks";
import { useGame, useGameSessionContext } from "../../hooks/GameSessionContext";

/** The host's switches (a private game; goal cards, on continent decks), or for a guest, a note that goals are on. */
export function GameSettings() {
  const game = useGame();
  const { run, busy } = useGameSessionContext();
  const isHost = game.players.findIndex((p) => p.isMe) === 0;
  // the server offers goal cards on continent decks only
  const canSetGoals = isHost && !!game.me?.nextActionTypes.includes(ActionType.SetGoals);
  return (
    <>
      {isHost && (
        <label className="privacy">
          <input type="checkbox" checked={!!game.isPrivate} disabled={busy} onChange={(e) => run((api) => api.setPrivate(game.id, e.target.checked))} />
          <span>
            <strong>Private game.</strong> It isn't listed on the home page, so only people you send the invite link to can join.
          </span>
        </label>
      )}
      {canSetGoals && (
        <label className="privacy">
          <input type="checkbox" checked={!!game.goalsOn} disabled={busy} onChange={(e) => run((api) => api.setGoals(game.id, e.target.checked))} />
          <span>
            <strong>🎒 Goal cards.</strong> Everyone is dealt three secret goals at the start and keeps one, like "3 places exporting
            coffee". A finished route only wins if it meets your goal.
          </span>
        </label>
      )}
      {game.goalsOn && !isHost && (
        <p className="goals-on">
          🎒 <strong>Goal cards are on.</strong> You'll keep one of three secret goals at the start, and your route only wins if it
          meets it.
        </p>
      )}
    </>
  );
}

/** Links that open the game's deck in the deck explorer and, for an atlas deck, on the atlas. */
export function ExploreLinks({ tileSet }: { tileSet: number }) {
  const factsDeck = deckForTileSet(tileSet);
  const atlasDeck = ATLAS_DECK_IDS[tileSet];
  return (
    <>
      <a className="btn explore" href={`/deck/${tileSet}`} target="_blank" rel="noopener">
        🧩 See every tile in the deck
      </a>
      {atlasDeck && (
        <a className="btn explore" href={`/atlas?deck=${atlasDeck}&tab=route`} target="_blank" rel="noopener">
          🧭 Explore the {factsDeck ? DECK_LABELS[factsDeck] : ""} deck on the atlas
        </a>
      )}
    </>
  );
}
