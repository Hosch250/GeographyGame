import { request } from "./http";
import { GameMode, type Game, type JoinableGame } from "./types";

const ActionTypes = {
  PlayerJoin: 2,
} as const;

/** The server sends UTC timestamps without an offset; without a "Z" the browser would read them as local time. */
const parseUtc = (value: string) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`);

/** Calls for the lobby, bound to the current user. Endpoint shapes match the backend contract. */
export function gamesApi(userId: string) {
  return {
    async getJoinableGames(): Promise<JoinableGame[]> {
      const games = await request<(Omit<JoinableGame, "lastActiveOn"> & { lastActiveOn: string })[]>(
        "GET",
        "api/games/joinable",
      );
      return games.map((game) => ({ ...game, lastActiveOn: parseUtc(game.lastActiveOn) }));
    },

    /**
     * A Grand Tour game needs a visa for the deck; the server refuses it otherwise. A private game isn't listed as open.
     * Goal cards can only be on for a continent deck.
     */
    createGame: (tileSet: number, mode: GameMode = GameMode.GrandTour, isPrivate = false, goals = false) => {
      const query = [mode === GameMode.FreePlay ? `mode=${mode}` : "", isPrivate ? "private=true" : "", goals ? "goals=true" : ""]
        .filter(Boolean)
        .join("&");
      return request<Game>("POST", `api/games/create/${tileSet}${query ? `?${query}` : ""}`, {});
    },

    /** `template` is required for a destination game (0-2), and must be left out of a continent game. */
    joinGame: (gameId: string, playerName: string, template?: number) =>
      request<Game>("POST", `api/games/${gameId}/act/${ActionTypes.PlayerJoin}`, {
        id: userId,
        name: playerName,
        template: template ?? null,
      }),
  };
}

export type GamesApi = ReturnType<typeof gamesApi>;
