namespace GeographyGame.Client.World;

/// <summary>What the camera frames.</summary>
public static class AtlasBoxes {
  /// <summary>Bounding box of a deck's places, unwrapped across the date line.</summary>
  public static Box OfDeck(AtlasDeck deck) {
    var places = deck.Pts.Where(p => !AtlasData.IsLink(p.Key)).Select(p => p.Value).ToList();
    var (x0, y0, x1, y1) = MapMath.BoxOf(MapMath.UnwrapAround(places, places[0].Item1));
    return (x0 - 30, y0 - 40, x1 + 30, y1 + 40);
  }

  /// <summary>The place and its neighbours in the deck shown, for flying to a place.</summary>
  public static Box OfPlace(Atlas atlas, string code, string? deckId) {
    var (px, py) = atlas.DotPos(code);
    var box = atlas.MainBox(code)?.Box ?? (px - 20, py - 15, px + 20, py + 15);
    var (cx, cy) = ((box.Item1 + box.Item3) / 2, (box.Item2 + box.Item4) / 2);
    // pull in the neighbours, but not far-off centre points (Russia's, seen from Japan)
    var reach = Math.Max(250, 3 * Math.Max(box.Item3 - box.Item1, box.Item4 - box.Item2));
    foreach (var (x, y) in Neighbours(atlas, code, deckId, cx)) {
      if (Num.Hypot(x - cx, y - cy) > reach) continue;
      box = (Math.Min(box.Item1, x - 8), Math.Min(box.Item2, y - 8), Math.Max(box.Item3, x + 8), Math.Max(box.Item4, y + 8));
    }
    return box;
  }

  private static IReadOnlyList<Pt> Neighbours(Atlas atlas, string code, string? deckId, double around) {
    var decks = (atlas.Places.GetValueOrDefault(code)?.Decks ?? []).Select(x => x.D).Where(d => deckId is null || d.Id == deckId);
    var points = decks.SelectMany(d => d.Adj[code].Where(next => !AtlasData.IsLink(next) && d.Pts.ContainsKey(next)).Select(next => d.Pts[next]));
    return MapMath.UnwrapAround(points.ToList(), around);
  }
}
