namespace GeographyGame.Client.Home.Lobby;

public sealed record OpenGames(IReadOnlyList<JoinableGame> Games, bool Loading, string? Error, Func<Task> Refresh);

public static class JoinableGamesHook {
  private const int PollMs = 15_000;

  /// <summary>How long the page keeps polling after the player last moved, tapped or typed.</summary>
  private const int IdleMs = 5 * 60_000;

  /// <summary>
  /// Open games, newest activity first. Polls while the player is there, and refetches when they come back. A tab left
  /// open stops asking: each call keeps the server from scaling to zero, and its free hours run out (infra/README.md).
  /// </summary>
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
      var lastActive = Window.Performance.Now();
      bool IsIdle() => Window.Performance.Now() - lastActive > IdleMs;
      void Active() {
        var wasIdle = IsIdle();
        lastActive = Window.Performance.Now();
        if (wasIdle) _ = refresh();
      }
      var stopPolling = Window.SetInterval(() => {
        if (Document.VisibilityState == "visible" && !IsIdle()) _ = refresh();
      }, PollMs);
      Action[] stopListening = [
        Window.Listen("focus", (IJsObject e) => {
          lastActive = Window.Performance.Now();
          _ = refresh();
        }),
        .. new[] { "pointermove", "pointerdown", "keydown", "wheel" }.Select(name => Window.Listen(name, (IJsObject e) => Active())),
      ];
      return () => {
        stopPolling();
        foreach (var stop in stopListening) stop();
        requestId.Current++; // ignore responses that land after unmount
      };
    }, [refresh]);

    return new(games, loading, error, refresh);
  }
}
