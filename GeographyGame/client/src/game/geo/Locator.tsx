import { useId, useMemo } from "react";
import { DaySlot, type Destination, type Tile } from "../../api/types";
import { placeOf } from "../destination";
import { useGame } from "../hooks/GameSessionContext";
import { isTransport, locatorFor } from "./geo";
import { VEHICLE_VIEWBOX, vehicleFor, vehicleSvg, type Vehicle } from "./vehicles";

/** Destination transport codes repeat across decks with different meanings, so the vehicle comes from the name. */
function vehicleByName(name: string): Vehicle {
  if (/flight/i.test(name)) return "jet";
  if (/river|water bus/i.test(name)) return "riverboat";
  if (/ferry|boat|cruise/i.test(name)) return "cruise";
  if (/high-speed|frecciarossa|whoosh|boraq/i.test(name)) return "highspeed";
  if (/drive|highway|road|bus/i.test(name)) return "car";
  return "diesel";
}

/**
 * A destination place has no map data, so it shows the kind of day it takes: a sun (morning only), a moon (afternoon
 * only), a half disc (half day) or a whole disc (full day).
 */
function DayGlyph({ destination, tile, className }: { destination: Destination; tile: Tile; className: string }) {
  const place = placeOf(destination, tile.iso);
  let art;
  if (place?.only === DaySlot.Am) {
    art = (
      <g className="dg-sun">
        <circle cx="40" cy="25" r="9" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={40 + Math.cos(a) * 13} y1={25 + Math.sin(a) * 13} x2={40 + Math.cos(a) * 18} y2={25 + Math.sin(a) * 18} />;
        })}
      </g>
    );
  } else if (place?.only === DaySlot.Pm) {
    art = <path className="dg-moon" d="M46 9a16 16 0 1 0 0 32a13 13 0 1 1 0-32z" />;
  } else if (place?.fullDay) {
    art = <circle className="dg-full" cx="40" cy="25" r="15" />;
  } else {
    art = (
      <g className="dg-half">
        <circle cx="40" cy="25" r="15" />
        <path d="M40 10a15 15 0 0 0 0 30z" />
      </g>
    );
  }
  return (
    <svg className={`locator day-glyph ${className}`} viewBox={VEHICLE_VIEWBOX} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      {art}
    </svg>
  );
}

/** A destination place's own icon (an emoji from tools/decks/details), centred in the locator's frame. */
function PlaceIcon({ icon, className }: { icon: string; className: string }) {
  return (
    <svg className={`locator place-icon ${className}`} viewBox={VEHICLE_VIEWBOX} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <text x="40" y="26" textAnchor="middle" dominantBaseline="central" fontSize="38">
        {icon}
      </text>
    </svg>
  );
}

/**
 * A small map of the deck's continent with a pin on the place. A sea or ocean is shaded in instead, and a road,
 * railway, river or flight shows its vehicle rather than a map. Caribbean places zoom in to the Caribbean.
 * A destination place shows its own icon; tiles from games started before places had icons fall back to a vehicle or
 * the day glyph. Decorative: the tile's name says the same thing in words.
 */
export function Locator({ tile, className = "" }: { tile: Tile; className?: string }) {
  const { tileSet, destination } = useGame();
  const maskId = `loc-mask-${useId().replace(/[^\w-]/g, "")}`;
  const vehicle = destination ? (isTransport(tile.iso) ? vehicleByName(tile.name) : undefined) : vehicleFor(tile.iso);
  const shape = useMemo(() => (vehicle || destination ? null : locatorFor(tileSet, tile)), [vehicle, destination, tileSet, tile]);

  if (destination && tile.icon) {
    return <PlaceIcon icon={tile.icon} className={className} />;
  }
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
  if (destination) {
    return <DayGlyph destination={destination} tile={tile} className={className} />;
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
