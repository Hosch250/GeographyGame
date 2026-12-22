import { Cloud } from "./level/Cloud";
import { layoutLevel } from "./level/levelLayout";
import { LevelNav } from "./level/LevelNav";
import { LevelNode } from "./level/LevelNode";
import { LevelTop } from "./level/LevelTop";
import type { Tour, TourMode, TourNode } from "./model";

export type LevelMotion = { zoom: "zoom-in" | "zoom-out" | null; origin: string };

type Props = {
  tour: Tour;
  mode: TourMode;
  /** The deck whose level this is, or "world". */
  at: string;
  selected: string;
  fresh: Set<string>;
  /** The stage's width in pixels. */
  width: number;
  motion: LevelMotion;
  /** A node was clicked; `from` is the button when the deck opens a level, for the zoom. */
  onPick(id: string, from: HTMLElement | null): void;
  onGo(at: string): void;
};

/** A level's decks by kind, one cloud each; the world has just the continents. */
function groupsOf(tour: Tour, top: TourNode | null): [string, TourNode[]][] {
  if (!top) return [[tour.era === "then" ? "Regions" : "Continents", tour.continents]];
  const items = tour.childrenOf(top.id);
  return (
    [
      ["Empires", items.filter((d) => d.kind === "empire")],
      ["Countries", items.filter((d) => d.kind === "country")],
      ["Cities", items.filter((d) => d.kind === "city")],
      ["Trails", items.filter((d) => d.kind === "trail")],
      ["Journeys", items.filter((d) => d.kind === "journey")],
    ] as [string, TourNode[]][]
  ).filter(([, list]) => list.length);
}

/**
 * One level of the tree. The world hangs the continents off a globe; a deck's level has the deck at the top and
 * lines down to clouds of the decks inside it (countries, cities, trails, journeys), in staggered rows. A deck with
 * decks inside opens its own level; any deck shows its details.
 */
export default function TourLevel({ tour, mode, at, selected, fresh, width, motion, onPick, onGo }: Props) {
  const top = at === "world" ? null : tour.byId[at];
  const { parentX, clouds, height } = layoutLevel(groupsOf(tour, top), width, (id) => tour.childrenOf(id).length > 0);
  const live = (d: TourNode) => !d.planned && (mode === "free" || d.visa || d.played > 0);
  // a new deck pulses where it sits and on the cards that lead to it, such as a planned country holding a new city
  const holdsFresh = (id: string, seen = new Set<string>()): boolean =>
    fresh.has(id) || (!seen.has(id) && (seen.add(id), tour.childrenOf(id).some((c) => holdsFresh(c.id, seen))));
  const sm = top ? tour.summary(top.id, mode) : null;
  const starts = clouds.map((_, g) => clouds.slice(0, g).reduce((n, c) => n + c.decks.length, 0));

  return (
    <div className={`lvl ${motion.zoom ?? ""}`} style={{ transformOrigin: motion.origin }}>
      <LevelNav tour={tour} top={top} onGo={onGo} />
      {top && sm && mode !== "free" && (
        <p className="lvl-lead">
          {sm.stamped} of {sm.built} decks inside {top.name} stamped
          {sm.toPlay > 0 && (
            <>
              {" · "}
              <b>{sm.toPlay} with a visa to play</b>
            </>
          )}
        </p>
      )}
      <div className="stage" style={{ height }}>
        <svg className="lines" width="100%" height={height} aria-hidden="true">
          {clouds.map((cloud) => {
            const anyLive = cloud.decks.some(live);
            const color = anyLive ? (top ? tour.colorOf(top) : "#4f7fd1") : "#3a4f6e";
            return <Cloud key={cloud.title} cloud={cloud} parentX={parentX} live={anyLive} color={color} />;
          })}
        </svg>
        <LevelTop tour={tour} mode={mode} top={top} x={parentX} selected={!!top && selected === top.id} onPick={onPick} />
        {clouds.flatMap((cloud, g) =>
          cloud.decks.map((d, k) => (
            <LevelNode
              key={d.id}
              tour={tour}
              mode={mode}
              node={d}
              x={cloud.points[k].x}
              y={cloud.points[k].y}
              i={starts[g] + k}
              selected={selected === d.id}
              fresh={holdsFresh(d.id)}
              onPick={onPick}
            />
          )),
        )}
      </div>
    </div>
  );
}
