import type { CSSProperties, ReactNode } from "react";
import DeckFace from "./DeckFace";
import type { Tour, TourMode, TourNode } from "./model";

/** Horizontal step between nodes in a cloud, vertical step between its rows, and where the top deck and clouds sit. */
const CX = 100;
const RY = 124;
const TOP_Y = 58;
const CLOUD_TOP = 196;

/** Node offsets from a cloud's centre: rows alternate full and one short, so the short ones sit in the gaps. */
function cloudPoints(n: number, width: number) {
  const per = Math.max(1, Math.floor((width - 30) / CX));
  const pts: { x: number; y: number }[] = [];
  let row = 0;
  for (let i = 0; i < n; row++) {
    const inRow = Math.min(row % 2 ? Math.max(1, per - 1) : per, n - i);
    for (let c = 0; c < inRow; c++, i++) {
      // a small fixed jitter, so it reads as a cloud rather than a grid
      const jx = (((i * 53) % 5) - 2) * 4;
      const jy = (((i * 37) % 3) - 1) * 9;
      pts.push({ x: (c - (inRow - 1) / 2) * CX + jx, y: row * RY + jy });
    }
  }
  return { pts, rows: row, used: Math.min(per, n) * CX + 34 };
}

export type LevelMotion = { zoom: "zoom-in" | "zoom-out" | null; origin: string };

/**
 * One level of the tree. The world hangs the continents off a globe; a deck's level has the deck at the top and
 * lines down to clouds of the decks inside it (countries, cities, trails, journeys), in staggered rows. A deck with
 * decks inside opens its own level; any deck shows its details.
 */
export default function TourLevel({
  tour,
  mode,
  at,
  selected,
  fresh,
  width,
  motion,
  onPick,
  onGo,
}: {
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
}) {
  const top = at === "world" ? null : tour.byId[at];
  const items = top ? tour.childrenOf(top.id) : tour.continents;
  const groups: [string, TourNode[]][] = top
    ? ([
        ["Countries", items.filter((d) => d.kind === "country")],
        ["Cities", items.filter((d) => d.kind === "city")],
        ["Trails", items.filter((d) => d.kind === "trail")],
        ["Journeys", items.filter((d) => d.kind === "journey")],
      ] as [string, TourNode[]][]).filter(([, list]) => list.length)
    : [["Continents", items]];
  const crumbs = top ? tour.pathTo(top.id) : [];
  // a new deck pulses where it sits and on the cards that lead to it, such as a planned country holding a new city
  const holdsFresh = (id: string, seen = new Set<string>()): boolean =>
    fresh.has(id) || (!seen.has(id) && (seen.add(id), tour.childrenOf(id).some((c) => holdsFresh(c.id, seen))));
  const sm = top ? tour.summary(top.id, mode) : null;

  // one cloud takes the stage; with two, the smaller gets what it needs (at most 40%) and the other the rest
  const W = Math.max(520, width - 36);
  let widths = groups.map(() => W);
  if (groups.length >= 2) {
    const rest = groups.slice(1);
    const share = rest.map(([, list]) => Math.min(W * 0.4, Math.max(CX + 34, Math.ceil(Math.sqrt(list.length * 1.6)) * CX + 34)));
    const sum = share.reduce((a, b) => a + b, 0) + 24 * rest.length;
    const first = Math.max(CX + 34, W - sum);
    widths = [first, ...share.map((s) => (first === CX + 34 ? (W - first - 24 * rest.length) / rest.length : s))];
  }
  const parentX = 18 + W / 2;
  const live = (d: TourNode) => !d.planned && (mode === "free" || d.visa || d.played > 0);

  let x0 = 18;
  let height = 0;
  let index = 0;
  const shapes: ReactNode[] = [];
  const nodes: ReactNode[] = [];
  groups.forEach(([title, list], g) => {
    const { pts, rows, used } = cloudPoints(list.length, widths[g]);
    const cx = x0 + widths[g] / 2;
    const w = Math.min(widths[g], used + (rows > 1 ? CX / 2 : 0));
    // the first row sits well inside the cloud (badges included), and the cloud ends just under the last row
    const FIRST = 86;
    const h = FIRST + (rows - 1) * RY + (list.some((d) => tour.childrenOf(d.id).length) ? 98 : 72);
    const anyLive = list.some(live);
    const color = anyLive ? (top ? tour.colorOf(top) : "#4f7fd1") : "#3a4f6e";
    const dash = anyLive ? undefined : "4 5";
    const y1 = TOP_Y + 74;
    const y2 = CLOUD_TOP;
    shapes.push(
      <g key={title}>
        <rect x={cx - w / 2} y={CLOUD_TOP} width={w} height={h} rx={Math.min(60, w / 2)} fill={color} fillOpacity={anyLive ? 0.07 : 0.04} stroke={color} strokeOpacity={anyLive ? 0.4 : 0.55} strokeDasharray={dash} />
        <path d={`M${parentX},${y1} C${parentX},${(y1 + y2) / 2} ${cx},${(y1 + y2) / 2} ${cx},${y2}`} fill="none" stroke={color} strokeWidth={anyLive ? 2.5 : 1.5} strokeDasharray={dash} opacity={0.8} />
        <text x={cx - w / 2 + 24} y={CLOUD_TOP - 10} className="cloud-label">
          {title.toUpperCase()} · {list.length}
        </text>
      </g>,
    );
    list.forEach((d, k) => {
      nodes.push(
        <Node key={d.id} tour={tour} mode={mode} node={d} x={cx + pts[k].x} y={CLOUD_TOP + FIRST + pts[k].y} i={index++} selected={selected === d.id} fresh={holdsFresh(d.id)} onPick={onPick} />,
      );
    });
    height = Math.max(height, CLOUD_TOP + h + 20);
    x0 += widths[g] + 24;
  });

  return (
    <div className={`lvl ${motion.zoom ?? ""}`} style={{ transformOrigin: motion.origin }}>
      <div className="lvl-top">
        {top && (
          <button type="button" className="back" onClick={() => onGo(top.parents[0] ?? "world")}>
            ‹ Back
          </button>
        )}
        <nav className="crumbs-nav" aria-label="Where you are">
          {top ? (
            <button type="button" onClick={() => onGo("world")}>
              🌍 World
            </button>
          ) : (
            <b>🌍 World</b>
          )}
          {crumbs.map((c, i) => (
            <span key={c.id} className="crumb">
              <span className="sep" aria-hidden="true">
                ›
              </span>
              {i === crumbs.length - 1 ? (
                <b aria-current="location">{c.name}</b>
              ) : (
                <button type="button" onClick={() => onGo(c.id)}>
                  {c.name}
                </button>
              )}
            </span>
          ))}
        </nav>
      </div>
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
          {shapes}
        </svg>
        {top ? (
          <button
            type="button"
            className={`node ${top.kind} ${tour.status(top.id, mode)} ${selected === top.id ? "sel" : ""} top`}
            style={{ left: parentX, top: TOP_Y }}
            onClick={() => onPick(top.id, null)}
          >
            <DeckFace tour={tour} node={top} status={tour.status(top.id, mode)} size={72} />
            <span className="name">{top.name}</span>
            <span className="sub">{tour.subText(top.id, mode)}</span>
          </button>
        ) : (
          <div className="node top globe" style={{ left: parentX, top: TOP_Y }}>
            <span className="face" style={{ width: 72, height: 72 }} aria-hidden="true">
              🌍
            </span>
            <span className="name">World</span>
            <span className="sub">{tour.continents.length} continents</span>
          </div>
        )}
        {nodes}
      </div>
    </div>
  );
}

