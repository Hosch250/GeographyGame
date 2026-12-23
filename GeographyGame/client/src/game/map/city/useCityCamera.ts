import { useLayoutEffect, useRef, type RefObject } from "react";
import { pinAt } from "../../../atlas/Pins";
import { flyCam, PanZoom } from "../../../ui/panZoom";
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
    const fly = (b: Box, instant: boolean) =>
      flyCam(svg, C, { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, k: fitK(b, Math.min(40, C.vw / 12)) }, apply, instant);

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

    const gestures = new PanZoom(svg, C, {
      clampK: (k) => Math.max(minK(), Math.min(C.homeK * 60, k)),
      apply,
      onDragStart: () => onPinRef.current(null, false),
      onHover: (e) => onPinRef.current(pinAt(svg, e.clientX, e.clientY), false),
      onTap: (e) => {
        const pin = pinAt(svg, e.clientX, e.clientY);
        if (pin) onPinRef.current(pin, true);
      },
      onLeave: () => onPinRef.current(null, false),
    });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(C.anim);
      gestures.dispose();
    };
  }, [map, svgRef, camRef]);
}
