import { useImperativeHandle, useLayoutEffect, useRef, type Ref, type RefObject } from "react";
import { ALT_DETAIL_K } from "../altitude";
import { deckBox, placeBox, type Atlas } from "../data";
import { boxOf, unwrapAround, W, type Box, type Pt } from "../geo";
import type { Insets, MapHandle, MapViewProps } from "../MapView";

const NO_INSETS: Insets = { t: 0, r: 0, b: 0, l: 0 };

export type Camera = { x: number; y: number; k: number; vw: number; vh: number; anim: number; patK: number; zoomPending: boolean; placed: boolean };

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

  /** New patterns need the current scale set on them. */
  const refreshPatterns = () => {
    cam.current.patK = 0;
    zoomWork();
  };

  return { cam, applyCam, zoomWork, refreshPatterns };
}
