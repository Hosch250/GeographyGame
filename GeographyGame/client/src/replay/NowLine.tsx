import type { Replay } from "../api/replay";
import { ActivityType } from "../api/types";
import { finishedText, moveText, type Move, type View } from "./model";

/** Where the move sits in the game, and then who won or who plays next once a turn has passed on. */
function caption(replay: Replay, at: number, now: Move[]): string {
  const frame = replay.frames[at];
  const where = `${frame.turn === 0 ? "Dealing the routes" : `Turn ${frame.turn} of ${replay.turns}`} · move ${at + 1} of ${replay.frames.length}`;
  if (at === replay.frames.length - 1) {
    const winner = replay.players[replay.winningPlayerIndex];
    return `${where} · ${winner?.isMe ? "You" : winner?.name} ${finishedText(replay)}.`;
  }
  const passedOn = now.some((m) => m.entry.type === ActivityType.Discarded || m.entry.type === ActivityType.ReturnedTile);
  if (frame.player == null || !passedOn) return where;
  return `${where} · ${replay.players[(frame.player + 1) % replay.players.length]?.name} is up next.`;
}

/** The move just made, in words as `view` saw it, under the routes. */
export function NowLine({ replay, moves, at, view }: { replay: Replay; moves: Move[]; at: number; view: View }) {
  const won = at === replay.frames.length - 1;
  const now = moves.filter((m) => m.frame === at);
  return (
    <div className={`rpl-now ${won ? "won" : ""}`} role="status">
      <div className="rpl-now-icon">{won ? "🏆" : "▸"}</div>
      <div>
        <div className="rpl-now-text">{now.map((m) => moveText(replay, m, view)).join(" ") || "The game begins."}</div>
        <small>{caption(replay, at, now)}</small>
      </div>
    </div>
  );
}
