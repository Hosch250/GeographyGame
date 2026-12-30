namespace GeographyGame.Client.Home.Lobby;

public sealed record OpenGames(IReadOnlyList<JoinableGame> Games, bool Loading, string? Error, Func<Task> Refresh);

public static class JoinableGamesHook {
  private const int PollMs = 15_000;

  /// <summary>Open games, newest activity first. Polls, and refetches when the window regains focus.</summary>
  public static OpenGames UseJoinableGames(GamesApi? api) {
    var (games, setGames) = UseState<IReadOnlyList<JoinableGame>>([]);
    var (loading, setLoading) = UseState(true);
    var (error, setError) = UseState<string?>(null);
    var requestId = UseRef(0);

    var refresh = UseCallback(async () => {
      if (api is null) return;
      var id = ++requestId.Current;
      setLoading(true);
      try {
        var fetched = await api.GetJoinableGames();
        if (id != requestId.Current) return; // a newer request superseded this one
        setGames(fetched.OrderByDescending(game => game.LastActiveOn).ToList());
        setError(null);
      } catch (Exception e) {
        if (id == requestId.Current) setError(e.Message);
      } finally {
        if (id == requestId.Current) setLoading(false);
      }
    }, [api]);

    UseEffect(() => {
      _ = refresh();
      var stopPolling = Window.SetInterval(() => {
        if (Document.VisibilityState == "visible") _ = refresh();
      }, PollMs);
      var stopListening = Window.Listen("focus", (IJsObject e) => { _ = refresh(); });
      return () => {
        stopPolling();
        stopListening();
        requestId.Current++; // ignore responses that land after unmount
      };
    }, [refresh]);

    return new(games, loading, error, refresh);
  }
}
