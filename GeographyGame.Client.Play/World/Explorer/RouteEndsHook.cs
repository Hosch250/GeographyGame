namespace GeographyGame.Client.World.Explorer;

public sealed record RouteEndsInfo(string From, Action<string> SetFrom, string To, Action<string> SetTo);

public static class RouteEndsHook {
  /// <summary>The route finder's two place names; they start as the two places in the deck furthest apart.</summary>
  public static RouteEndsInfo UseRouteEnds(Atlas atlas, AtlasDeck? deck) {
    var (from, setFrom) = UseState("");
    var (to, setTo) = UseState("");
    UseEffect(() => {
      if (from != "" || to != "") return;
      var (a, b) = FurthestApart(deck ?? atlas.DeckById.GetValueOrDefault("Europe") ?? atlas.Decks[0]);
      setFrom(atlas.Places[a].Name);
      setTo(atlas.Places[b].Name);
    }, [atlas, deck, from, to]);
    return new(from, setFrom.Invoke, to, setTo.Invoke);
  }

  private static (string, string) FurthestApart(AtlasDeck deck) {
    var places = deck.Tiles.Select(t => t.C).Where(c => !AtlasData.IsLink(c)).ToList();
    var best = (places[0], places[^1]);
    double furthest = -1;
    foreach (var a in places) foreach (var b in places) {
      if (!deck.Pts.TryGetValue(a, out var pa) || !deck.Pts.TryGetValue(b, out var pb)) continue;
      var distance = Num.Hypot(pa.Item1 - pb.Item1, pa.Item2 - pb.Item2);
      if (distance > furthest) (furthest, best) = (distance, (a, b));
    }
    return best;
  }
}
