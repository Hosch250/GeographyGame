namespace GeographyGame.Client.Play.Board;

public static class RouteBorders {
  /// <summary>True when `a` and `b` are both placed and share a border.</summary>
  public static bool Borders(Tile? a, Tile? b) => (a is not null && b is not null && a.BordersISOs.Contains(b.Iso));
}
