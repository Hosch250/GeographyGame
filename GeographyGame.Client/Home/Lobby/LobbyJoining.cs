namespace GeographyGame.Client.Home.Lobby;

/// <summary>Getting a player into a game. Each returns the id of the game to go to.</summary>
public static class LobbyJoining {
  private const int QuickJoinAttempts = 3;
  private const string AlreadyInGame = "You are already in the game";

  public static async Task<string> Create(GamesApi api, int tileSet, GameMode mode) {
    try {
      return (await api.CreateGame(tileSet, mode)).Id;
    } catch (Exception e) {
      throw new InvalidOperationException($"Couldn't create a {Destinations.GameRegionFor(tileSet).Name} game: {e.Message}");
    }
  }

  /// <summary>A destination game is joined from its waiting room, after picking a template: go there without joining.</summary>
  public static async Task<string> Join(GamesApi api, Me me, string gameId, int tileSet) {
    if (Destinations.DestinationFor(tileSet) is not null) return gameId;
    try {
      return (await api.JoinGame(gameId, me.Name)).Id;
    } catch (ApiError e) when (e.Message == AlreadyInGame) {
      return gameId;
    } catch (ApiError e) when (IsStale(e)) {
      throw new InvalidOperationException("That game is no longer open. The list has been refreshed.");
    }
  }

  /// <summary>
  /// Join one of `open`: Grand Tour games first, then Free play, most recently active first; fall through on races;
  /// otherwise start a game of `mode` with a random deck of `createFrom`. The server only lists Grand Tour games the
  /// player has a visa for.
  /// </summary>
  public static async Task<string> QuickJoin(GamesApi api, Me me, IReadOnlyList<JoinableGame> open, IReadOnlyList<int> createFrom, GameMode mode) {
    foreach (var game in open.OrderBy(g => g.Mode).ThenByDescending(g => g.LastActiveOn).Take(QuickJoinAttempts)) {
      // joining a destination game needs a template, picked in its waiting room
      if (Destinations.DestinationFor(game.Region) is not null) return game.Id;
      try {
        return (await api.JoinGame(game.Id, me.Name)).Id;
      } catch (ApiError e) when (e.Message == AlreadyInGame) {
        // the list doesn't say which games we're already in; if this is one, go there
        return game.Id;
      } catch (ApiError e) when (IsStale(e)) { }
    }
    if (createFrom.Count == 0) throw new InvalidOperationException("There's no deck you can start a game on yet.");
    return (await api.CreateGame(createFrom[Random.Shared.Next(createFrom.Count)], mode)).Id;
  }

  /// <summary>The game filled up or started between listing and joining: try another.</summary>
  private static bool IsStale(ApiError e) =>
    e.Status == 404 || e.Message == "Player limit hit" || e.Message.Contains("already started", StringComparison.OrdinalIgnoreCase);
}
