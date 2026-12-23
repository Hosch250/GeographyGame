import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";

const DELAY = 500;
const SLOP = 10;

/**
 * Press and hold to run `action` (opens a place's details on tiles too small for an ⓘ button). The click that
 * ends a long press is swallowed, so holding a tile never also plays it. Pass null to turn it off.
 */
export function useLongPress(action: (() => void) | null) {
  const timer = useRef<number | undefined>(undefined);
  const start = useRef<{ x: number; y: number } | null>(null);
  const fired = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!action) {
    return {};
  }

  const cancel = () => {
    window.clearTimeout(timer.current);
    start.current = null;
  };

  return {
    // any new press clears a long press whose release landed elsewhere (on the sheet it opened), so the next click,
    // the tile's own or its ⓘ's, isn't swallowed; capture, since the ⓘ stops its press from bubbling
    onPointerDownCapture: () => {
      fired.current = false;
    },
    onPointerDown: (e: PointerEvent) => {
      if (e.button !== 0) return;
      start.current = { x: e.clientX, y: e.clientY };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        fired.current = true;
        start.current = null;
        action();
      }, DELAY);
    },
    onPointerMove: (e: PointerEvent) => {
      if (start.current && Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > SLOP) cancel();
    },
    onPointerUp: cancel,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
    onClickCapture: (e: MouseEvent) => {
      if (fired.current) {
        fired.current = false;
        e.preventDefault();
        e.stopPropagation();
      }
    },
    // a long touch would otherwise open the browser's menu
    onContextMenu: (e: MouseEvent) => {
      if ((e.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse") e.preventDefault();
    },
  };
}
