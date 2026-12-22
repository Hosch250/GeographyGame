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
    /**
     * Host only, before the start: take a person out of the waiting room. People's ids are never sent, so it names the
     * seat and the name the host saw there; the server refuses it if the seats have changed. They can't join again.
     */
    removePlayer: (gameId: string, seat: number, name: string) =>
      act(gameId, ActionType.PlayerLeave, { id: userId, seat, name }),
    /** Host only, before the start: keep the game off the open games list, or put it back. */
    setPrivate: (gameId: string, isPrivate: boolean) => act(gameId, ActionType.SetPrivacy, { private: isPrivate }),
    /** Host only, before the start, on a continent deck: turn goal cards on or off. */
    setGoals: (gameId: string, on: boolean) => act(gameId, ActionType.SetGoals, { on }),
    /** Goal games: keep one of the three goals you were dealt. Once, before your first draw. */
    chooseGoal: (gameId: string, goal: string) => act(gameId, ActionType.ChooseGoal, { goal }),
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
