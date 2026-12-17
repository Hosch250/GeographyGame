import { memo, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, type CSSProperties, type Ref } from "react";
import { deckBox, placeBox, type Atlas, type Deck } from "./data";
import { arcPath, boxOf, smoothPath, unwrapAround, W, type Box, type Pt } from "./geo";
import type { Target } from "./target";
import { ALT_DETAIL_K, ALT_DIR, ALT_OVERVIEW, ALT_TILES, altColor, placeHeight } from "./altitude";
import { HOLIDAY_OFF, isFlatMode, HOLIDAY_ON, holidaysIn, NO_DATA, rainColor, tempColor, yearRain, ZONES } from "./climate";
import { patternMarkup, themeOf } from "./themes";
import { pinAt, PinLayer, type PinSpot, type PinState } from "./Pins";

/**
 * The explorable world map: Natural Earth outlines filled with landscape patterns, transport drawn on its real course,
 * connections on hover. Drawn three times side by side so it wraps east to west.
 *
 * Keeping it smooth: the outlines (~250 big paths per copy) only re-render when the deck or fill mode changes.
 * Hover and selection draw a small highlight copy of the shapes involved on top, so hovering never touches the outlines.
 * The camera is moved by writing the transform straight to the DOM, outside React.
 */


export type FillMode = "land" | "alt" | "region" | "temp" | "rain" | "zone" | "holiday";
export type Insets = { t: number; r: number; b: number; l: number };
export type RoutePath = { deck: string; path: string[] };

export type MapHandle = {
  flyTo(box: Box, opts?: { pad?: number; maxK?: number }): void;
  home(): void;
  zoomBy(f: number): void;
  showPlace(code: string): void;
  showLink(deckId: string, code: string): void;
  showRoute(route: RoutePath): void;
  /** Pans a place or link to the middle of the free view, framing it. */
  center(t: Target): void;
};

type Props = {
  atlas: Atlas;
  deck: Deck | null;
  mode?: FillMode;
  hover?: Target | null;
  selected?: Target | null;
  /** A found route: drawn as numbered gold stops. */
  route?: RoutePath | null;
  /** Places to ring in gold without dimming the rest (the viewer's route in a game). */
  rings?: string[];
  /** Draw every connection in the deck. */
  net?: boolean;
  /** Light up the places with this theme (a climate zone in the zone mode). */
  themeHi?: string | null;
  /** The month the temperature and holiday modes show, 0 = January. */
  month?: number;
  /** How much of the map the surrounding panels cover, for fitting things into the visible part. */
  insets?: () => Insets;
  /** Max zoom when fitting a single place. */
  placeMaxK?: number;
  /** Destination pins over the map, in map units; they take hover and clicks before the places under them. */
  pins?: PinSpot[];
  pinState?: PinState;
  /** A pin hovered (or null when it's left), or clicked with `select`. */
  onPin?(code: string | null, select: boolean): void;
  onHover?(t: Target | null, e: PointerEvent): void;
  onLeave?(): void;
  onSelect?(t: Target | null): void;
  className?: string;
  ref?: Ref<MapHandle>;
};

const isLink = (c: string) => c.startsWith("$");
const NO_INSETS: Insets = { t: 0, r: 0, b: 0, l: 0 };
const NO_PIN_STATE: PinState = {};

/* ---------- fills ---------- */

type Fill = { cls: "" | "off" | "none"; pat: string; base: string; themes: string[]; ink: "theme" | "white" };

function flatColor(p: Atlas["places"][string], mode: FillMode, month: number): string {
  // shapes show the height image through (see atlas.css); this colours the dots
  if (mode === "alt") return altColor(placeHeight(p.code) ?? 0);
  const cl = p.climate;
  if (mode === "holiday") return holidaysIn(p.holidays, month).length ? HOLIDAY_ON : HOLIDAY_OFF;
  if (!cl) return NO_DATA;
  if (mode === "temp") return tempColor(cl.t[month]);
  if (mode === "rain") return rainColor(yearRain(cl));
  return ZONES[cl.z]?.color ?? NO_DATA;
}

