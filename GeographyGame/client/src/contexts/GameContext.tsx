import { createContext, type ReactNode } from "react";
import type { JoinableGame, Game } from "../types/types";
import env from "../environment";
import { parseISO } from "date-fns";

export type gameContextType = {
  getJoinableGames(): Promise<JoinableGame[]>;
  getGame(gameId: string): Promise<Game>;
  createGame(gameType: number): Promise<Game>;
  joinGame(gameId: string, playerId: string, playerName: string): Promise<Game>;
  leaveGame(gameId: string, playerId: string): Promise<Game>;
  drawTile(
    gameId: string,
    drawFrom: "Deck" | "Discard1" | "Discard2" | "Discard3"
  ): Promise<Game>;
  playTile(gameId: string, atIndex: number): Promise<Game>;
  discardTile(
    gameId: string,
    discardTo: "Discard1" | "Discard2" | "Discard3"
  ): Promise<Game>;
  changeName(
    gameId: string,
    playerId: string,
    playerName: string
  ): Promise<Game>;
  startGame(gameId: string): Promise<Game>;
};

const notImplemented = () => {
  throw new Error("Not Implemented");
};

// eslint-disable-next-line react-refresh/only-export-components
export const gameContext = createContext<gameContextType>({
  getJoinableGames: notImplemented,
  getGame: notImplemented,
  createGame: notImplemented,
  joinGame: notImplemented,
  leaveGame: notImplemented,
  drawTile: notImplemented,
  playTile: notImplemented,
  discardTile: notImplemented,
  startGame: notImplemented,
  changeName: notImplemented,
});

export default function GameProvider({ children }: { children: ReactNode }) {
  const get = async <T,>(path: string) => {
    const response = await fetch(`${env.apiServer}/${path}`);

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    if (response.headers.get("Content-Type")?.startsWith("text/plain")) {
      return response.text() as T;
    }

    if (response.headers.get("Content-Type")?.startsWith("application/zip")) {
      return response.blob() as T;
    }

    return (await response.json()) as T;
  };

  const post = async <T,>(path: string, body: object) => {
    const headers: HeadersInit = {};

    if (!(body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${env.apiServer}/${path}`, {
      method: "POST",
      headers,
      body: body instanceof FormData ? body : JSON.stringify(body),
    });

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    return (await response.json()) as T;
  };

  const getJoinableGames = async () =>
    (
      await get<
        (Omit<JoinableGame, "lastActiveOn"> & {
          lastActiveOn: string;
        })[]
      >(`api/games/joinable`)
    ).map((game) => ({
      ...game,
      lastActiveOn: parseISO(game.lastActiveOn),
    }));

  const getGame = async (gameId: string) =>
    await get<Game>(`api/games/${gameId}`);

  const createGame = async (tileSet: number) =>
    await post<Game>(`api/games/create/${tileSet}`, {});

  const joinGame = async (
    gameId: string,
    playerId: string,
    playerName: string
  ) =>
    await post<Game>(`api/games/${gameId}/act/2`, {
      id: playerId,
      name: playerName,
    });

  const leaveGame = async (gameId: string, playerId: string) =>
    await post<Game>(`api/games/${gameId}/act/3`, { id: playerId });

  const drawTile = async (
    gameId: string,
    drawFrom: "Deck" | "Discard1" | "Discard2" | "Discard3"
  ) => await post<Game>(`api/games/${gameId}/act/4`, { drawFrom });

  const playTile = async (gameId: string, atIndex: number) =>
    await post<Game>(`api/games/${gameId}/act/5`, { atIndex });

  const discardTile = async (
    gameId: string,
    discardTo: "Discard1" | "Discard2" | "Discard3"
  ) => await post<Game>(`api/games/${gameId}/act/6`, { discardTo });

  const changeName = async (
    gameId: string,
    playerId: string,
    playerName: string
  ) =>
    await post<Game>(`api/games/${gameId}/act/8`, {
      id: playerId,
      newName: playerName,
    });

  const startGame = async (gameId: string) =>
    await post<Game>(`api/games/${gameId}/act/7`, {});

  return (
    <gameContext.Provider
      value={{
        getJoinableGames,
        getGame,
        createGame,
        joinGame,
        leaveGame,
        drawTile,
        playTile,
        discardTile,
        changeName,
        startGame,
      }}
    >
      {children}
    </gameContext.Provider>
  );
}
