import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTour, type TourDeckView } from "../../api/tour";
import { buildTour, type Tour } from "./model";

const storeKey = (userId: string) => `tour-${userId}`;

/** The tour as this browser last loaded it for the player, shown while the latest loads. */
function stored(userId: string | undefined): TourDeckView[] | undefined {
  if (!userId) return undefined;
  try {
    const raw = localStorage.getItem(storeKey(userId));
    const decks = raw ? (JSON.parse(raw) as unknown) : undefined;
    return Array.isArray(decks) ? (decks as TourDeckView[]) : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The Grand Tour tree with the player's stamps and visas. The tree this browser last saw shows at once while the
 * latest loads (the server checks visas whatever the page shows). Refetches when the window regains focus.
 */
export default function useTour(userId: string | undefined) {
  const [views, setViews] = useState<TourDeckView[] | undefined>(() => stored(userId));
  const [error, setError] = useState<string>();
  // another player in this browser, or the player id arriving: start from what was saved for them
  const [viewsFor, setViewsFor] = useState(userId);
  if (viewsFor !== userId) {
    setViewsFor(userId);
    setViews(stored(userId));
  }
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    if (!userId) return;
    const id = ++requestId.current;
    try {
      const { decks } = await getTour(userId);
      if (id !== requestId.current) return;
      setViews(decks);
      setError(undefined);
      try {
        localStorage.setItem(storeKey(userId), JSON.stringify(decks));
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

  const tour: Tour | undefined = useMemo(() => (views ? buildTour(views) : undefined), [views]);
  return { tour, error, refresh };
}
