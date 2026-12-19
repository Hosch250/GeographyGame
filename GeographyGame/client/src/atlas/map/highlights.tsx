import type { ReactNode } from "react";
import type { Atlas } from "../data";
import { arcPath, smoothPath } from "../geo";
import type { FillMode, RoutePath } from "../MapView";
import type { Target } from "../target";
import { fillFor, fillStyle } from "./fills";
import { TLine } from "./layers/TLine";
import { NameTag } from "./NameTag";
import { related } from "./related";

const isLink = (c: string) => c.startsWith("$");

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
  net: boolean;
  themeHi: string | null;
};

/**
 * The small highlight layers drawn over the dimmed map: the focus and its neighbours, a theme hovered in the key, a
 * found route with numbered stops, lit transport, and every connection when `net` is on. Only these redraw on hover.
 */
export function highlights({ atlas, deckId, mode, month, uid, hover, selected, route, ringKey, net, themeHi }: Args) {
  const f = hover ?? selected;
  const rel = related(atlas, f, deckId);
  const routeOn = route && atlas.deckById[route.deck] ? route : null;
  const rset = new Set([...(routeOn?.path ?? []), ...(ringKey ? ringKey.split(" ") : [])]);
  const focusC = f?.t === "place" ? f.c : null;

  // places to draw over the dimmed map
  const hiPlaces = new Map<string, string>();
  const add = (c: string, cls: string) => {
    if (!atlas.places[c]) return;
    if (!hiPlaces.has(c) || cls === "focus") hiPlaces.set(c, cls);
  };
  if (themeHi) {
    for (const p of Object.values(atlas.places)) {
      if ((mode === "zone" ? p.climate?.z === themeHi : p.themes.includes(themeHi)) && (!deckId || p.decks.some((x) => x.d.id === deckId)) && (deckId || p.decks.length)) add(p.code, "theme-hi");
    }
  }
  for (const c of rset) add(c, "rt");
  for (const c of rel.places) add(c, "nb");
  if (focusC) add(focusC, "focus");

  const land = [...hiPlaces].map(([c, cls]) => {
    const fl = fillFor(atlas, c, deckId, mode, month);
    const style = fillStyle(fl, uid);
    const klass = [cls, fl.cls].filter(Boolean).join(" ");
    if (atlas.dots.has(c)) {
      const [x, y] = atlas.dotPos(c);
      return <circle key={c} data-c={c} cx={x} cy={y} className={`dot ${klass}`} style={style} />;
    }
    const s = atlas.shapes[c];
    return s ? <path key={c} data-c={c} d={s.d} className={klass} style={style} /> : null;
  });

  // transport in focus: lit seas, lines, flights and cruises
  const on = new Set(rel.links.map((l) => l.d + l.c));
  if (routeOn) for (const c of routeOn.path) if (isLink(c)) on.add(routeOn.deck + c);
  const named: [string, string][] = [];
  if (f?.t === "link") named.push([f.d, f.c]);
  if (routeOn) for (const c of routeOn.path) if (isLink(c)) named.push([routeOn.deck, c]);
  const water: ReactNode[] = [], lines: ReactNode[] = [], ovl: ReactNode[] = [];

  const dk = deckId ? atlas.deckById[deckId] : null;
  if (dk && net) {
    for (const [a, b] of dk.edges) {
      if (dk.pts[a] && dk.pts[b]) ovl.push(<path key={`n${a}${b}`} className={`arc net${isLink(a) || isLink(b) ? " link-arc" : ""}`} d={arcPath(dk.pts[a], dk.pts[b])} />);
    }
  }
  if (!routeOn) rel.arcs.forEach(([a, b], i) => ovl.push(<path key={`a${i}`} className="arc land-arc" d={arcPath(a, b)} />));
  if (routeOn) {
    const d = atlas.deckById[routeOn.deck];
    const pts = routeOn.path.map((c) => d.pts[c]).filter(Boolean);
    for (let i = 1; i < pts.length; i++) ovl.push(<path key={`r${i}`} className="arc route" d={arcPath(pts[i - 1], pts[i])} />);
  }
  for (const k of on) {
    const l = atlas.linkByKey[k];
    if (!l) continue;
    const focusLink = (f?.t === "link" && f.d === l.d.id && f.c === l.c) || (routeOn && routeOn.deck === l.d.id && routeOn.path.includes(l.c));
    if (l.g.kind === "water" && l.g.d) water.push(<path key={k} className="on" data-td={l.d.id} data-tc={l.c} d={l.g.d} />);
    if (["river", "road", "rail"].includes(l.g.kind) && l.g.d) {
      lines.push(
        <g key={k} className="on" data-td={l.d.id} data-tc={l.c}>
          <TLine d={l.g.d} kind={l.g.kind} />
        </g>,
      );
    }
    if (l.g.kind === "air") {
      const to = focusLink ? [...l.d.adj[l.c]].filter((c) => !isLink(c)) : rel.links.filter((x) => x.d + x.c === k).map((x) => x.from!);
      for (const c of to) if (l.d.pts[c]) ovl.push(<path key={`${k}>${c}`} className="arc air" d={arcPath(l.g.anchor, l.d.pts[c])} />);
      ovl.push(<circle key={`${k}hub`} className="hubdot" cx={l.g.anchor[0]} cy={l.g.anchor[1]} />);
    }
    if (l.g.kind === "ship" && focusLink && l.g.cruise) {
      ovl.push(<path key={`${k}cr`} className="arc ship" d={smoothPath(l.g.cruise, false)} />);
      ovl.push(<circle key={`${k}hub`} className="hubdot ship" cx={l.g.anchor[0]} cy={l.g.anchor[1]} />);
    }
  }
  for (const [dId, c] of named) {
    const d = atlas.deckById[dId];
    const g = d?.tgeo[c];
    if (g) ovl.push(<NameTag key={`t${dId}${c}`} at={g.anchor} text={d.tile[c].n} />);
  }
  if (routeOn) {
    const d = atlas.deckById[routeOn.deck];
    routeOn.path.forEach((c, i) => {
      if (isLink(c) || !d.pts[c]) return;
      const [x, y] = d.pts[c];
      ovl.push(
        <g key={`s${c}`} className="stop" data-c={c} transform={`translate(${x} ${y})`}>
          <g>
            <circle r={9} />
            <text>{i + 1}</text>
          </g>
        </g>,
      );
    });
  }
  return {
    focus: !!f || !!routeOn,
    land: <g className="land hi">{land}</g>,
    water: <g className="water hi">{water}</g>,
    lines: <g className="tlines hi">{lines}</g>,
    ovl: <g className="ovl">{ovl}</g>,
    on,
  };
}
