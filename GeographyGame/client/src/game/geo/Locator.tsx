import { useMemo } from "react";
import type { Tile } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { locatorFor } from "./geo";

/**
 * A small map of the deck's continent: a pin on the place, or, for a transport link, a dot on every place it reaches.
 * Caribbean places zoom in to the Caribbean. Decorative: the tile's name says the same thing in words.
 */
export function Locator({ tile, className = "" }: { tile: Tile; className?: string }) {
  const { tileSet } = useGame();
  const shape = useMemo(() => locatorFor(tileSet, tile), [tileSet, tile]);
  if (!shape) {
    return null;
  }

  return (
    <svg className={`locator ${className}`} viewBox={shape.viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <path className="loc-land" d={shape.path} strokeWidth={shape.stroke} />
      {shape.dots.map((d, i) => (
        <circle key={i} className="loc-dot" cx={d.x} cy={d.y} r={d.r} />
      ))}
      {shape.pins.map((p, i) => (
        <g key={i}>
          <circle className="loc-ring" cx={p.x} cy={p.y} r={p.r * 2.1} strokeWidth={p.r * 0.45} />
          <circle className="loc-pin" cx={p.x} cy={p.y} r={p.r} strokeWidth={p.r * 0.35} />
        </g>
      ))}
    </svg>
  );
}
