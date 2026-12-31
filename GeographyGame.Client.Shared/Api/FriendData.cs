namespace GeographyGame.Client.Api;

/// <summary>The player's friends, shared by the components that show them, and the changes to them, which show at once.</summary>
public static class FriendData {
  public static readonly Query<FriendsView> List = new(FriendsApi.List);

  public static readonly Query<Guid, Account> Profile = new(FriendsApi.Profile);

  /// <summary>Whose friend link a code is, and where the player stands with them.</summary>
  public static readonly Query<string, FriendInvite> Invite = new(FriendsApi.Invite);

  /// <summary>The signed-up players of a game, by its id. It fails for a game the player wasn't in.</summary>
  public static readonly Query<string, GameFriends> InGame = new(FriendsApi.InGame);

  public static async Task Accept(Friend friend) {
    await List.UpdateAsync(
      view => view with {
        Incoming = Without(view.Incoming, friend),
        // in the server's order
        Friends = [.. view.Friends.Append(friend with { Since = DateTimeOffset.Now }).OrderBy(f => f.Name, StringComparer.CurrentCultureIgnoreCase)],
      },
      () => FriendsApi.Accept(friend.Id));
    StandingChanged();
  }

  /// <summary>Removes a friend, declines their request, or takes back one sent.</summary>
  public static async Task Remove(Friend friend) {
    await List.UpdateAsync(
      view => view with {
        Friends = Without(view.Friends, friend),
        Incoming = Without(view.Incoming, friend),
        Outgoing = Without(view.Outgoing, friend),
      },
      () => FriendsApi.Remove(friend.Id));
    StandingChanged();
  }

  /// <summary>Replaces the friend link. Only the server can make one, so there's nothing left to save when it shows.</summary>
  public static async Task RenewInvite() {
    var made = await FriendsApi.NewInvite();
    await List.UpdateAsync(view => view with { InviteCode = made.InviteCode }, () => Task.CompletedTask);
  }

  /// <summary>Asks the owner of a friend link to be friends, or accepts their request.</summary>
  public static async Task AskByInvite(string code) {
    await Invite.UpdateAsync(code, invite => invite with { State = Asked(invite.State) }, () => FriendsApi.AskByInvite(code));
    List.Invalidate();
  }

  /// <summary>Asks a player of a game to be friends, or accepts their request.</summary>
  public static async Task AskFromGame(string gameId, int seat) {
    await InGame.UpdateAsync(
      gameId,
      game => game with { Players = [.. game.Players.Select(p => p.Seat == seat ? p with { State = Asked(p.State) } : p)] },
      () => FriendsApi.AskFromGame(gameId, seat));
    List.Invalidate();
  }

  /// <summary>Where the player stands with someone after asking them.</summary>
  public static FriendState Asked(FriendState before) => before == FriendState.Received ? FriendState.Friends : FriendState.Sent;

  /// <summary>What was loaded about someone may not hold any more: a removed friend's passport is closed to the player.</summary>
  private static void StandingChanged() {
    Profile.Invalidate();
    Invite.Invalidate();
    InGame.Invalidate();
  }

  private static IReadOnlyList<Friend> Without(IReadOnlyList<Friend> friends, Friend gone) => [.. friends.Where(f => f.Id != gone.Id)];
}
