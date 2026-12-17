import { memo, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { pinAt, PinLayer, type PinSpot, type PinState } from "../../atlas/Pins";
import type { PlacePin } from "./useDestinationPins";
import "../../atlas/atlas.css";
import "./cityMap.css";

/**
 * A city destination's own map: OpenStreetMap water, built-up land, parks, major roads, the railways that take a
 * traveller between the deck's places and the city's limits, drawn from /city-maps/<deck>.json
 * (tools/city-maps/build.mjs), with a pin for each place. Small streets are left out, so some pins sit between the roads. It opens on the city centre; day trips further out are a zoom or drag away.
 */

type Box = [number, number, number, number];

/** One level of detail: drawn inside its box, less the next finer tier's box (its hole). */
type Tier = {
  box: Box;
  hole?: Box;
  urban: string;
  water: string;
  park: string;
  reserve: string;
  river: string;
  rail: string;
  roads: { motorway: string; trunk: string; primary: string };
};

type CityMapFile = {
  deck: string;
  /** x = (lon - lon0) * kx, y = (lat0 - lat) * ky, in map units of 10 m. */
  proj: { lat0: number; lon0: number; kx: number; ky: number };
  /** Everything the map covers, and the city centre it opens on. */
  box: Box;
  core: Box;
  /** Coarse to fine. */
  tiers: Tier[];
  /** The city's limits as lines, over every tier, less where they follow a shore. */
  limits?: string;
};

/* ---------- the map file, fetched once per session ---------- */

const files = new Map<string, Promise<CityMapFile>>();

function loadCityMap(deck: string): Promise<CityMapFile> {
  let p = files.get(deck);
  if (!p) {
    p = fetch(`/city-maps/${encodeURIComponent(deck)}.json`).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json() as Promise<CityMapFile>;
    });
    // a failed load is tried again next time
    p.catch(() => files.delete(deck));
    files.set(deck, p);
  }
  return p;
}

function useCityMap(deck: string): { map?: CityMapFile; error?: boolean } {
  const [state, setState] = useState<{ deck: string; map?: CityMapFile; error?: boolean }>({ deck });
  useEffect(() => {
    let live = true;
    loadCityMap(deck).then(
      (map) => live && setState({ deck, map }),
      () => live && setState({ deck, error: true }),
    );
    return () => {
      live = false;
    };
  }, [deck]);
  return state.deck === deck ? state : {};
}

/* ---------- static layers ---------- */

const rectPath = ([x0, y0, x1, y1]: Box) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;

const TierLayers = ({ t }: { t: Tier }) => (
  <>
    {t.urban && <path className="cm-urban" d={t.urban} />}
    {t.reserve && <path className="cm-reserve" d={t.reserve} />}
    {t.park && <path className="cm-park" d={t.park} />}
    {t.water && <path className="cm-water" d={t.water} />}
    {t.river && <path className="cm-river" d={t.river} />}
    {t.rail && (
      <>
        <path className="cm-rail-ties" d={t.rail} />
        <path className="cm-rail" d={t.rail} />
      </>
    )}
    {t.roads.primary && <path className="cm-road primary" d={t.roads.primary} />}
    {t.roads.trunk && <path className="cm-road trunk" d={t.roads.trunk} />}
    {t.roads.motorway && <path className="cm-road motorway" d={t.roads.motorway} />}
  </>
);

/** Land under everything, then each tier clipped to its own ring, coarse to fine, then the city's limits. */
const Layers = memo(function Layers({ m, uid }: { m: CityMapFile; uid: string }) {
  const [x0, y0, x1, y1] = m.box;
  return (
    <>
      <defs>
        {m.tiers.map((t, i) => (
          <clipPath key={i} id={`${uid}t${i}`}>
            <path clipRule="evenodd" d={rectPath(t.box) + (t.hole ? rectPath(t.hole) : "")} />
          </clipPath>
        ))}
      </defs>
      <rect className="cm-land" x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
      {m.tiers.map((t, i) => (
        <g key={i} clipPath={`url(#${uid}t${i})`}>
          <TierLayers t={t} />
        </g>
      ))}
      {m.limits && <path className="cm-limits" d={m.limits} />}
    </>
  );
});

/* ---------- the component ---------- */

type Props = {
  deck: string;
  pins: PlacePin[] | null;
  pinState: PinState;
  onPin(code: string | null, select: boolean): void;
  className?: string;
};

export function CityMap({ deck, pins, pinState, onPin, className }: Props) {
  const { map, error } = useCityMap(deck);
  const spots = useMemo<PinSpot[] | null>(() => {
    if (!map || !pins) return null;
    const { lat0, lon0, kx, ky } = map.proj;
    return pins.map((p) => ({ code: p.code, name: p.name, icon: p.icon, x: (p.lon - lon0) * kx, y: (lat0 - p.lat) * ky }));
  }, [map, pins]);

  if (!map) {
    return <div className={`game-map-msg ${className ?? ""}`} aria-hidden="true">{error ? "Map unavailable" : ""}</div>;
  }
  return <CityMapView map={map} spots={spots} pinState={pinState} onPin={onPin} className={className} />;
}

