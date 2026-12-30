namespace GeographyGame.Client.Play.Hooks;

/// <summary>The in-game moves. `PutBack` is for trails and journeys only.</summary>
public sealed record GameActions(
  Func<DrawFrom, Task<Game?>> Draw, Func<int, Task<Game?>> Swap, Func<DrawFrom, Task<Game?>> Discard, Func<int, DrawFrom, Task<Game?>> PutBack);

public static class GameActionsHook {
  /// <summary>Errors surface through the game page's snackbar.</summary>
  public static GameActions UseGameActions() {
    var session = GameSessionHook.UseSession();
    var run = session.Run;
    var id = session.Game.Id;
    return UseMemo(() => new GameActions(
      Draw: from => run(api => api.DrawTile(id, from)),
      Swap: index => run(api => api.PlayTile(id, index)),
      Discard: to => run(api => api.DiscardTile(id, to)),
      PutBack: (index, to) => run(api => api.ReturnTile(id, index, to))), [id, run]);
  }
}