function fillFor(atlas: Atlas, c: string, deckId: string | null, mode: FillMode, month = 0): Fill {
  const p = atlas.places[c];
  const themes = p?.themes ?? ["temperate"];
  const inDeck = deckId ? p?.decks.find((x) => x.d.id === deckId) : p?.decks[0];
  if (!inDeck) return { cls: deckId ? "off" : "none", pat: "", base: "", themes, ink: "theme" };
  if (isFlatMode(mode)) return { cls: "", pat: "", base: flatColor(p, mode, month), themes, ink: "theme" };
  const base = mode === "region" ? (inDeck.d.subregions[inDeck.sub]?.color ?? "#8fa3bd") : themeOf(themes[0]).base;
  return { cls: "", pat: `${themes.slice(0, 3).join("-")}-${base.slice(1)}`, base, themes, ink: mode === "region" ? "white" : "theme" };
}

const fillStyle = (f: Fill, uid: string) =>
  ({ "--f": f.pat ? `url(#${uid}p-${f.pat})` : f.base || "#20314a", "--b": f.base || "#20314a" }) as CSSProperties;

/* ---------- static layers (memoized: re-render only on deck or mode change) ---------- */

const Graticule = memo(function Graticule({ H }: { H: number }) {
  let d = "";
  for (let lon = -180; lon <= 180; lon += 30) d += `M${((lon + 180) / 360) * W} 0V${H}`;
  return <path className="graticule" d={d} />;
});

/** The Altitude picture under the land: the world overview, and the detail tiles the camera shows once zoomed in. */
const AltLayer = memo(function AltLayer({ H }: { H: number }) {
  return (
    <g className="alt-img">
      <image href={ALT_OVERVIEW} x={0} y={0} width={W} height={H} preserveAspectRatio="none" />
      {ALT_TILES.map(([f, x, y, w, h]) => (
        <image key={f} className="alt-hi" href={ALT_DIR + f} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />
      ))}
    </g>
  );
});

const WaterLayer = memo(function WaterLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  // at rest only the shown deck's seas (oceans first so the smaller seas sit on top); the All view keeps the water clear
  const ls = deckId ? atlas.links.filter((l) => l.d.id === deckId && l.g.kind === "water" && l.g.d) : [];
  ls.sort((a, b) => Number(/Ocean/.test(b.d.tile[b.c].n)) - Number(/Ocean/.test(a.d.tile[a.c].n)));
  return (
    <g className="water">
      {ls.map((l) => (
        <path key={l.key} data-td={l.d.id} data-tc={l.c} d={l.g.d} />
      ))}
    </g>
  );
});

const LandLayer = memo(function LandLayer({ atlas, deckId, mode, month, uid }: { atlas: Atlas; deckId: string | null; mode: FillMode; month: number; uid: string }) {
  return (
    <>
      <g className="land">
        {Object.entries(atlas.shapes).map(([c, s]) => {
          const f = fillFor(atlas, c, deckId, mode, month);
          return <path key={c} data-c={c} d={s.d} className={f.cls || undefined} style={fillStyle(f, uid)} />;
        })}
      </g>
      <g className="dots">
        {[...atlas.dots].map((c) => {
          const f = fillFor(atlas, c, deckId, mode, month);
          const [x, y] = atlas.dotPos(c);
          return <circle key={c} data-c={c} cx={x} cy={y} className={f.cls || undefined} style={fillStyle(f, uid)} />;
        })}
      </g>
    </>
  );
});

function TLine({ d, kind }: { d: string; kind: string }) {
  return (
    <>
      {kind === "rail" && <path className="tl ties" d={d} />}
      <path className={`tl ${kind}`} d={d} />
    </>
  );
}

const LinesLayer = memo(function LinesLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  // rivers, roads and railways: the shown deck's, or every deck's in the All view
  const ls = atlas.links.filter((l) => (!deckId || l.d.id === deckId) && ["river", "road", "rail"].includes(l.g.kind) && l.g.d);
  return (
    <g className="tlines">
      {ls.map((l) => (
        <g key={l.key} data-td={l.d.id} data-tc={l.c}>
          <TLine d={l.g.d!} kind={l.g.kind} />
          <path className="tlhit" d={l.g.d} />
        </g>
      ))}
    </g>
  );
});

