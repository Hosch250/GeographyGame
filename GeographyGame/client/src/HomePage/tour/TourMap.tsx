import { useEffect, useState } from "react";
import { projLL } from "../../atlas/geo";
import type { Status, Tour, TourMode, TourNode } from "./model";

/** Continent outlines in map units (Miller, as atlas/geo.ts), keyed by tour id, plus "other" for land in no deck. */
type World = Record<string, string>;

let worldRequest: Promise<World> | undefined;
const loadWorld = () => (worldRequest ??= fetch("/grand-tour/world.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText)))));

/** [west, south, east, north] for the world and each continent. */
const BOXES: Record<string, [number, number, number, number]> = {
  world: [-180, -57, 180, 80],
  na: [-170, 5, -50, 72],
  sa: [-95, -57, -30, 15],
  af: [-22, -38, 56, 38],
  eu: [-27, 33, 45, 72],
  as: [24, -12, 150, 56],
  oc: [108, -50, 182, 2],
};

const PIN_FILL: Partial<Record<Status, string>> = { open: "#f5b13d", locked: "#43577a", planned: "#0b1626" };

/** Cities get a pin, and countries with no city deck under them. */
const pinDecks = (tour: Tour) => tour.decks.filter((d) => d.at && (d.kind === "city" || (d.kind === "country" && !tour.childrenOf(d.id).length)));

/** The tree's decks as pins on the map, coloured by status, zoomed to the continent in focus. */
export default function TourMap({
  tour,
  mode,
  focus,
  selected,
  onPick,
}: {
  tour: Tour;
  mode: TourMode;
  /** "world" or a continent's id. */
  focus: string;
  selected: string;
  onPick(id: string): void;
}) {
  const [world, setWorld] = useState<World>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadWorld().then(
      (w) => live && setWorld(w),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, []);

  const [w, sLat, e, nLat] = BOXES[focus] ?? BOXES.world;
  const [x0, y0] = projLL([w, nLat]);
  const [x1, y1] = projLL([e, sLat]);
  const vw = x1 - x0;
  const vh = y1 - y0;
  const k = vw / 1000; // keeps pins the same size on screen at every zoom
  const open = (c: TourNode) => mode === "free" || c.visa;
  const showLabels = focus !== "world";
  const pins = pinDecks(tour);

  return (
    <div className="map-wrap">
      <svg className="map" viewBox={`${x0} ${y0} ${vw} ${vh}`} preserveAspectRatio="xMidYMid meet" role="group" aria-label="Decks on the map">
        {world && (
          <g className="land">
            {tour.continents.map((c) => (
              <path key={c.id} d={world[c.id]} fill={open(c) ? tour.colorOf(c) : "#3a4f6e"} fillOpacity={open(c) ? 0.28 : 0.35} strokeWidth={0.6 * k} />
            ))}
            <path d={world.other} fill="#3a4f6e" fillOpacity={0.3} />
          </g>
        )}
        {pins.map((d) => {
          const [x, y] = projLL(d.at!);
          const st = tour.status(d.id, mode);
          const sel = selected === d.id;
          const r = (sel ? 7 : d.kind === "city" ? 5 : 6) * k;
          const fill = PIN_FILL[st] ?? tour.colorOf(d);
          const ring =
            st === "planned"
              ? { stroke: "#7d91ad", strokeDasharray: `${1.6 * k} ${1.2 * k}`, strokeWidth: 1.4 * k }
              : { stroke: sel ? "#fff" : "#0b1626", strokeWidth: (sel ? 2 : 1.2) * k };
          return (
            <g
              key={d.id}
              className={`pin ${st}`}
              role="button"
              tabIndex={0}
              aria-label={`${d.name}: ${tour.subText(d.id, mode)}`}
              onClick={() => onPick(d.id)}
              onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && onPick(d.id)}
            >
              <title>{`${d.name} · ${tour.subText(d.id, mode)}`}</title>
              <circle cx={x} cy={y} r={9 * k} fill="#000" fillOpacity={0} />
              <g fill={fill} {...ring}>
                {d.kind === "city" ? <circle cx={x} cy={y} r={r} /> : <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx={r * 0.3} />}
              </g>
              {(showLabels || sel) && (
                <text x={x + r + 3 * k} y={y + 4 * k} fontSize={11 * k} strokeWidth={3 * k}>
                  {d.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="map-key">
        {failed && <span>The map outlines didn't load.</span>}
        {mode === "free" ? (
          <>
            <span><i style={{ background: "#4f7fd1" }} />Deck</span>
            <span><i style={{ border: "1.5px dotted #7d91ad" }} />Planned</span>
          </>
        ) : (
          <>
            <span><i style={{ background: "#4f7fd1" }} />Stamped</span>
            <span><i style={{ background: "#f5b13d" }} />Visa · play</span>
            <span><i style={{ background: "#43577a" }} />Locked</span>
            <span><i style={{ border: "1.5px dotted #7d91ad" }} />Planned</span>
          </>
        )}
        <span>
          ● city · ■ country with no city deck · {pins.length} pins{showLabels ? "" : " · pick a continent to see names"}
        </span>
      </div>
    </div>
  );
}
