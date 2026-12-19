import type { DrawFrom } from "../../../api/types";
import { gamePlaceInfo } from "../../geo/geo";
import { useGame, useGameSessionContext } from "../../hooks/GameSessionContext";
import { useGameActions } from "../../hooks/useGameActions";
import { usePeek } from "../../hooks/usePeek";
import { useTurn } from "../../hooks/useTurn";
import { HandTile } from "../HandTile";
import { instruction, kindOf } from "./hintText";
import { WeatherNote } from "./WeatherNote";

/**
 * The mobile action bar's hint: the hand tile with a two-line hint, or, while a discard is previewed, that tile with
 * buttons to take it or cancel.
 */
export function CompactHint({ onOpenLinks }: { onOpenLinks?: () => void }) {
  const turn = useTurn();
  const game = useGame();
  const { peek, setPeek } = usePeek();
  const { busy } = useGameSessionContext();
  const { draw } = useGameActions();
  const { hand } = turn;

  if (!hand && peek) {
    // a tapped discard: its route stops light up; take it, or cancel to look at another pile. The empty hand slot
    // gives way to the buttons here: the bar is narrow, and the outlined pile already says what is previewed.
    const pile = `Discard${peek.pile + 1}` as DrawFrom;
    return (
      <div className="hand-col">
        <div className="hint">
          <span className="hint-pile">
            Discard {peek.pile + 1} ·{" "}
            <button type="button" className="pd-hint-link" onClick={onOpenLinks}>
              Links
            </button>
          </span>
          <b>{gamePlaceInfo(game, peek.tile).name}</b>
          {kindOf(turn, peek.tile) && <span className="hint-kind">{kindOf(turn, peek.tile)}</span>}
          <span className="hint-acts">
            <button
              type="button"
              className="btn primary"
              disabled={busy}
              onClick={() => {
                setPeek(null);
                draw(pile);
              }}
            >
              Take it
            </button>
            <button type="button" className="btn" onClick={() => setPeek(null)}>
              Cancel
            </button>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="hand-col">
      <HandTile width={50} />
      {/* holding a tile, the whole hint opens its links: a bigger target than the link alone */}
      <div className={`hint ${hand ? "tappable" : ""}`} onClick={hand ? onOpenLinks : undefined}>
        <b>{hand ? gamePlaceInfo(game, hand).name : "Empty hand"}</b>
        {hand && kindOf(turn, hand) && <span className="hint-kind">{kindOf(turn, hand)}</span>}
        <WeatherNote compact />
        {instruction(turn, true)}
        {hand && (
          <>
            {" · "}
            <button type="button" className="pd-hint-link">
              Links
            </button>
          </>
        )}
      </div>
    </div>
  );
}
