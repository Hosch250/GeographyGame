import { createContext, useContext } from "react";
import type { Game } from "../../api/types";
import type { ActivityEvent } from "../activity";
import type { GameSession } from "./useGameSession";

export type GameSessionValue = Pick<GameSession, "busy" | "run" | "log"> & { game: Game };

export const GameSessionContext = createContext<GameSessionValue | undefined>(undefined);

export function useGameSessionContext(): GameSessionValue {
  const value = useContext(GameSessionContext);
  if (!value) {
    throw new Error("useGameSessionContext must be used inside the game page");
  }
  return value;
}

export const useGame = (): Game => useGameSessionContext().game;
export const useActivity = (): ActivityEvent[] => useGameSessionContext().log;
