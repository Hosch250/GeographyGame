import { useCallback, useEffect, useMemo, useRef, type RefObject } from "react";
import type { SetURLSearchParams } from "react-router-dom";
import { findRoute, type Atlas, type Deck } from "../data";
import type { MapHandle, RoutePath } from "../MapView";
import type { Target } from "../target";
import type { Tab } from "./shared";

interface Nav {
  atlas: Atlas;
  deck: Deck | null;
  sel: Target | null;
  setPlace: (code: string | null) => void;
  setParams: SetURLSearchParams;
  mapRef: RefObject<MapHandle | null>;
  ends: { from: string; to: string };
  setTab: (t: Tab) => void;
  openPanel: () => void;
  setRoute: (r: RoutePath | { err: string } | null) => void;
}

/**
 * Where the atlas is looking: picking a place, link or deck (kept in the address), flying the map to it, and finding a
 * route between two places. A place outside the deck shown is followed to its deck.
 */
export function useAtlasNav({ atlas, deck, sel, setPlace, setParams, mapRef, ends, setTab, openPanel, setRoute }: Nav) {
  const deckId = deck?.id ?? null;

  const setUrl = useCallback(
    (next: { deck?: string | null; place?: string | null }) =>
      setParams(
        (cur) => {
          const u = new URLSearchParams(cur);
          for (const [k, v] of Object.entries(next)) {
            if (v === undefined) continue;
            if (v) u.set(k, v);
            else u.delete(k);
          }
          u.delete("tab");
          return u;
        },
        { replace: true },
      ),
    [setParams],
  );

  const names = useMemo(
    () => Object.values(atlas.places).filter((p) => p.decks.length).sort((a, b) => a.name.localeCompare(b.name)),
    [atlas],
  );
  const byName = (n: string) => {
    const s = n.trim().toLowerCase();
    return names.find((p) => p.name.toLowerCase() === s) ?? null;
  };

  const flyNext = useRef<boolean | "center">(true); // a place opened from the url flies there once the map is up
  const select = (t: Target | null, fly: boolean | "center" = true) => {
    setTab("place");
    if (t) openPanel();
    flyNext.current = fly;
    if (!t) return setPlace(null);
    if (t.t === "link") return setUrl({ deck: t.d, place: t.c });
    const p = atlas.places[t.c];
    if (deckId && !p.decks.some((x) => x.d.id === deckId) && p.decks.length) setUrl({ deck: p.decks[0].d.id, place: t.c });
    else setPlace(t.c);
  };

  // a deck picked at the top is fitted to the view; a found route is shown once its deck lands
  const shownDeck = useRef(deckId);
  const homeNext = useRef(false);
  const routeFly = useRef<RoutePath | null>(null);
  useEffect(() => {
    if (shownDeck.current === deckId) return;
    shownDeck.current = deckId;
    if (routeFly.current) {
      mapRef.current?.showRoute(routeFly.current);
      routeFly.current = null;
    } else if (homeNext.current) mapRef.current?.home();
    homeNext.current = false;
  }, [deckId, mapRef]);
  useEffect(() => {
    if (!flyNext.current || !sel) return;
    const how = flyNext.current;
    flyNext.current = false;
    if (how === "center") mapRef.current?.center(sel);
    else if (sel.t === "place") mapRef.current?.showPlace(sel.c);
    else mapRef.current?.showLink(sel.d, sel.c);
  }, [sel?.t, sel?.c]); // eslint-disable-line react-hooks/exhaustive-deps

  const setDeck = (id: string | null) => {
    setRoute(null);
    let nextPlace: string | null | undefined;
    if (sel?.t === "link" && sel.d !== id) nextPlace = null;
    if (sel?.t === "place" && id && !atlas.places[sel.c].decks.some((x) => x.d.id === id)) nextPlace = null;
    homeNext.current = true;
    setUrl({ deck: id, place: nextPlace });
  };

  const runRoute = (a = ends.from, b = ends.to) => {
    const A = byName(a), B = byName(b);
    const r = !A || !B ? { err: "Pick both places from the list." } : findRoute(atlas, A.code, B.code, deckId);
    setRoute(r);
    if (!("path" in r)) return;
    if (r.deck !== deckId) {
      // fitted once the deck change lands
      routeFly.current = r;
      setUrl({ deck: r.deck, place: null });
    } else {
      setPlace(null);
      mapRef.current?.showRoute(r);
    }
  };

  return { names, byName, select, setDeck, runRoute };
}
