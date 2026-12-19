import { useEffect, useState } from "react";
import type { Atlas, Deck } from "../data";
import { isLink } from "./shared";

/** The route finder's two place names; they start as the two places in the deck furthest apart. */
export function useRouteEnds(atlas: Atlas, deck: Deck | null) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const deckId = deck?.id ?? null;
  useEffect(() => {
    if (from || to) return;
    const d = deck ?? atlas.deckById.Europe ?? atlas.decks[0];
    const ts = d.tiles.filter((t) => !isLink(t.c));
    let best: [string, string] = [ts[0].c, ts[ts.length - 1].c], bd = -1;
    for (const a of ts) for (const b of ts) {
      const pa = d.pts[a.c], pb = d.pts[b.c];
      if (!pa || !pb) continue;
      const dd = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]);
      if (dd > bd) { bd = dd; best = [a.c, b.c]; }
    }
    setFrom(atlas.places[best[0]].name); // eslint-disable-line react-hooks/set-state-in-effect
    setTo(atlas.places[best[1]].name);
  }, [deckId]); // eslint-disable-line react-hooks/exhaustive-deps
  return { from, setFrom, to, setTo };
}