function Node({
  tour,
  mode,
  node,
  x,
  y,
  i,
  selected,
  fresh,
  onPick,
}: {
  tour: Tour;
  mode: TourMode;
  node: TourNode;
  x: number;
  y: number;
  i: number;
  selected: boolean;
  fresh: boolean;
  onPick(id: string, from: HTMLElement | null): void;
}) {
  const st = tour.status(node.id, mode);
  const opens = tour.childrenOf(node.id).length > 0;
  const s = opens ? tour.summary(node.id, mode) : null;
  const sum = s
    ? [mode === "free" ? `${s.built} deck${s.built === 1 ? "" : "s"} inside` : s.built ? `${s.stamped} of ${s.built} stamped` : "", s.planned ? `${s.planned} planned` : ""]
        .filter(Boolean)
        .join(" · ")
    : "";
  return (
    <button
      type="button"
      className={`node ${node.kind} ${st}${selected ? " sel" : ""}${fresh ? " fresh" : ""}${opens ? " opens" : ""}`}
      style={{ left: x, top: y, "--i": i } as CSSProperties}
      title={opens ? `Open ${node.name}` : undefined}
      aria-pressed={selected}
      onClick={(e) => onPick(node.id, opens ? e.currentTarget : null)}
    >
      <span className="face-wrap">
        <DeckFace tour={tour} node={node} status={st} size={node.kind === "continent" ? 64 : 54} />
        {s && s.toPlay > 0 && (
          <span className="to-play" title="Decks inside with a visa to play" aria-hidden="true">
            ✈ {s.toPlay}
          </span>
        )}
      </span>
      <span className="name">{node.name}</span>
      {s && s.toPlay > 0 && <span className="visually-hidden">, {s.toPlay} inside to play</span>}
      <span className="sub">{tour.subText(node.id, mode)}</span>
      {sum && <span className="sum">{sum}</span>}
    </button>
  );
}
