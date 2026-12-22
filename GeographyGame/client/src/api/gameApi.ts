import { gamesApi } from "./games";
import { request } from "./http";
import { ActionType, type BotKind, type DiscardTo, type DrawFrom, type Game } from "./types";

/** Calls for the game page, bound to the current user. Adds the in-game actions to the lobby calls. */
export function gameApi(userId: string) {
  const act = (gameId: string, type: number, body: object = {}) =>
    request<Game>("POST", `api/games/${gameId}/act/${type}`, body);

  return {
    ...gamesApi(userId),
    getGame: (gameId: string) => request<Game>("GET", `api/games/${gameId}`),
    leaveGame: (gameId: string) => act(gameId, ActionType.PlayerLeave, { id: userId }),
    /** Host only, before the start: seat a bot. The server names it and, in a trip, picks its template. */
    addBot: (gameId: string, bot: BotKind) => act(gameId, ActionType.PlayerJoin, { id: userId, name: "", bot }),
    /** Host only, before the start: take a bot out of its seat. */
    removeBot: (gameId: string, botId: string) => act(gameId, ActionType.PlayerLeave, { id: botId }),
    changeName: (gameId: string, newName: string) => act(gameId, ActionType.ChangeName, { id: userId, newName }),
    startGame: (gameId: string) => act(gameId, ActionType.StartGame),
    chooseTemplate: (gameId: string, template: number) => act(gameId, ActionType.ChooseTemplate, { id: userId, template }),
    drawTile: (gameId: string, drawFrom: DrawFrom) => act(gameId, ActionType.DrawTile, { drawFrom }),
    playTile: (gameId: string, atIndex: number) => act(gameId, ActionType.PlayTile, { atIndex }),
    discardTile: (gameId: string, discardTo: DiscardTo) => act(gameId, ActionType.DiscardTile, { discardTo }),
    /** Route games: put the placed tile at `atIndex` back on a discard pile, in place of a draw. */
    returnTile: (gameId: string, atIndex: number, discardTo: DiscardTo) =>
      act(gameId, ActionType.ReturnTile, { atIndex, discardTo }),
  };
}

export type GameApi = ReturnType<typeof gameApi>;
