namespace GeographyGame.Client.Home.Lobby;

public enum PendingKind { Create, Join, QuickJoin }

/// <summary>
/// The action that's running: creating has its deck, joining its game, and quick joining a deck when it was one deck's
/// button and not the lobby's.
/// </summary>
public sealed record PendingAction(PendingKind Kind, int? TileSet = null, string? GameId = null);

public sealed record LobbyActions(
  PendingAction? Pending, string? Error, Action DismissError, Func<int, GameMode, Task> Create, Func<string, int, Task> Join,
  Func<IReadOnlyList<JoinableGame>, IReadOnlyList<int>, GameMode, int?, Task> QuickJoin);

public static class LobbyActionsHook {
  private delegate Task RunLobbyAction(PendingAction action, Func<GamesApi, Me, Task<string>> work);

  /// <summary>Creating, joining and quick joining. Each ends in the game's page; only one runs at a time.</summary>
  public static LobbyActions UseLobbyActions(GamesApi? api, Me? me, Action onListStale) {
    var navigation = Routing.UseNavigation();
    var (pending, setPending) = UseState<PendingAction?>(null);
    var (error, setError) = UseState<string?>(null);

    var run = UseCallback<RunLobbyAction>(async (action, work) => {
      if (api is null || me is null || pending is not null) return;
      setPending(action);
      setError(null);
      try {
        navigation.To($"/{await work(api, me)}");
      } catch (Exception e) {
        setError(e.Message);
        onListStale();
      } finally {
        setPending(null);
      }
    }, [api, me, pending, navigation, onListStale]);

    return new(
      pending, error, UseCallback(() => setError(null), Deps.Once),
      Create: UseCallback((int tileSet, GameMode mode) => run(new(PendingKind.Create, tileSet), (games, _) => LobbyJoining.Create(games, tileSet, mode)), [run]),
      Join: UseCallback((string gameId, int tileSet) => run(new(PendingKind.Join, GameId: gameId), (games, player) => LobbyJoining.Join(games, player, gameId, tileSet)), [run]),
      QuickJoin: UseCallback((IReadOnlyList<JoinableGame> open, IReadOnlyList<int> createFrom, GameMode mode, int? deck) =>
        run(new(PendingKind.QuickJoin, deck), (games, player) => LobbyJoining.QuickJoin(games, player, open, createFrom, mode)), [run]));
  }
}
