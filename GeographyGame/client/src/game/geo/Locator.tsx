import { useId, useMemo } from "react";
import type { Tile } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { locatorFor } from "./geo";
import { VEHICLE_VIEWBOX, vehicleFor, vehicleSvg } from "./vehicles";

/**
 * A small map of the deck's continent with a pin on the place. A sea or ocean is shaded in instead, and a road,
 * railway, river or flight shows its vehicle rather than a map. Caribbean places zoom in to the Caribbean.
 * Decorative: the tile's name says the same thing in words.
 */
export function Locator({ tile, className = "" }: { tile: Tile; className?: string }) {
  const { tileSet } = useGame();
  const maskId = `loc-mask-${useId().replace(/[^\w-]/g, "")}`;
  const vehicle = vehicleFor(tile.iso);
  const shape = useMemo(() => (vehicle ? null : locatorFor(tileSet, tile)), [vehicle, tileSet, tile]);

  if (vehicle) {
    return (
      <svg
        className={`locator vehicle ${className}`}
        viewBox={VEHICLE_VIEWBOX}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
        // static artwork from vehicles.ts, never user data
        dangerouslySetInnerHTML={{ __html: vehicleSvg(vehicle) }}
      />
    );
  }
  if (!shape) {
    return null;
  }

  const { water, box } = shape;
  return (
    <svg className={`locator ${className}`} viewBox={shape.viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      {water && !water.over && (
        <mask id={maskId} maskUnits="userSpaceOnUse" x={box.x} y={box.y} width={box.w} height={box.h}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#fff" />
          <path d={shape.path} fill="#000" />
        </mask>
      )}
      <path className="loc-land" d={shape.path} strokeWidth={shape.stroke} />
      {water && (
        <path className="loc-water" d={water.path} strokeWidth={shape.stroke} mask={water.over ? undefined : `url(#${maskId})`} />
      )}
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
