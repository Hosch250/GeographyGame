using System.Text.Json.Nodes;

namespace GeographyGame.Client.Api;

/// <summary>A pile to draw from or, but for the deck, to discard to. The server takes the name.</summary>
public enum DrawFrom { Deck, Discard1, Discard2, Discard3 }

/// <summary>Calls for the game page, bound to the current user. Adds the in-game actions to the lobby calls.</summary>
public sealed class GameApi(string userId) : GamesApi(userId) {
  public Task<Game> GetGame(string gameId) => Http.Request<Game>(HttpMethod.Get, $"api/games/{gameId}");

  public Task<Game> LeaveGame(string gameId) => Act(gameId, ActionType.PlayerLeave, new() { ["id"] = UserId });

  /// <summary>Host only, before the start: seat a bot. The server names it and, in a trip, picks its template.</summary>
  public Task<Game> AddBot(string gameId, BotKind bot) => Act(gameId, ActionType.PlayerJoin, new() { ["id"] = UserId, ["name"] = "", ["bot"] = (int)bot });

  /// <summary>Host only, before the start: take a bot out of its seat.</summary>
  public Task<Game> RemoveBot(string gameId, string botId) => Act(gameId, ActionType.PlayerLeave, new() { ["id"] = botId });

  /// <summary>
  /// Host only, before the start: take a person out of the waiting room. People's ids are never sent, so it names the
  /// seat and the name the host saw there; the server refuses it if the seats have changed. They can't join again.
  /// </summary>
  public Task<Game> RemovePlayer(string gameId, int seat, string name) =>
    Act(gameId, ActionType.PlayerLeave, new() { ["id"] = UserId, ["seat"] = seat, ["name"] = name });

  /// <summary>Host only, before the start: keep the game off the open games list, or put it back.</summary>
  public Task<Game> SetPrivate(string gameId, bool isPrivate) => Act(gameId, ActionType.SetPrivacy, new() { ["private"] = isPrivate });

  /// <summary>Host only, before the start, on a continent deck: turn goal cards on or off.</summary>
  public Task<Game> SetGoals(string gameId, bool on) => Act(gameId, ActionType.SetGoals, new() { ["on"] = on });

  /// <summary>Goal games: keep one of the three goals you were dealt. Once, before your first draw.</summary>
  public Task<Game> ChooseGoal(string gameId, string goal) => Act(gameId, ActionType.ChooseGoal, new() { ["goal"] = goal });

  public Task<Game> ChangeName(string gameId, string newName) => Act(gameId, ActionType.ChangeName, new() { ["id"] = UserId, ["newName"] = newName });

  public Task<Game> StartGame(string gameId) => Act(gameId, ActionType.StartGame);

  public Task<Game> ChooseTemplate(string gameId, int template) => Act(gameId, ActionType.ChooseTemplate, new() { ["id"] = UserId, ["template"] = template });

  public Task<Game> DrawTile(string gameId, DrawFrom drawFrom) => Act(gameId, ActionType.DrawTile, new() { ["drawFrom"] = drawFrom.ToString() });

  public Task<Game> PlayTile(string gameId, int atIndex) => Act(gameId, ActionType.PlayTile, new() { ["atIndex"] = atIndex });

  public Task<Game> DiscardTile(string gameId, DrawFrom discardTo) => Act(gameId, ActionType.DiscardTile, new() { ["discardTo"] = discardTo.ToString() });

  /// <summary>Route games: put the placed tile at `atIndex` back on a discard pile, in place of a draw.</summary>
  public Task<Game> ReturnTile(string gameId, int atIndex, DrawFrom discardTo) =>
    Act(gameId, ActionType.ReturnTile, new() { ["atIndex"] = atIndex, ["discardTo"] = discardTo.ToString() });
}
