using System.Text.Json.Serialization;

namespace GeographyGame;

/// <summary>Where the player stands with another player.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<FriendState>))]
public enum FriendState
{
    None,
    Friends,
    /// <summary>The player asked; the other hasn't answered.</summary>
    Sent,
    /// <summary>The other player asked; the player hasn't answered.</summary>
    Received,
    /// <summary>It's the player themself.</summary>
    Self,
}

/// <summary>
/// Another player as the friends list shows them: their name and colour, never their username or user id. The id is
/// the friendship's own handle: the other player's id in short form, which only this player's endpoints accept.
/// </summary>
/// <param name="Since">When they became friends, or when the request was sent.</param>
public record FriendView(string Id, string Name, string Color, DateTime Since);

/// <param name="InviteCode">The player's friend link's code: /invite/&lt;code&gt;.</param>
public record FriendsView(FriendView[] Friends, FriendView[] Incoming, FriendView[] Outgoing, string InviteCode);

/// <summary>Whose friend link this is, for the page it opens.</summary>
public record FriendInvite(string Name, string Color, FriendState State, string? FriendId);

/// <summary>A signed-up player in a game the player was in, who could be their friend.</summary>
public record GameFriend(int Seat, string Name, FriendState State, string? FriendId);

/// <param name="SignedUp">Whether the player has signed up; a guest can't add friends.</param>
public record GameFriends(bool SignedUp, GameFriend[] Players);

/// <param name="FriendId">The other player's id in the friends list, once they're friends or asked.</param>
public record FriendResult(FriendState State, string? FriendId);
