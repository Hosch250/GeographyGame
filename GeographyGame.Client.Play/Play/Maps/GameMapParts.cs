namespace GeographyGame.Client.Play.Maps;

internal static class GameMapParts {
  /// <summary>The points without far-off outliers (the Canary Islands, seen from Madrid), for framing: they're a pan away.</summary>
  public static IReadOnlyList<Pt> MainCluster(IReadOnlyList<Pt> points) {
    static double Middle(IEnumerable<double> values) => values.Order().ToList() is var sorted ? sorted[sorted.Count / 2] : 0;
    var (x, y) = (Middle(points.Select(p => p.Item1)), Middle(points.Select(p => p.Item2)));
    double Distance(Pt p) => Num.Hypot(p.Item1 - x, p.Item2 - y);
    var reach = 3 * Math.Max(Middle(points.Select(Distance)), 1);
    return points.Where(p => Distance(p) <= reach).ToList() is { Count: > 0 } near ? near : points;
  }

  /// <summary>The place or link a code names, if it's in the atlas (a link only in this deck).</summary>
  public static Target? TargetIn(Atlas atlas, AtlasDeck? deck, string? code) {
    if (string.IsNullOrEmpty(code)) return null;
    if (AtlasData.IsLink(code)) return deck?.Tile.ContainsKey(code) == true ? new(code, deck.Id) : null;
    return atlas.Places.ContainsKey(code) ? new(code) : null;
  }

  public static PinSpot OnTheAtlas(PlacePin pin) {
    var (x, y) = MapMath.ProjLL((pin.Lon, pin.Lat));
    return new(pin.Code, pin.Name, pin.Icon, x, y);
  }

  /// <summary>A seat for each of an empire's provinces.</summary>
  public static IReadOnlyList<PlacePin> PinsOf(EmpireData empire) =>
    empire.Provinces.Select(province => new PlacePin(province.Key, province.Value.Item1, "", Lat: province.Value.Item4, Lon: province.Value.Item3)).ToList();

  /// <summary>Hovering a pin lights its tiles; clicking one opens its details.</summary>
  public static Action<string?, bool> UsePinHandler(Action<string?> setPlace, Action<string?> setHoverIso) {
    // a pin hover sets the shared hover only when it changes, so moving over the map doesn't clear a tile's
    var lastPin = UseRef<string?>(null);
    return UseCallback((string? code, bool select) => {
      if (select) {
        if (code is not null) setPlace(code);
        return;
      }
      if (code == lastPin.Current) return;
      lastPin.Current = code;
      setHoverIso(code);
    }, [setPlace, setHoverIso]);
  }
}
