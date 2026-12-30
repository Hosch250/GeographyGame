namespace GeographyGame.Client.Friends;

public sealed record FriendsState(FriendsView? Friends, string? Error, Func<Task> Reload);

public static class FriendsHook {
  /// <summary>
  /// The signed-up player's friends, requests and friend link, loaded once the player is known to have signed up:
  /// the account page counts the requests on its Friends tab before the tab is opened.
  /// </summary>
  public static FriendsState UseFriends(bool signedUp) {
    var (friends, setFriends) = UseState<FriendsView?>(null);
    var (error, setError) = UseState<string?>(null);

    var reload = UseCallback(async () => {
      try {
        setFriends(await FriendsApi.List());
        setError(null);
      } catch (Exception e) {
        setError(e.Message);
      }
    }, Deps.Once);

    UseEffect(() => {
      if (signedUp) _ = reload();
    }, [signedUp, reload]);

    return new(friends, error, reload);
  }
}
