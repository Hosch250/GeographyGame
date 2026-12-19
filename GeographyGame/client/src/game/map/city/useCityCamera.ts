import { useLayoutEffect, useRef, type RefObject } from "react";
import { pinAt } from "../../../atlas/Pins";
import type { Box, CityMapFile } from "./cityMapFile";

/**
 * The city map's camera: it opens on the city centre and fits the screen as it resizes; drag pans, the wheel and a
 * pinch zoom, and hovering or tapping a pin calls `onPin`. It writes straight to the DOM, outside React.
 */
export function useCityCamera(
  svgRef: RefObject<SVGSVGElement | null>,
  camRef: RefObject<SVGGElement | null>,
  map: CityMapFile,
  onPin: (code: string | null, select: boolean) => void,
) {
  const cam = useRef({ x: 0, y: 0, k: 1, vw: 1, vh: 1, anim: 0, placed: false, homeK: 1 });
  const onPinRef = useRef(onPin);
  useLayoutEffect(() => {
    onPinRef.current = onPin;
  });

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
  }, [map, svgRef, camRef]);
}
