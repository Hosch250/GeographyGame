import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTour, type TourDeckView } from "../../api/tour";
import { buildTour, type Era, type Tour } from "./model";

type Trees = { decks: TourDeckView[]; then: TourDeckView[] };

const storeKey = (userId: string, era: Era) => (era === "now" ? `tour-${userId}` : `tour-then-${userId}`);

/** The trees as this browser last loaded them for the player, shown while the latest load. */
function stored(userId: string | undefined): Trees | undefined {
  const decks = storedTree(userId, "now");
  return decks ? { decks, then: storedTree(userId, "then") ?? [] } : undefined;
}

function storedTree(userId: string | undefined, era: Era): TourDeckView[] | undefined {
  if (!userId) return undefined;
  try {
    const raw = localStorage.getItem(storeKey(userId, era));
    const decks = raw ? (JSON.parse(raw) as unknown) : undefined;
    return Array.isArray(decks) ? (decks as TourDeckView[]) : undefined;
  } catch {
    return undefined;
  }
}

let starter: Promise<Trees | undefined> | undefined;

/**
 * The trees as a new player sees them, no stamps and only the continents' visas: public/tour-tree.json, the API's own
 * answer when the client was built (GeographyGame.Tests' StaticFileTests keeps it so). Loaded once, for a first visit.
 */
function loadStarter() {
  return (starter ??= fetch("/tour-tree.json")
    .then((r) => (r.ok ? (r.json() as Promise<Partial<Trees>>) : undefined))
    .then((t) => (Array.isArray(t?.decks) ? { decks: t.decks, then: Array.isArray(t.then) ? t.then : [] } : undefined))
    .catch(() => undefined));
}

/**
 * The Grand Tour's two trees, today's and the past's, with the player's stamps and visas. The trees this browser last
 * saw show at once while the latest load (the server checks visas whatever the page shows); on a first visit, the trees
 * a new player sees, before the player is even known. Refetches when the window regains focus.
 */
export default function useTour(userId: string | undefined) {
  const [views, setViews] = useState<Trees | undefined>(() => stored(userId));
  const [error, setError] = useState<string>();
  // another player in this browser, or the player id arriving: start from what was saved for them
  const [viewsFor, setViewsFor] = useState(userId);
  if (viewsFor !== userId) {
    setViewsFor(userId);
    setViews(stored(userId));
  }
  const requestId = useRef(0);

  // nothing stored: draw the new player's trees until the player's own arrive, never over them
  const empty = views === undefined;
  useEffect(() => {
    if (!empty) return;
    let live = true;
    loadStarter().then((trees) => live && trees && setViews((v) => v ?? trees));
    return () => {
      live = false;
    };
  }, [empty, viewsFor]);

  const refresh = useCallback(async () => {
    if (!userId) return;
    const id = ++requestId.current;
    try {
      const { decks, then = [] } = await getTour();
      if (id !== requestId.current) return;
      setViews({ decks, then });
      setError(undefined);
      try {
        localStorage.setItem(storeKey(userId, "now"), JSON.stringify(decks));
        localStorage.setItem(storeKey(userId, "then"), JSON.stringify(then));
      } catch {
        // storage full or blocked: the tree just loads fresh next time
      }
    } catch (e) {
      if (id !== requestId.current) return;
      setError(e instanceof Error ? e.message : "Couldn't load the Grand Tour");
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch of external data
    refresh();
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    const latest = requestId;
    return () => {
      window.removeEventListener("focus", onFocus);
      latest.current++;
    };
  }, [userId, refresh]);

  const tour: Tour | undefined = useMemo(() => (views ? buildTour(views.decks) : undefined), [views]);
  // the past's tree, or undefined until a server that has one answers
  const thenTour: Tour | undefined = useMemo(() => (views?.then.length ? buildTour(views.then, "then") : undefined), [views]);
  return { tour, thenTour, error, refresh };
}
