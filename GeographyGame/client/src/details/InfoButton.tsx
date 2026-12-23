import { useRef, type MouseEvent, type PointerEvent } from "react";

/** How far the pointer may travel between press and release and still count as a tap. */
const SLOP = 12;

/**
 * The ⓘ in a tile's band corner. Its own button: it never plays, draws or discards the tile it sits on.
 *
 * The tile under it can move while it is pressed (the tile in hand floats, a playable tile lifts on hover), and a
 * release over another element would turn into a click on the tile. So the button captures the pointer when pressed
 * and opens on the release, wherever the button has moved to; the click that follows is skipped. A keyboard click
 * (no pointer) opens it as usual.
 */
export function InfoButton({ name, onOpen }: { name: string; onOpen: () => void }) {
  const press = useRef<{ id: number; x: number; y: number } | null>(null);

  return (
    <button
      type="button"
      className="pd-info"
      title={`${name} in the guidebook`}
      aria-label={`${name} in the guidebook`}
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        if (e.button !== 0) return;
        press.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }}
      onPointerUp={(e: PointerEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        const p = press.current;
        press.current = null;
        if (p && p.id === e.pointerId && Math.hypot(e.clientX - p.x, e.clientY - p.y) <= SLOP) {
          onOpen();
        }
      }}
      onPointerCancel={() => {
        press.current = null;
      }}
      onClick={(e: MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        // a pointer press already opened it on release; only a keyboard click (detail 0) opens it here
        if (e.detail === 0) onOpen();
      }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      i
    </button>
  );
}