function CityMapView({ map, spots, pinState, onPin, className }: { map: CityMapFile; spots: PinSpot[] | null; pinState: PinState; onPin: Props["onPin"]; className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const camRef = useRef<SVGGElement>(null);
  const cam = useRef({ x: 0, y: 0, k: 1, vw: 1, vh: 1, anim: 0, placed: false, homeK: 1 });
  const onPinRef = useRef(onPin);
  useLayoutEffect(() => {
    onPinRef.current = onPin;
  });

  // the camera writes straight to the DOM, outside React
  useLayoutEffect(() => {
    const svg = svgRef.current!;
    const C = cam.current;
    const [bx0, by0, bx1, by1] = map.box;

    const fitK = (b: Box, pad: number) => Math.min((C.vw - pad * 2) / Math.max(b[2] - b[0], 1), (C.vh - pad * 2) / Math.max(b[3] - b[1], 1));
    const minK = () => fitK(map.box, 0) * 0.85;
    const apply = () => {
      C.k = Math.max(minK(), Math.min(C.homeK * 60, C.k));
      // keep some of the map on screen
      C.x = Math.max(bx0, Math.min(bx1, C.x));
      C.y = Math.max(by0, Math.min(by1, C.y));
      camRef.current?.setAttribute("transform", `translate(${C.vw / 2 - C.x * C.k} ${C.vh / 2 - C.y * C.k}) scale(${C.k})`);
      svg.style.setProperty("--inv", String(1 / C.k));
      // far out, the centre's primary roads and rivers would only be a smudge
      const zoom = C.k < C.homeK * 0.35 ? "far" : C.k > C.homeK * 2.5 ? "near" : "mid";
      if (svg.dataset.zoom !== zoom) svg.dataset.zoom = zoom;
    };
    const fly = (b: Box, instant: boolean) => {
      const to = { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, k: fitK(b, Math.min(40, C.vw / 12)) };
      cancelAnimationFrame(C.anim);
      if (instant) {
        Object.assign(C, to);
        apply();
        return;
      }
      const from = { x: C.x, y: C.y, k: C.k }, t0 = performance.now();
      svg.classList.add("panning");
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / 600), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        C.k = Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e);
        C.x = from.x + (to.x - from.x) * e;
        C.y = from.y + (to.y - from.y) * e;
        apply();
        if (t < 1) C.anim = requestAnimationFrame(step);
        else svg.classList.remove("panning");
      };
      C.anim = requestAnimationFrame(step);
    };

    const resize = () => {
      const r = svg.getBoundingClientRect();
      C.vw = Math.max(1, r.width);
      C.vh = Math.max(1, r.height);
      C.homeK = fitK(map.core, Math.min(40, C.vw / 12));
      if (!C.placed && r.width > 0) {
        C.placed = true;
        fly(map.core, true);
        return;
      }
      apply();
    };
    C.placed = false;
    const ro = new ResizeObserver(resize);
    ro.observe(svg);
    resize();

    /* pointer: drag to pan, wheel and pinch to zoom, hover and tap the pins */
    const pointers = new Map<number, { x: number; y: number }>();
    let drag: { x: number; y: number; cx: number; cy: number; moved: boolean } | null = null;
    let pinch: { d: number; k: number; wx: number; wy: number } | null = null;
    const rect = () => svg.getBoundingClientRect();
    const zoomAround = (mx: number, my: number, k: number) => {
      const wx = C.x + (mx - C.vw / 2) / C.k, wy = C.y + (my - C.vh / 2) / C.k;
      C.k = k;
      apply();
      C.x = wx - (mx - C.vw / 2) / C.k;
      C.y = wy - (my - C.vh / 2) / C.k;
      apply();
    };
    const pinchInfo = () => {
      const [a, b] = [...pointers.values()];
      const r = rect();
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
        C.k = (pinch.k * d) / Math.max(pinch.d, 1);
        apply();
        C.x = pinch.wx - (mx - C.vw / 2) / C.k;
        C.y = pinch.wy - (my - C.vh / 2) / C.k;
        apply();
        return;
      }
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          svg.classList.add("dragging", "panning");
          onPinRef.current(null, false);
        }
        if (drag.moved) {
          C.x = drag.cx - dx / C.k;
          C.y = drag.cy - dy / C.k;
          apply();
          return;
        }
      }
      if (e.pointerType === "mouse" || e.pointerType === "pen") onPinRef.current(pinAt(svg, e.clientX, e.clientY), false);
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
        const pin = pinAt(svg, e.clientX, e.clientY);
        if (pin) onPinRef.current(pin, true);
      }
    };
    const leave = () => {
      if (!drag) onPinRef.current(null, false);
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelAnimationFrame(C.anim);
      const r = rect();
      zoomAround(e.clientX - r.left, e.clientY - r.top, C.k * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    };
    svg.addEventListener("pointerdown", down);
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
    svg.addEventListener("pointerleave", leave);
    svg.addEventListener("wheel", wheel, { passive: false });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(C.anim);
      svg.removeEventListener("pointerdown", down);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", up);
      svg.removeEventListener("pointercancel", up);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("wheel", wheel);
    };
  }, [map]);

  const uid = "cm" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const layers = useMemo(() => <Layers m={map} uid={uid} />, [map, uid]);
  return (
    <div className={["atlas-map", "city-map", className].filter(Boolean).join(" ")}>
      <svg ref={svgRef} className="atlas-svg city-svg" aria-label={`Map of ${map.deck}`}>
        <g ref={camRef}>
          {layers}
          {spots && <PinLayer pins={spots} state={pinState} />}
        </g>
      </svg>
      <div className="city-map-credit">
        <a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a>{" "}
        <a href="https://www.openmaptiles.org" target="_blank" rel="noreferrer">© OpenMapTiles</a>{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
      </div>
    </div>
  );
}
