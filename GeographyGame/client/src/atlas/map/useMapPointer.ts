import { useEffect, type RefObject } from "react";
import { W } from "../geo";
import type { MapViewProps } from "../MapView";
import { pinAt } from "../Pins";
import type { Target } from "../target";
import type { Camera } from "./useMapCamera";

/** Drag to pan, wheel and pinch to zoom; hovering and clicking report the place, link or pin under the pointer. */
export function useMapPointer(
  svgRef: RefObject<SVGSVGElement | null>,
  cam: RefObject<Camera>,
  applyCam: () => void,
  latest: RefObject<MapViewProps>,
) {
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
}
