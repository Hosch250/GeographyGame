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
        // which name gets its spot first: the main landmass's width, so far-off islands (Portugal's Azores) don't put a
        // small place ahead of its neighbour
        const main = atlas.mainBox(p.code)?.box ?? s.box;
        // shown by the camera once the place is wide enough on screen for its name (see zoomWork)
        return (
          <text key={p.code} x={x} y={y} data-x={x} data-y={y} data-w={s.box[2] - s.box[0]} data-p={main[2] - main[0]} data-n={p.name.length}>
            {p.name}
          </text>
        );
      })}
    </g>
  );
});
