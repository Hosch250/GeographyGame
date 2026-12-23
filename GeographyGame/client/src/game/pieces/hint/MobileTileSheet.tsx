import { usePeek } from "../../hooks/usePeek";
import { useTurn } from "../../hooks/useTurn";
import { instruction } from "./hintText";
import { TileDetails } from "./TileDetails";
import { useHandSource } from "./useHandSource";

/**
 * Mobile: the desktop tile details in a short bottom sheet, opened from the action bar's hint. It shows the tile
 * you hold, or the discard you are previewing, and closes on ×, the scrim, or once there is no such tile.
 * The name's Details link opens the full place facts above it.
 */
export function MobileTileSheet({ open, onClose }: { open: boolean; onClose(): void }) {
  const turn = useTurn();
  const { peek } = usePeek();
  const source = useHandSource();
  const tile = turn.hand ?? peek?.tile ?? null;

  if (!open || !tile) {
    return null;
  }

  const kicker = turn.hand ? source : `Top of Discard ${peek!.pile + 1}`;
  const next = turn.hand ? instruction(turn, false) : "Take it, or cancel to keep looking.";

  return (
    <>
      <div className="tile-scrim" onClick={onClose} />
      <section className="tile-sheet" aria-label="Tile links">
        <button type="button" className="tile-sheet-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <TileDetails tile={tile} kicker={kicker} instruction={next} pile={turn.hand ? undefined : peek!.pile} />
      </section>
    </>
  );
}
