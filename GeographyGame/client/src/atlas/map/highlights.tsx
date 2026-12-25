import type { ReactNode } from "react";
import type { Atlas } from "../data";
import { arcPath, smoothPath } from "../geo";
import type { FillMode, RoutePath } from "../MapView";
import type { Target } from "../target";
import { fillFor, fillStyle } from "./fills";
import { highlightedPlaces, isLink, litLinks, type Related } from "./highlightSets";
import { TLine } from "./layers/TLine";
import { NameTag } from "./NameTag";
import { related } from "./related";

type Args = {
  atlas: Atlas;
  deckId: string | null;
  mode: FillMode;
  month: number;
  uid: string;
  hover: Target | null;
  selected: Target | null;
  route: RoutePath | null;
  /** Places to ring in gold, space-separated. */
  ringKey: string;
  /** A place lit a little: the tile in the viewer's hand. */
  held: string | null;
  themeHi: string | null;
};

/**
 * The small highlight layers drawn over the dimmed map: the focus and its neighbours, a theme hovered in the key, a
 * found route with numbered stops, lit transport. Only these redraw on hover.
 */
export function highlights({ atlas, deckId, mode, month, uid, hover, selected, route, ringKey, held, themeHi }: Args) {
  const f = hover ?? selected;
  const rel = related(atlas, f, deckId);
  const routeOn = route && atlas.deckById[route.deck] ? route : null;

  const places = highlightedPlaces(atlas, {
    deckId,
    mode,
    month,
    themeHi,
    routeAndRings: new Set([...(routeOn?.path ?? []), ...(ringKey ? ringKey.split(" ") : [])]),
    neighbours: rel.places,
    focus: f?.t === "place" ? f.c : null,
    held,
  });
  const { on, named } = litLinks(rel, f, routeOn);
  const transport = transportLayers(atlas, on, rel, f, routeOn);

  return {
    focus: !!f || !!routeOn,
    land: <g className="land hi">{landLayer(atlas, places, deckId, mode, month, uid)}</g>,
    water: <g className="water hi">{transport.water}</g>,
    lines: <g className="tlines hi">{transport.lines}</g>,
    ovl: (
      <g className="ovl">
        {arcs(atlas, rel, routeOn)}
        {transport.ovl}
        {nameTags(atlas, named)}
        {routeOn && stopMarkers(atlas, routeOn)}
      </g>
    ),
    on,
  };
}

/**
 * The highlighted places, filled as on the main map: a dot for a small place, its shape otherwise. The held tile gets a
 * white wash over its own fill as well.
 */
function landLayer(atlas: Atlas, places: Map<string, string>, deckId: string | null, mode: FillMode, month: number, uid: string) {
  return [...places].flatMap(([c, cls]) => {
    const shape = placeShape(atlas, c, cls, deckId, mode, month, uid);
    if (cls !== "held" || atlas.dots.has(c) || !atlas.shapes[c]) return [shape];
    return [shape, <path key={`${c}-tint`} className="held-tint" d={atlas.shapes[c].d} />];
  });
}

/** One highlighted place, a dot or its shape, with its highlight class and the main map's fill. */
function placeShape(atlas: Atlas, c: string, cls: string, deckId: string | null, mode: FillMode, month: number, uid: string) {
  const fl = fillFor(atlas, c, deckId, mode, month);
  const style = fillStyle(fl, uid);
  const klass = [cls, fl.cls].filter(Boolean).join(" ");
  if (atlas.dots.has(c)) {
    const [x, y] = atlas.dotPos(c);
    return <circle key={c} data-c={c} cx={x} cy={y} className={`dot ${klass}`} style={style} />;
  }
  const s = atlas.shapes[c];
  return s ? <path key={c} data-c={c} d={s.d} className={klass} style={style} /> : null;
}

/** Arcs from the focus to its neighbours over land, or along the found route when there is one. */
function arcs(atlas: Atlas, rel: Related, routeOn: RoutePath | null): ReactNode[] {
  if (!routeOn) return rel.arcs.map(([a, b], i) => <path key={`a${i}`} className="arc land-arc" d={arcPath(a, b)} />);
  const d = atlas.deckById[routeOn.deck];
  const pts = routeOn.path.map((c) => d.pts[c]).filter(Boolean);
  return pts.slice(1).map((p, i) => <path key={`r${i + 1}`} className="arc route" d={arcPath(pts[i], p)} />);
}

/** Lit transport: seas in the water layer, rivers, roads and rail in the line layer, flights and cruises over the map. */
function transportLayers(atlas: Atlas, on: Set<string>, rel: Related, f: Target | null, routeOn: RoutePath | null) {
  const water: ReactNode[] = [], lines: ReactNode[] = [], ovl: ReactNode[] = [];
  for (const k of on) {
    const l = atlas.linkByKey[k];
    if (!l) continue;
    const focusLink = (f?.t === "link" && f.d === l.d.id && f.c === l.c) || (routeOn && routeOn.deck === l.d.id && routeOn.path.includes(l.c));
    const { kind, d, anchor } = l.g;
    if (kind === "water" && d) water.push(<path key={k} className="on" data-td={l.d.id} data-tc={l.c} d={d} />);
    if ((kind === "river" || kind === "road" || kind === "rail") && d) {
      lines.push(
        <g key={k} className="on" data-td={l.d.id} data-tc={l.c}>
          <TLine d={d} kind={kind} />
        </g>,
      );
    }
    if (kind === "air") {
      // a focused hub shows all its flights; otherwise only the flights to the focus
      const to = focusLink ? [...l.d.adj[l.c]].filter((c) => !isLink(c)) : rel.links.filter((x) => x.d + x.c === k).map((x) => x.from!);
      for (const c of to) if (l.d.pts[c]) ovl.push(<path key={`${k}>${c}`} className="arc air" d={arcPath(anchor, l.d.pts[c])} />);
      ovl.push(<circle key={`${k}hub`} className="hubdot" cx={anchor[0]} cy={anchor[1]} />);
    }
    if (kind === "ship" && focusLink && l.g.cruise) {
      ovl.push(<path key={`${k}cr`} className="arc ship" d={smoothPath(l.g.cruise, false)} />);
      ovl.push(<circle key={`${k}hub`} className="hubdot ship" cx={anchor[0]} cy={anchor[1]} />);
    }
  }
  return { water, lines, ovl };
}

/** Name tags on the focused link and the found route's links. */
function nameTags(atlas: Atlas, named: [string, string][]) {
  return named.map(([dId, c]) => {
    const d = atlas.deckById[dId];
    const g = d?.tgeo[c];
    return g ? <NameTag key={`t${dId}${c}`} at={g.anchor} text={d.tile[c].n} /> : null;
  });
}

/** The found route's stops, numbered in order. */
function stopMarkers(atlas: Atlas, routeOn: RoutePath) {
  const d = atlas.deckById[routeOn.deck];
  return routeOn.path.map((c, i) => {
    if (isLink(c) || !d.pts[c]) return null;
    const [x, y] = d.pts[c];
    return (
      <g key={`s${c}`} className="stop" data-c={c} transform={`translate(${x} ${y})`}>
        <g>
          <circle r={9} />
          <text>{i + 1}</text>
        </g>
      </g>
    );
  });
}
