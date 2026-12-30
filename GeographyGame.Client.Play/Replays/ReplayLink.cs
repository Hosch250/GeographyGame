namespace GeographyGame.Client.Replays;

/// <summary>The end of a replay's link, `#move=150&amp;view=all`: the move (1-based) and view it opens on.</summary>
public static class ReplayLink {
  public static (int At, int? View) Read(string hash, int frames, int seats) {
    var values = hash.TrimStart('#').Split('&').Select(part => part.Split('=', 2)).Where(part => part.Length == 2).DistinctBy(part => part[0]).ToDictionary(part => part[0], part => part[1]);
    int? Number(string name) => int.TryParse(values.GetValueOrDefault(name), out var number) ? number : null;
    return (
      At: Number("move") is >= 1 and var move ? Math.Min(move, frames) - 1 : frames - 1,
      View: Number("view") is >= 0 and var seat && seat < seats ? seat : null);
  }
}
