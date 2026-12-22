import type { CSSProperties } from "react";
import type { Replay } from "../api/replay";
import { playerColor } from "../game/players/colors";
import { sees, type Mark, type View } from "./model";

const W = 1000;
const H = 70;

/**
 * Each route's links over the game, one line per seat (only the seats the view saw), with markers for the reveal,
 * reshuffles, weather and the win, and a scrubber under it.
 */
export function Timeline({ replay, links, marks, at, view, onGo }: { replay: Replay; links: number[][]; marks: Mark[]; at: number; view: View; onGo(frame: number): void }) {
  const last = replay.frames.length - 1;
  const max = replay.routeLength - 1;
  const x = (i: number) => (last === 0 ? 0 : (i / last) * W);
  const y = (n: number) => H - 4 - (n / max) * (H - 10);
  const grid = [0, Math.round(max / 3), Math.round((2 * max) / 3), max];

  return (
    <div className="rpl-scrub">
      <svg className="rpl-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {grid.map((n) => (
          <line key={n} x1={0} x2={W} y1={y(n)} y2={y(n)} className="grid" />
        ))}
        {replay.players.map((_, seat) =>
          sees(view, seat) ? (
            <polyline
              key={seat}
              points={links.map((l, i) => `${x(i).toFixed(1)},${y(l[seat]).toFixed(1)}`).join(" ")}
              stroke={playerColor(seat)}
            />
          ) : null,
        )}
        <line x1={x(at)} x2={x(at)} y1={0} y2={H} className="now" />
      </svg>
      <div className="rpl-marks">
        {marks
          .filter((m) => m.seat == null || sees(view, m.seat))
          .map((m) => (
            <button
              key={`${m.frame}-${m.icon}-${m.seat ?? ""}`}
              type="button"
              title={m.label}
              aria-label={m.label}
              style={{ left: `${last === 0 ? 0 : (m.frame / last) * 100}%`, color: m.seat != null ? playerColor(m.seat) : undefined } as CSSProperties}
              onClick={() => onGo(m.frame)}
            >
              {m.icon}
            </button>
          ))}
      </div>
      <input type="range" min={0} max={last} value={at} onChange={(e) => onGo(Number(e.target.value))} aria-label="Move" />
    </div>
  );
}
