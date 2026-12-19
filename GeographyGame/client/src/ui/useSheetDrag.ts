import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/** Moving the pointer this far turns a tap on the handle into a drag. */
const DRAG_START = 6;
/** A drag shorter than this snaps back to where it started. */
const SNAP = 48;

/**
 * Swallows the click the browser sends when a drag ends: the pointer is often over the scrim by then, and that click
 * would close the sheet. If no click comes, the listener goes once this input has been handled.
 */
function swallowNextClick() {
  const stop = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };
  window.addEventListener("click", stop, { capture: true, once: true });
  setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0);
}

/**
 * A phone bottom sheet's grab handle. `stops` are the sheet's resting heights, lowest first; dragging the handle moves
 * the sheet with the pointer (`offset`, in px, up is positive) and letting go moves it one stop up or down, or more for
 * a long drag. A tap, Enter or Space calls `onTap`. Spread `handle` on the handle element.
 */
export function useSheetDrag<S extends string>({
  stops,
  stop,
  onStop,
  onTap,
  label,
}: {
  stops: readonly S[];
  stop: S;
  onStop(stop: S): void;
  onTap(): void;
  label: string;
}) {
  const [offset, setOffset] = useState<number | null>(null);
  const startY = useRef<number | null>(null);

  const release = () => {
    startY.current = null;
    setOffset(null);
  };

  const finish = () => {
    if (startY.current === null) return;
    if (offset === null) {
      onTap();
    } else {
      swallowNextClick();
      if (Math.abs(offset) >= SNAP) {
        const steps = Math.max(1, Math.round(Math.abs(offset) / (window.innerHeight / 4)));
        const at = stops.indexOf(stop) + Math.sign(offset) * steps;
        onStop(stops[Math.min(stops.length - 1, Math.max(0, at))]);
      }
    }
    release();
  };

  const handle = {
    role: "button",
    tabIndex: 0,
    "aria-label": label,
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      startY.current = e.clientY;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (startY.current === null) return;
      const up = startY.current - e.clientY;
      if (offset !== null || Math.abs(up) > DRAG_START) setOffset(up);
    },
    onPointerUp: finish,
    // the browser can drop the capture without a pointerup: settle a drag there too (after a pointerup it does nothing)
    onLostPointerCapture: () => (offset === null ? release() : finish()),
    onPointerCancel: release,
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onTap();
      }
    },
  };

  return { offset: offset ?? 0, dragging: offset !== null, handle };
}

/** A sheet's height while dragging: its resting height plus the drag, kept between nothing and its container. */
export const draggedHeight = (resting: string, offset: number) => `clamp(0px, calc(${resting} + ${offset}px), 100%)`;
