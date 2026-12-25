import type { Replay } from "../api/replay";
import { Tile } from "../game/pieces/Tile";
import type { View } from "./model";

const DECK_SHOWN = 5;
const PILE_SHOWN = 8;
/** Wide enough for a long name like "Strait of Magellan" at the tiles' smallest type. */
const TILE = 52;

/**
 * The deck and the discard piles at the frame. In Everything the deck is face up in draw order, next tile first; in
 * one seat's view it is a face-down stack, as it was in play. The piles were always face up, so they are shown whole.
 */
export function ReplayTable({ replay, at, view }: { replay: Replay; at: number; view: View }) {
  const frame = replay.frames[at];
  const deck = frame.deck;
  return (
    <div className="rpl-table">
      <div className="rpl-stack">
        <div className="rpl-label">
          Deck<small>{deck.length} left</small>
        </div>
        <div className="rpl-fan deck">
          {view === "all" ? (
            <>
              {deck.slice(0, DECK_SHOWN).map((t, i) => (
                <Tile key={i} tile={t} width={TILE} title={i === 0 ? `Next: ${t.name}` : `${i + 1}. ${t.name}`} />
              ))}
              {deck.length > DECK_SHOWN && <span className="rpl-more">+{deck.length - DECK_SHOWN} more</span>}
              {deck.length === 0 && <span className="rpl-more">Empty: the next draw reshuffles</span>}
            </>
          ) : (
            <>
              {deck.length > 0 && <Tile variant="back" width={TILE} states={["stacked"]} />}
              <span className="rpl-more">Face down, as it was in play</span>
            </>
          )}
        </div>
      </div>
      {frame.discards.map((pile, k) => {
        const shown = pile.slice(-PILE_SHOWN);
        return (
          <div key={k} className="rpl-stack">
            <div className="rpl-label">
              Discard {k + 1}
              <small>
                {pile.length} {pile.length === 1 ? "tile" : "tiles"}
              </small>
            </div>
            <div className="rpl-fan pile">
              {pile.length > shown.length && <span className="rpl-more below">+{pile.length - shown.length} below</span>}
              {shown.map((t, i) => (
                // only the top tile's name shows; the ones under it say theirs on hover
                <Tile key={i} tile={t} width={TILE} title={i === shown.length - 1 ? undefined : t.name} />
              ))}
              {pile.length === 0 && <span className="rpl-more">Empty</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
