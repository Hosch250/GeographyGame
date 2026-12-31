using System.Text.Json.Nodes;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>How a game on the account page stands for the player. The server sends the name.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<GameResult>))]
public enum GameResult { Waiting, Playing, Won, Lost, Left }

/// <summary>
/// A game on the account page. `Turns` counts the tiles the player drew. Only Grand Tour games count towards the stats
/// and stamps.
/// </summary>
public sealed record AccountGame(string Id, int TileSet, GameResult Result, int Players, int Turns, DateTimeOffset LastActiveOn, GameMode Mode);

/// <summary>Finished Grand Tour games and wins on one deck.</summary>
public sealed record AccountStamp(int TileSet, int Played, int Won);

/// <summary>
/// An account, the player's own or a friend's. `Username` is null for a guest who hasn't signed up. `Played` and `Won`
/// count finished Grand Tour games, which also earn the stamps and the achievements.
/// </summary>
public sealed record Account(
  string Name, string Color, DateTimeOffset Since, string? Username, int Played, int Won,
  IReadOnlyList<AccountStamp> Stamps, IReadOnlyList<AccountGame> Games, PlayerAchievements Achievements);

public sealed record ProfileSaved(string Name, string Color);

/// <summary>The player's account, shared by the components that show it.</summary>
public static class AccountData {
  public static readonly Query<Account> Current = new(AccountApi.Get);
}

/// <summary>The signed-in player's account calls; the session cookie says who that is.</summary>
public static class AccountApi {
  /// <summary>The colours the server accepts, as in AccountEndpoints.Colors; the first is the default.</summary>
  public static readonly IReadOnlyList<string> Colors = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];

  public static Task<Account> Get() => Http.Request<Account>(HttpMethod.Get, "api/account");

  /// <summary>Changes what isn't null.</summary>
  public static Task<ProfileSaved> SaveProfile(string? name = null, string? color = null) {
    var body = new JsonObject();
    if (name is not null) body["name"] = name;
    if (color is not null) body["color"] = color;
    return Http.Request<ProfileSaved>(HttpMethod.Post, "api/account/profile", body);
  }

  /// <summary>Gives the account a name it missed. If it can't, the account page tries again the next time it opens.</summary>
  public static async Task TrySaveName(string name) {
    try {
      await SaveProfile(name);
    } catch (Exception) { }
  }

  /// <summary>Puts a username and password on the guest this browser plays as, keeping its games.</summary>
  public static Task<Me> Register(string username, string password) =>
    Http.Request<Me>(HttpMethod.Post, "api/account/register", new() { ["username"] = username, ["password"] = password });

  /// <summary>The account those details open; this browser then plays as it.</summary>
  public static Task<Me> Login(string username, string password) =>
    Http.Request<Me>(HttpMethod.Post, "api/account/login", new() { ["username"] = username, ["password"] = password });

  /// <summary>Ends this browser's session: it starts over as a new guest.</summary>
  public static Task Logout() => Http.Send(HttpMethod.Post, "api/account/logout", []);

  public static Task ChangePassword(string current, string password) =>
    Http.Send(HttpMethod.Post, "api/account/password", new() { ["current"] = current, ["password"] = password });
}
