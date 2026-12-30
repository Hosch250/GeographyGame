namespace GeographyGame.Client.Play.Hooks;

public static class TurnHook {
  private static readonly Dictionary<int, IReadOnlyList<Tile?>> EmptyRoutes = [];

  /// <summary>Everything a component needs to know about what the player may do right now.</summary>
  public static Turn UseTurn() {
    var session = GameSessionHook.UseSession();
    return UseMemo(() => new Turn(session.Game, session.Busy), [session.Game, session.Busy]);
  }

  internal static IReadOnlyList<Tile?> EmptyRoute(int length) =>
    EmptyRoutes.TryGetValue(length, out var route) ? route : EmptyRoutes[length] = new Tile?[length];

  /// <summary>Number of neighbouring stops in a route that share a border (9 means a full route).</summary>
  public static int CountLinks(IReadOnlyList<Tile?> route) =>
    Enumerable.Range(1, Math.Max(0, route.Count - 1)).Count(i => route[i - 1] is { } a && route[i] is { } b && a.BordersISOs.Contains(b.Iso));
}
