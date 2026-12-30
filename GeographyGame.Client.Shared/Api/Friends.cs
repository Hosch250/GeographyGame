using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>Another player in the friends list: never their username or user id, only the friendship's handle.</summary>
public sealed record Friend(string Id, string Name, string Color, DateTimeOffset Since);

public sealed record FriendsView(IReadOnlyList<Friend> Friends, IReadOnlyList<Friend> Incoming, IReadOnlyList<Friend> Outgoing, string InviteCode);

public sealed record NewInvite(string InviteCode);

/// <summary>Where the player stands with another player (FriendContracts.cs). The server sends the name.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<FriendState>))]
public enum FriendState { None, Friends, Sent, Received, Self }

/// <summary>Whose friend link this is.</summary>
public sealed record FriendInvite(string Name, string Color, FriendState State, string? FriendId);

/// <summary>A signed-up player in a game the player was in.</summary>
public sealed record GameFriend(int Seat, string Name, FriendState State, string? FriendId);

public sealed record GameFriends(bool SignedUp, IReadOnlyList<GameFriend> Players);

public sealed record FriendResult(FriendState State, string? FriendId);

/// <summary>The signed-up player's friends; the session cookie says who that is. A guest gets a 403.</summary>
public static class FriendsApi {
  /// <summary>The address a friend link opens.</summary>
  public static string InviteUrl(string code) => $"{Window.Location.Origin}/invite/{code}";

  public static Task<FriendsView> List() => Http.Request<FriendsView>(HttpMethod.Get, "api/friends");

  /// <summary>A new friend link; the old one stops working.</summary>
  public static Task<NewInvite> NewInvite() => Http.Request<NewInvite>(HttpMethod.Post, "api/friends/invite", []);

  public static Task<FriendInvite> Invite(string code) => Http.Request<FriendInvite>(HttpMethod.Get, $"api/friends/invite/{Uri.EscapeDataString(code)}");

  public static Task<FriendResult> AskByInvite(string code) => Http.Request<FriendResult>(HttpMethod.Post, $"api/friends/invite/{Uri.EscapeDataString(code)}", []);

  public static Task<FriendResult> Accept(string id) => Http.Request<FriendResult>(HttpMethod.Post, $"api/friends/{Uri.EscapeDataString(id)}/accept", []);

  /// <summary>Removes a friend, declines their request, or takes back one sent.</summary>
  public static Task<FriendResult> Remove(string id) => Http.Request<FriendResult>(HttpMethod.Delete, $"api/friends/{Uri.EscapeDataString(id)}");

  public static Task<Account> Profile(string id) => Http.Request<Account>(HttpMethod.Get, $"api/friends/{Uri.EscapeDataString(id)}/profile");

  public static Task<GameFriends> InGame(string gameId) => Http.Request<GameFriends>(HttpMethod.Get, $"api/games/{Uri.EscapeDataString(gameId)}/friends");

  public static Task<FriendResult> AskFromGame(string gameId, int seat) =>
    Http.Request<FriendResult>(HttpMethod.Post, $"api/games/{Uri.EscapeDataString(gameId)}/friends/{seat}", []);
}
