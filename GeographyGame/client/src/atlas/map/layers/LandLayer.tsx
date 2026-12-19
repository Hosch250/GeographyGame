import { memo } from "react";
import type { Atlas } from "../../data";
import type { FillMode } from "../../MapView";
import { fillFor, fillStyle } from "../fills";

/** Every place's outline, and a dot for the places too small to see, filled for the mode. */
export const LandLayer = memo(function LandLayer({ atlas, deckId, mode, month, uid }: { atlas: Atlas; deckId: string | null; mode: FillMode; month: number; uid: string }) {
  return (
    <>
      <g className="land">
        {Object.entries(atlas.shapes).map(([c, s]) => {
          const f = fillFor(atlas, c, deckId, mode, month);
          return <path key={c} data-c={c} d={s.d} className={f.cls || undefined} style={fillStyle(f, uid)} />;
        })}
      </g>
      <g className="dots">
        {[...atlas.dots].map((c) => {
          const f = fillFor(atlas, c, deckId, mode, month);
          const [x, y] = atlas.dotPos(c);
          return <circle key={c} data-c={c} cx={x} cy={y} className={f.cls || undefined} style={fillStyle(f, uid)} />;
        })}
      </g>
    </>
  );
});
