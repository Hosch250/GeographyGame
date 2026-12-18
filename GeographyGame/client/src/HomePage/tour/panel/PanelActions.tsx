import type { Status } from "../model";

type Props = {
  name: string;
  status: Status;
  /** Open games on this deck the player can join, in the current mode. */
  openCount: number;
  disabled: boolean;
  creating: boolean;
  joining: boolean;
  onPlay(): void;
  onQuickJoin(): void;
};

/** Start a game on the deck, or join an open one; a planned deck can't be played yet. */
export function PanelActions({ name, status, openCount, disabled, creating, joining, onPlay, onQuickJoin }: Props) {
  if (status === "planned") {
    return (
      <div className="p-actions">
        <button type="button" className="btn" disabled>
          Coming later
        </button>
      </div>
    );
  }
  const playable = status === "free" || status === "open" || status === "stamped";
  return (
    <div className="p-actions">
      <button type="button" className="btn primary" disabled={!playable || disabled} onClick={onPlay}>
        {creating ? "Starting…" : status === "stamped" ? "Play again" : `Play ${name}`}
      </button>
      {playable && openCount > 0 && (
        <button type="button" className="btn" disabled={disabled} onClick={onQuickJoin}>
          {joining ? "Finding a seat…" : `Join an open game · ${openCount}`}
        </button>
      )}
    </div>
  );
}
