namespace GeographyGame.Client.Play.Hooks;

/// <summary>The game page's state: `Game` is null while it loads or when it can't.</summary>
public sealed record GameSession(
  Game? Game, IReadOnlyList<ActivityEvent> Log, ApiError? LoadError, string? ActionError, Action ClearActionError, bool Busy, RunAction Run);

public static class GameSessionHook {
  /// <summary>The game page's session. Only for components inside that page.</summary>
  public static GameSessionValue UseSession() => GameSessionContext.Use() ?? throw new InvalidOperationException("This part only works inside the game page.");

  public static Game UseGame() => GameSessionHook.UseSession().Game;

  public static IReadOnlyList<ActivityEvent> UseActivity() => GameSessionHook.UseSession().Log;

  /// <summary>
  /// Loads a game, keeps it current through the SignalR "UpdateGame" notification, and runs player actions.
  /// Responses are numbered so a slow, older response never overwrites a newer snapshot.
  /// </summary>
  public static GameSession UseGameSession(string gameId) {
    var userId = UserHook.UseUser().Me?.UserId;
    var api = UseMemo(() => userId is null ? null : new GameApi(userId), [userId]);
    var (game, setGame) = UseState<Game?>(null);
    var (loadError, setLoadError) = UseState<ApiError?>(null);
    var issued = UseRef(0);
    var applied = UseRef(0);

    var track = UseCallback(async (Task<Game> request) => {
      var ticket = ++issued.Current;
      var result = await request;
      if (ticket > applied.Current) {
        applied.Current = ticket;
        setGame(result);
      }
      return result;
    }, Deps.Once);

    var refresh = UseCallback(async () => {
      if (api is null) return;
      try {
        await track(api.GetGame(gameId));
        setLoadError(null);
      } catch (ApiError error) {
        setLoadError(error);
      } catch (Exception error) {
        Console.Error.WriteLine(error.Message);
      }
    }, [api, gameId, track]);

    // on mount and whenever the game or the player changes
    UseEffect(() => { _ = refresh(); }, [refresh]);
    LiveGameHook.UseLiveGame(gameId, refresh);

    var (run, busy, actionError, clearActionError) = UseRunAction(api, track, refresh);
    // the server sends the activity with every snapshot, filtered for this player
    var log = UseMemo<IReadOnlyList<ActivityEvent>>(() => game is null ? [] : ActivityText.DescribeActivity(game), [game]);
    return new(game, log, loadError, actionError, clearActionError, busy, run);
  }

  /// <summary>Rule errors are shown to the player, and a 409 race refetches the game.</summary>
  private static (RunAction run, bool busy, string? error, Action clearError) UseRunAction(GameApi? api, Func<Task<Game>, Task<Game>> track, Func<Task> refresh) {
    var (error, setError) = UseState<string?>(null);
    var (busy, setBusy) = UseState(false);

    RunAction run = UseCallback<RunAction>(async action => {
      if (api is null || busy) return null;
      setBusy(true);
      try {
        return await track(action(api));
      } catch (ApiError failed) {
        setError(failed.Message);
        if (failed.Status == 409) _ = refresh();
      } catch (Exception) {
        setError("Could not reach the server. Check your connection and try again.");
      } finally {
        setBusy(false);
      }
      return null;
    }, [api, busy, track, refresh]);

    return (run, busy, error, UseCallback(() => setError(null), Deps.Once));
  }
}
