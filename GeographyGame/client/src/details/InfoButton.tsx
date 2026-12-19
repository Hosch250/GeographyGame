import type { MouseEvent, PointerEvent } from "react";

const stop = (e: MouseEvent | PointerEvent) => e.stopPropagation();

/** The ⓘ in a tile's band corner. Its own button: it never plays, draws or discards the tile it sits on. */
export function InfoButton({ name, onOpen }: { name: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      className="pd-info"
      title={`${name} in the guidebook`}
      aria-label={`${name} in the guidebook`}
      onPointerDown={stop}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onOpen();
      }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      i
    </button>
  );
}
