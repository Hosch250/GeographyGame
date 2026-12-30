using System.Text.Json.Nodes;

namespace GeographyGame.Client.Api;

/// <summary>Calls for the lobby, bound to the current user. Endpoint shapes match the backend contract.</summary>
public class GamesApi(string userId) {
  protected string UserId { get; } = userId;

  public Task<IReadOnlyList<JoinableGame>> GetJoinableGames() => Http.Request<IReadOnlyList<JoinableGame>>(HttpMethod.Get, "api/games/joinable");

  /// <summary>
  /// A Grand Tour game needs a visa for the deck; the server refuses it otherwise. A private game isn't listed as open.
  /// Goal cards can only be on for a continent deck.
  /// </summary>
  public Task<Game> CreateGame(int tileSet, GameMode mode = GameMode.GrandTour, bool isPrivate = false, bool goals = false) {
    var query = string.Join("&", new[] { mode == GameMode.FreePlay ? $"mode={(int)mode}" : "", isPrivate ? "private=true" : "", goals ? "goals=true" : "" }.Where(x => x != ""));
    return Http.Request<Game>(HttpMethod.Post, $"api/games/create/{tileSet}{(query == "" ? "" : "?" + query)}", []);
  }

  /// <summary>`template` is required for a destination game (0-2), and must be left out of a continent game.</summary>
  public Task<Game> JoinGame(string gameId, string playerName, int? template = null) =>
    Act(gameId, ActionType.PlayerJoin, new() { ["id"] = UserId, ["name"] = playerName, ["template"] = template });

  protected static Task<Game> Act(string gameId, ActionType type, JsonObject? body = null) =>
    Http.Request<Game>(HttpMethod.Post, $"api/games/{gameId}/act/{(int)type}", body ?? []);
}
