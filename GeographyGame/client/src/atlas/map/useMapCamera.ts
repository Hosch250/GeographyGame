import { useImperativeHandle, useLayoutEffect, useRef, type Ref, type RefObject } from "react";
import { flyCam } from "../../ui/panZoom";
import { ALT_DETAIL_K } from "../altitude";
import { deckBox, placeBox, type Atlas } from "../data";
import { boxOf, unwrapAround, W, type Box, type Pt } from "../geo";
import type { Insets, MapHandle, MapViewProps } from "../MapView";

const NO_INSETS: Insets = { t: 0, r: 0, b: 0, l: 0 };
/** How far past its top or bottom edge the map pans, as a share of the view's height. */
const SLACK = 0.4;

export type Camera = { x: number; y: number; k: number; vw: number; vh: number; anim: number; patK: number; zoomPending: boolean; placed: boolean };

type FlyOpts = { pad?: number; maxK?: number; nudge?: boolean };

/** Patterns and labels for the zoom: the work that can wait a frame. */
function zoomDetail(svg: SVGSVGElement, C: Camera) {
  // patterns keep a constant on-screen size, in steps so they don't redraw every frame
  const pk = Math.pow(1.35, Math.round(Math.log(C.k) / Math.log(1.35)));
  if (pk !== C.patK) {
    C.patK = pk;
    const s = 0.9 / pk;
    svg.querySelectorAll("pattern.pat").forEach((p) => p.setAttribute("patternTransform", `scale(${s})`));
  }
  // Altitude: the detail tiles once zoomed in (atlas.css)
  svg.dataset.altz = C.k >= ALT_DETAIL_K ? "hi" : "lo";
  placeLabels(svg, C.k);
}

/** A name's height on screen, and the spots it tries, as shares of its width and height: its own, then left, right, above, below. */
const LABEL_H = 14;
const LABEL_SPOTS = [[0, 0], [-0.5, 0], [0.5, 0], [0, -1], [0, 1]];

/**
 * Names shown once their place is wide enough on screen for them. Bigger places (by main landmass) go first and keep
 * their spot; a smaller name that would overlap one moves to the first free spot beside its own, or waits for a closer zoom.
 */
function placeLabels(svg: SVGSVGElement, k: number) {
  const fits: SVGTextElement[] = [];
  svg.querySelectorAll<SVGTextElement>(".labels text").forEach((el) => {
    if (+el.dataset.w! * k > +el.dataset.n! * 6.6 + 10) fits.push(el);
    else el.classList.remove("show");
  });
  fits.sort((a, b) => +b.dataset.p! - +a.dataset.p!);
  // in screen pixels from the map's origin: a name's centre and half its width
  const placed: { x: number; y: number; hw: number }[] = [];
  for (const el of fits) {
    const x0 = +el.dataset.x! * k, y0 = +el.dataset.y! * k;
    const w = +el.dataset.n! * 6.6 + 6;
    const spot = LABEL_SPOTS.map(([dx, dy]) => ({ x: x0 + dx * w, y: y0 + dy * LABEL_H, hw: w / 2 }))
      .find((c) => placed.every((p) => Math.abs(c.x - p.x) >= c.hw + p.hw || Math.abs(c.y - p.y) >= LABEL_H));
    el.classList.toggle("show", !!spot);
    if (!spot) continue;
    placed.push(spot);
    el.setAttribute("x", String(spot.x / k));
    el.setAttribute("y", String(spot.y / k));
  }
}

/** The camera that fits `box` in the part of the view the insets leave free, taking the short way round the world. */
function frame(C: Camera, box: Box, ins: Insets, opts: FlyOpts) {
  const pad = Math.min(opts.pad ?? 50, C.vw < 700 ? 18 : 99);
  const uw = Math.max(80, C.vw - ins.l - ins.r - pad * 2), uh = Math.max(80, C.vh - ins.t - ins.b - pad * 2);
  const fit = Math.min(uw / Math.max(box[2] - box[0], 1), uh / Math.max(box[3] - box[1], 1), opts.maxK ?? 40);
  // a nudge frames the place with room around it, in or out
  const k = opts.nudge ? Math.min(fit * 0.7, opts.maxK ?? 40) : fit;
  const cx = ins.l + (C.vw - ins.l - ins.r) / 2, cy = ins.t + (C.vh - ins.t - ins.b) / 2;
  const tx = (box[0] + box[2]) / 2 - (cx - C.vw / 2) / k, ty = (box[1] + box[3]) / 2 - (cy - C.vh / 2) / k;
  const dx = tx - C.x;
  return { x: C.x + dx - Math.round(dx / W) * W, y: ty, k };
}

/**
 * The world map's camera: where it looks and how far in, written straight to the DOM outside React. It fits the first
 * view to the deck (or the world), keeps patterns and labels right for the zoom, flies to places, links and routes,
 * and exposes those moves through `ref`.
 */
export function useMapCamera(
  svgRef: RefObject<SVGSVGElement | null>,
  camRef: RefObject<SVGGElement | null>,
  atlas: Atlas,
  latest: RefObject<MapViewProps>,
  ref: Ref<MapHandle> | undefined,
) {
  const cam = useRef<Camera>({ x: W / 2, y: atlas.H * 0.45, k: 1, vw: 1, vh: 1, anim: 0, patK: 0, zoomPending: false, placed: false });

  const zoomWork = () => {
    const C = cam.current;
    if (C.zoomPending) return;
    C.zoomPending = true;
    requestAnimationFrame(() => {
      C.zoomPending = false;
      if (svgRef.current) zoomDetail(svgRef.current, C);
    });
  };
  const applyCam = () => {
    const C = cam.current;
    const minK = C.vw / W;
    C.k = Math.max(minK, Math.min(60, C.k));
    C.x = ((C.x % W) + W) % W;
    // the map's top and bottom edges may come up to near the middle of the view, so a place under a panel (the route
    // and hand on a phone) can be dragged out from under it, also when the whole map is shorter than the view
    const half = C.vh / 2 / C.k, slack = (C.vh * SLACK) / C.k;
    const lo = half - slack, hi = atlas.H - half + slack;
    C.y = lo > hi ? atlas.H / 2 : Math.max(lo, Math.min(hi, C.y));
    camRef.current?.setAttribute("transform", `translate(${C.vw / 2 - C.x * C.k} ${C.vh / 2 - C.y * C.k}) scale(${C.k})`);
    const svg = svgRef.current;
    if (svg) {
      svg.style.setProperty("--inv", String(1 / C.k));
      svg.style.setProperty("--dotr", `${(C.k > 6 ? 4 : 3.4) / C.k}px`);
    }
    zoomWork();
  };
  const flyTo = (box: Box, opts: FlyOpts = {}, instant = false) => {
    const C = cam.current;
    flyCam(svgRef.current, C, frame(C, box, latest.current.insets?.() ?? NO_INSETS, opts), applyCam, instant);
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
  useStableHandle(ref, handle);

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

  /** New patterns need the current scale set on them. */
  const refreshPatterns = () => {
    cam.current.patK = 0;
    zoomWork();
  };

  return { cam, applyCam, zoomWork, refreshPatterns };
}

/** Exposes `handle` through `ref` once, always calling the latest render's functions. */
function useStableHandle(ref: Ref<MapHandle> | undefined, handle: MapHandle) {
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
}