const LabelsLayer = memo(function LabelsLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  const ps = Object.values(atlas.places).filter((p) => p.decks.length && atlas.shapes[p.code] && (!deckId || p.decks.some((x) => x.d.id === deckId)));
  return (
    <g className="labels">
      {ps.map((p) => {
        const d = (deckId && p.decks.find((x) => x.d.id === deckId)?.d) || p.decks[0].d;
        const [x, y] = d.pts[p.code] ?? atlas.dotPos(p.code);
        const s = atlas.shapes[p.code];
        // shown by the camera once the place is wide enough on screen for its name (see zoomWork)
        return (
          <text key={p.code} x={x} y={y} data-w={s.box[2] - s.box[0]} data-n={p.name.length}>
            {p.name}
          </text>
        );
      })}
    </g>
  );
});

/* ---------- what the focus relates to ---------- */

type Rel = { places: Set<string>; links: { d: string; c: string; from?: string }[]; arcs: [Pt, Pt][] };

function related(atlas: Atlas, f: Target | null, deckId: string | null): Rel {
  const out: Rel = { places: new Set(), links: [], arcs: [] };
  if (!f) return out;
  if (f.t === "link") {
    const d = atlas.deckById[f.d];
    for (const c of d?.adj[f.c] ?? []) if (!isLink(c)) out.places.add(c);
    out.links.push({ d: f.d, c: f.c });
    return out;
  }
  for (const x of atlas.places[f.c]?.decks ?? []) {
    if (deckId && x.d.id !== deckId) continue;
    const from = x.d.pts[f.c];
    if (!from) continue;
    for (const c of x.d.adj[f.c]) {
      if (isLink(c)) out.links.push({ d: x.d.id, c, from: f.c });
      else {
        out.places.add(c);
        if (x.d.pts[c]) out.arcs.push([from, x.d.pts[c]]);
      }
    }
  }
  return out;
}

function NameTag({ at: [x, y], text }: { at: Pt; text: string }) {
  const w = 22 + text.length * 6.6;
  return (
    <g className="tname" transform={`translate(${x} ${y})`}>
      <g>
        <rect x={-w / 2} y={-11} width={w} height={22} rx={11} />
        <text y={0.5}>{text}</text>
      </g>
    </g>
  );
}

/* ---------- the component ---------- */

