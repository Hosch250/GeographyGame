import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTour, type TourDeckView } from "../../api/tour";
import { buildTour, type Tour } from "./model";

/** The Grand Tour tree with the player's stamps and visas. Refetches when the window regains focus. */
export default function useTour(userId: string | undefined) {
  const [views, setViews] = useState<TourDeckView[]>();
  const [error, setError] = useState<string>();
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    if (!userId) return;
    const id = ++requestId.current;
    try {
      const { decks } = await getTour(userId);
      if (id !== requestId.current) return;
      setViews(decks);
      setError(undefined);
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
