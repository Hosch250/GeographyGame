import type { RefObject } from "react";
import type { MapHandle } from "../MapView";

/** Zoom in, zoom out, and fit the deck. */
export function ZoomControls({ map }: { map: RefObject<MapHandle | null> }) {
  return (
    <div className="glass zoom">
      <button type="button" title="Zoom in" onClick={() => map.current?.zoomBy(1.6)}>
        +
      </button>
      <button type="button" title="Zoom out" onClick={() => map.current?.zoomBy(1 / 1.6)}>
        −
      </button>
      <button type="button" title="Fit deck" onClick={() => map.current?.home()}>
        ⌂
      </button>
    </div>
  );
}