export function MapView(props: Props) {
  const { atlas, deck, mode = "land", hover = null, selected = null, route = null, rings, net = false, themeHi = null, month: monthProp = 0, className, ref, pins, pinState } = props;
  // the month only changes the fill in the modes that use it, so the outlines don't redraw for nothing
  const month = mode === "temp" || mode === "holiday" ? monthProp : 0;
  const deckId = deck?.id ?? null;
  const uid = "m" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const camRef = useRef<SVGGElement>(null);
  const cam = useRef({ x: W / 2, y: atlas.H * 0.45, k: 1, vw: 1, vh: 1, anim: 0, patK: 0, zoomPending: false, placed: false });
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });

  /* ----- patterns: one per theme mix and base colour in use ----- */
  const defs = useMemo(() => {
    const seen = new Map<string, string>();
    for (const c of Object.keys(atlas.places)) {
      const f = fillFor(atlas, c, deckId, mode);
      if (!f.pat || seen.has(f.pat)) continue;
      seen.set(f.pat, patternMarkup(`${uid}p-${f.pat}`, f.themes, f.base, (t) => (f.ink === "white" ? "rgba(255,255,255,.38)" : themeOf(t).ink)));
    }
    const wave = (id: string, bg: string, ink: string, w: number) =>
      `<pattern id="${uid}${id}" class="pat" patternUnits="userSpaceOnUse" width="16" height="16"><rect width="16" height="16" fill="${bg}"/><path d="M1 5q2-2 4 0t4 0M9 13q2-2 4 0t4 0" stroke="${ink}" fill="none" stroke-width="${w}" stroke-linecap="round"/></pattern>`;
    return [...seen.values()].join("") + wave("p-water", "rgba(95,160,230,.10)", "rgba(140,190,240,.38)", 1.1) + wave("p-water-on", "rgba(95,160,230,.28)", "rgba(190,225,255,.9)", 1.2);
  }, [atlas, deckId, mode, uid]);

  /* ----- camera ----- */
  const zoomWork = () => {
    const C = cam.current;
    if (C.zoomPending) return;
    C.zoomPending = true;
    requestAnimationFrame(() => {
      C.zoomPending = false;
      const svg = svgRef.current;
      if (!svg) return;
      // patterns keep a constant on-screen size, in steps so they don't redraw every frame
      const pk = Math.pow(1.35, Math.round(Math.log(C.k) / Math.log(1.35)));
      if (pk !== C.patK) {
        C.patK = pk;
        const s = 0.9 / pk;
        svg.querySelectorAll("pattern.pat").forEach((p) => p.setAttribute("patternTransform", `scale(${s})`));
      }
      // Altitude: the detail tiles once zoomed in (atlas.css)
      svg.dataset.altz = C.k >= ALT_DETAIL_K ? "hi" : "lo";
      svg.querySelectorAll<SVGTextElement>(".labels text").forEach((el) => {
        el.classList.toggle("show", +el.dataset.w! * C.k > +el.dataset.n! * 6.6 + 10);
      });
    });
  };
  const applyCam = () => {
    const C = cam.current;
    const minK = C.vw / W;
    C.k = Math.max(minK, Math.min(60, C.k));
    C.x = ((C.x % W) + W) % W;
    const half = C.vh / 2 / C.k;
    C.y = atlas.H < 2 * half ? atlas.H / 2 : Math.max(half, Math.min(atlas.H - half, C.y));
    camRef.current?.setAttribute("transform", `translate(${C.vw / 2 - C.x * C.k} ${C.vh / 2 - C.y * C.k}) scale(${C.k})`);
    const svg = svgRef.current;
    if (svg) {
      svg.style.setProperty("--inv", String(1 / C.k));
      svg.style.setProperty("--dotr", `${(C.k > 6 ? 4 : 3.4) / C.k}px`);
    }
    zoomWork();
  };
  const flyTo = (box: Box, opts: { pad?: number; maxK?: number; nudge?: boolean } = {}, instant = false) => {
    const C = cam.current;
    const ins = latest.current.insets?.() ?? NO_INSETS;
    const pad = Math.min(opts.pad ?? 50, C.vw < 700 ? 18 : 99);
    const uw = Math.max(80, C.vw - ins.l - ins.r - pad * 2), uh = Math.max(80, C.vh - ins.t - ins.b - pad * 2);
    const fit = Math.min(uw / Math.max(box[2] - box[0], 1), uh / Math.max(box[3] - box[1], 1), opts.maxK ?? 40);
    // a nudge frames the place with room around it, in or out
    const k = opts.nudge ? Math.min(fit * 0.7, opts.maxK ?? 40) : fit;
    const cx = ins.l + (C.vw - ins.l - ins.r) / 2, cy = ins.t + (C.vh - ins.t - ins.b) / 2;
    const tx = (box[0] + box[2]) / 2 - (cx - C.vw / 2) / k, ty = (box[1] + box[3]) / 2 - (cy - C.vh / 2) / k;
    const dx = tx - C.x;
    const from = { x: C.x, y: C.y, k: C.k }, to = { x: C.x + dx - Math.round(dx / W) * W, y: ty, k };
    cancelAnimationFrame(C.anim);
    if (instant) {
      Object.assign(C, to);
      applyCam();
      return;
    }
    const t0 = performance.now(), dur = 600;
    svgRef.current?.classList.add("panning");
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      C.k = Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e);
      C.x = from.x + (to.x - from.x) * e;
      C.y = from.y + (to.y - from.y) * e;
      applyCam();
      if (t < 1) C.anim = requestAnimationFrame(step);
      else svgRef.current?.classList.remove("panning");
    };
    C.anim = requestAnimationFrame(step);
  };
  const homeBox = (): Box => {
    const d = latest.current.deck;
    return d ? deckBox(d) : [0, 60, W, atlas.H - 40];
  };
  const handle: MapHandle = {
    flyTo: (box, opts) => flyTo(box, opts),
    home: () => flyTo(homeBox(), { pad: latest.current.deck ? 30 : 10 }),
    zoomBy: (f) => {
      cancelAnimationFrame(cam.current.anim);
      cam.current.k *= f;
      applyCam();
    },
    showPlace: (c) => flyTo(placeBox(atlas, c, latest.current.deck?.id ?? null), { maxK: latest.current.placeMaxK ?? 9 }),
    showLink: (deckId, c) => {
      const b = atlas.deckById[deckId]?.tgeo[c]?.box;
      if (b) flyTo([b[0] - 15, b[1] - 15, b[2] + 15, b[3] + 15], { maxK: 10 });
    },
    showRoute: (r) => {
      const d = atlas.deckById[r.deck];
      const pts = r.path.map((c) => d?.pts[c]).filter((p): p is Pt => !!p);
      if (pts.length) flyTo(boxOf(unwrapAround(pts, pts[0][0]), 30), { maxK: 12 });
    },
    center: (t) => {
      const b = t.t === "place" ? placeBox(atlas, t.c, latest.current.deck?.id ?? null) : atlas.deckById[t.d]?.tgeo[t.c]?.box;
      if (b) flyTo(b, { nudge: true, maxK: latest.current.placeMaxK ?? 9 });
    },
  };
  const handleRef = useRef(handle);
  useLayoutEffect(() => {
    handleRef.current = handle;
  });
  useImperativeHandle(ref, () => ({
    flyTo: (b, o) => handleRef.current.flyTo(b, o),
    home: () => handleRef.current.home(),
    zoomBy: (f) => handleRef.current.zoomBy(f),
    showPlace: (c) => handleRef.current.showPlace(c),
    showLink: (d, c) => handleRef.current.showLink(d, c),
    showRoute: (r) => handleRef.current.showRoute(r),
    center: (t) => handleRef.current.center(t),
  }), []);

  // size, and the first view: the deck, or the whole world
  useLayoutEffect(() => {
    const svg = svgRef.current!;
    const C = cam.current;
    const resize = () => {
      const r = svg.getBoundingClientRect();
      C.vw = Math.max(1, r.width);
      C.vh = Math.max(1, r.height);
      if (!C.placed && r.width > 0) {
        C.placed = true;
        const d = latest.current.deck;
        if (d) {
          flyTo(deckBox(d), { pad: 30 }, true);
          return;
        }
        C.k = (C.vw / W) * 1.05;
        C.x = W * 0.53;
        C.y = atlas.H * 0.46;
      }
      applyCam();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(svg);
    resize();
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // new patterns need the current scale
  useLayoutEffect(() => {
    cam.current.patK = 0;
    zoomWork();
  }, [defs, deckId]);

  /* ----- pointer: drag to pan, wheel and pinch to zoom, hover, click ----- */
  useEffect(() => {
    const svg = svgRef.current!;
    const C = cam.current;
    const pointers = new Map<number, { x: number; y: number }>();
    let drag: { x: number; y: number; cx: number; cy: number; moved: boolean } | null = null;
    let pinch: { d: number; k: number; wx: number; wy: number } | null = null;

    const targetAt = (x: number, y: number): Target | null => {
      const el = document.elementFromPoint(x, y);
      if (!el || !svg.contains(el)) return null;
      const b = el.closest<SVGElement>("[data-tc]");
      if (b) return { t: "link", d: b.dataset.td!, c: b.dataset.tc! };
      const p = el.closest<SVGElement>("[data-c]");
      return p ? { t: "place", c: p.dataset.c! } : null;
    };
    const local = (e: { clientX: number; clientY: number }) => {
      const r = svg.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    const zoomAround = (mx: number, my: number, k: number) => {
      const wx = C.x + (mx - C.vw / 2) / C.k, wy = C.y + (my - C.vh / 2) / C.k;
      C.k = Math.max(C.vw / W, Math.min(60, k));
      C.x = wx - (mx - C.vw / 2) / C.k;
      C.y = wy - (my - C.vh / 2) / C.k;
      applyCam();
    };
    const pinchInfo = () => {
      const [a, b] = [...pointers.values()];
      const r = svg.getBoundingClientRect();
      return { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top };
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      svg.setPointerCapture(e.pointerId);
      cancelAnimationFrame(C.anim);
      if (pointers.size === 2) {
        const { d, mx, my } = pinchInfo();
        pinch = { d, k: C.k, wx: C.x + (mx - C.vw / 2) / C.k, wy: C.y + (my - C.vh / 2) / C.k };
        drag = null;
        svg.classList.add("panning");
      } else if (pointers.size === 1) {
        drag = { x: e.clientX, y: e.clientY, cx: C.x, cy: C.y, moved: false };
      }
    };
    const move = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size >= 2) {
        const { d, mx, my } = pinchInfo();
        C.k = Math.max(C.vw / W, Math.min(60, (pinch.k * d) / Math.max(pinch.d, 1)));
        C.x = pinch.wx - (mx - C.vw / 2) / C.k;
        C.y = pinch.wy - (my - C.vh / 2) / C.k;
        applyCam();
        return;
      }
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          svg.classList.add("dragging", "panning");
          latest.current.onLeave?.();
        }
        if (drag.moved) {
          C.x = drag.cx - dx / C.k;
          C.y = drag.cy - dy / C.k;
          applyCam();
          return;
        }
      }
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        if (latest.current.pins) {
          const pin = pinAt(svg, e.clientX, e.clientY);
          latest.current.onPin?.(pin, false);
          if (pin) {
            latest.current.onHover?.(null, e);
            return;
          }
        }
        latest.current.onHover?.(targetAt(e.clientX, e.clientY), e);
      }
    };
    const up = (e: PointerEvent) => {
      const wasPinch = !!pinch;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (wasPinch) {
        if (!pointers.size) svg.classList.remove("panning");
        drag = null;
        return;
      }
      const wasDrag = drag?.moved;
      drag = null;
      svg.classList.remove("dragging", "panning");
      if (!wasDrag && e.type === "pointerup") {
        const pin = latest.current.pins ? pinAt(svg, e.clientX, e.clientY) : null;
        if (pin) latest.current.onPin?.(pin, true);
        else latest.current.onSelect?.(targetAt(e.clientX, e.clientY));
      }
    };
    const leave = () => {
      if (drag) return;
      latest.current.onLeave?.();
      latest.current.onPin?.(null, false);
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelAnimationFrame(C.anim);
      const [mx, my] = local(e);
      zoomAround(mx, my, C.k * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    };
    svg.addEventListener("pointerdown", down);
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
    svg.addEventListener("pointerleave", leave);
    svg.addEventListener("wheel", wheel, { passive: false });
    return () => {
      svg.removeEventListener("pointerdown", down);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", up);
      svg.removeEventListener("pointercancel", up);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("wheel", wheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ----- highlight layers: only these re-render on hover ----- */
  const ringKey = rings?.join(" ") ?? "";
  const hl = useMemo(() => {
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
    const water: React.ReactNode[] = [], lines: React.ReactNode[] = [], ovl: React.ReactNode[] = [];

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
  }, [atlas, deckId, mode, month, uid, hover, selected, route, ringKey, net, themeHi]);

  const statics = useMemo(
    () => ({
      grat: <Graticule H={atlas.H} />,
      alt: mode === "alt" ? <AltLayer H={atlas.H} /> : null,
      water: <WaterLayer atlas={atlas} deckId={deckId} />,
      land: <LandLayer atlas={atlas} deckId={deckId} mode={mode} month={month} uid={uid} />,
      lines: <LinesLayer atlas={atlas} deckId={deckId} />,
      labels: <LabelsLayer atlas={atlas} deckId={deckId} />,
    }),
    [atlas, deckId, mode, month, uid],
  );

  // labels of a new deck need showing or hiding for the current zoom
  useLayoutEffect(() => {
    zoomWork();
  }, [statics]);

  const wrapCls = ["atlas-map", hl.focus && "has-focus", themeHi && "has-theme", mode === "alt" && "alt-mode", className].filter(Boolean).join(" ");
  const wrapStyle = { "--water": `url(#${uid}p-water)`, "--water-on": `url(#${uid}p-water-on)` } as CSSProperties;
  return (
    <div className={wrapCls} style={wrapStyle}>
      <svg ref={svgRef} className="atlas-svg" aria-label="World map">
        <defs dangerouslySetInnerHTML={{ __html: defs }} />
        <g ref={camRef}>
          {[-W, 0, W].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              {statics.grat}
              {statics.water}
              {hl.water}
              {statics.alt}
              {statics.land}
              {hl.land}
              {statics.lines}
              {hl.lines}
              {statics.labels}
              {hl.ovl}
              {pins && <PinLayer pins={pins} state={pinState ?? NO_PIN_STATE} />}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
