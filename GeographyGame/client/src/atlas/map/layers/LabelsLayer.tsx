import { memo } from "react";
import type { Atlas } from "../../data";

/** Place names, shown by the camera once a place is wide enough on screen for its name. */
export const LabelsLayer = memo(function LabelsLayer({ atlas, deckId }: { atlas: Atlas; deckId: string | null }) {
  const ps = Object.values(atlas.places).filter((p) => p.decks.length && atlas.shapes[p.code] && (!deckId || p.decks.some((x) => x.d.id === deckId)));
  return (
    <g className="labels">
      {ps.map((p) => {
        const d = (deckId && p.decks.find((x) => x.d.id === deckId)?.d) || p.decks[0].d;
        const [x, y] = d.pts[p.code] ?? atlas.dotPos(p.code);
        const s = atlas.shapes[p.code];
        // shown by the camera once the place is wide enough on screen for its name (see zoomWork)
        return (
          <text key={p.code} x={x} y={y} data-w={s.box[2] - s.box[0]} data-n={p.name.length}>
            {p.name}
          </text>
        );
      })}
    </g>
  );
});
