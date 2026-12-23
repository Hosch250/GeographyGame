import { useEffect, type RefObject } from "react";
import { PanZoom } from "../../ui/panZoom";
import { W } from "../geo";
import type { MapViewProps } from "../MapView";
import { pinAt } from "../Pins";
import type { Target } from "../target";
import type { Camera } from "./useMapCamera";

/** The place or transport link under a screen point, if it's on this map. */
function targetAt(svg: SVGSVGElement, x: number, y: number): Target | null {
  const el = document.elementFromPoint(x, y);
  if (!el || !svg.contains(el)) return null;
  const b = el.closest<SVGElement>("[data-tc]");
  if (b) return { t: "link", d: b.dataset.td!, c: b.dataset.tc! };
  const p = el.closest<SVGElement>("[data-c]");
  return p ? { t: "place", c: p.dataset.c! } : null;
}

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
    const pinUnder = (e: PointerEvent) => (latest.current.pins ? pinAt(svg, e.clientX, e.clientY) : null);
    const gestures = new PanZoom(svg, C, {
      clampK: (k) => Math.max(C.vw / W, Math.min(60, k)),
      apply: applyCam,
      onDragStart: () => latest.current.onLeave?.(),
      onHover: (e) => {
        // a pin is on top of the place it stands in
        if (latest.current.pins) {
          const pin = pinUnder(e);
          latest.current.onPin?.(pin, false);
          if (pin) return latest.current.onHover?.(null, e);
        }
        latest.current.onHover?.(targetAt(svg, e.clientX, e.clientY), e);
      },
      onTap: (e) => {
        const pin = pinUnder(e);
        if (pin) latest.current.onPin?.(pin, true);
        else latest.current.onSelect?.(targetAt(svg, e.clientX, e.clientY));
      },
      onLeave: () => {
        latest.current.onLeave?.();
        latest.current.onPin?.(null, false);
      },
    });
    return () => gestures.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
