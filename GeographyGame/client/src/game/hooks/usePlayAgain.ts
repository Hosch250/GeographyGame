import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gamesApi } from "../../api/games";
import type { GameMode } from "../../api/types";
import { useUser } from "../../user/userContext";

/** Starts a new game on the same deck and mode, private if this one was, and goes to its waiting room. */
export function usePlayAgain(tileSet: number, mode: GameMode, isPrivate = false) {
  const { me } = useUser();
  const navigate = useNavigate();
  const [starting, setStarting] = useState(false);

  const playAgain = useCallback(async () => {
    if (!me || starting) return;
    setStarting(true);
    try {
      const next = await gamesApi(me.userId).createGame(tileSet, mode, isPrivate);
      navigate(`/${next.id}`);
    } catch {
      // the deck may need a visa this player doesn't hold any more; the lobby says why
      navigate("/");
    } finally {
      setStarting(false);
    }
  }, [me, starting, tileSet, mode, isPrivate, navigate]);

  return { playAgain, starting };
}
