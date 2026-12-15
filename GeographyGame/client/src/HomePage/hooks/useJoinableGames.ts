import { useCallback, useEffect, useRef, useState } from "react";
import type { GamesApi } from "../../api/games";
import type { JoinableGame } from "../../api/types";

const POLL_MS = 15_000;

/** Open games, newest activity first. Polls, and refetches when the window regains focus. */
export default function useJoinableGames(api: GamesApi | undefined) {
  const [games, setGames] = useState<JoinableGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    if (!api) return;
    const id = ++requestId.current;
    setLoading(true);
    try {
      const fetched = await api.getJoinableGames();
      if (id !== requestId.current) return; // a newer request superseded this one
      setGames([...fetched].sort((a, b) => b.lastActiveOn.getTime() - a.lastActiveOn.getTime()));
      setError(undefined);
    } catch (e) {
      if (id !== requestId.current) return;
      setError(e instanceof Error ? e.message : "Couldn't load open games");
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch of external data
    refresh();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, POLL_MS);
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    const latest = requestId;
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      latest.current++; // ignore responses that land after unmount
    };
  }, [api, refresh]);

  return { games, loading, error, refresh };
}
