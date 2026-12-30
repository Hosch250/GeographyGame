namespace GeographyGame.Client.World;

/// <summary>Draws a deck's transport links: seas, rivers, roads, railways, cruises and flight hubs.</summary>
internal static class LinkShapes {
  /// <summary>`stops` are the places on the link that have a position.</summary>
  public static TGeo Build(DeckFileTiles tile, TransportGeo geo, IReadOnlyList<string> stops, IReadOnlyDictionary<string, Pt> positions) {
    List<Pt> points = [];
    string? path = null;
    Pt? anchor = null;
    IReadOnlyList<Pt>? cruise = null;
    if (geo.Area is { } area) {
      var ring = area.Select(MapMath.ProjLL).ToList();
      path = MapMath.SmoothPath(ring, true);
      anchor = geo.At is { } at ? MapMath.ProjLL(at) : MapMath.Centroid(ring);
      points.AddRange(ring);
    }
    if (geo.Lines is { } lines) {
      var drawn = lines.Select(line => line.Select(MapMath.ProjLL).ToList()).ToList();
      path = string.Concat(drawn.Select(line => MapMath.SmoothPath(line, false)));
      var longest = drawn.MaxBy(line => line.Count)!;
      anchor = longest[longest.Count / 2];
      points.AddRange(drawn.SelectMany(line => line));
    }
    if (geo.Hub is { } hub) {
      var centre = MapMath.ProjLL(hub);
      anchor = centre;
      points.AddRange([centre, .. MapMath.UnwrapAround(stops.Select(code => positions[code]).ToList(), centre.Item1)]);
    }
    if (geo.From is { } from) {
      cruise = Cruise(MapMath.ProjLL(from), stops.Where(code => code != geo.Skip).Select(code => positions[code]).ToList());
      anchor = cruise[0];
      points.AddRange(cruise);
    }
    if (anchor is null) {
      var places = stops.Select(code => positions[code]).ToList();
      anchor = places.Count > 0 ? MapMath.Centroid(MapMath.UnwrapAround(places, places[0].Item1)) : (MapMath.W / 2.0, 300);
      points.Add(anchor.Value);
    }
    var box = MapMath.BoxOf(MapMath.UnwrapAround(points, points[0].Item1));
    return new() { Kind = Themes.LinkKindOf(tile.N), D = path, Anchor = anchor.Value, Cruise = cruise, Box = box };
  }

  /// <summary>A cruise calls at each place in turn, always sailing to the nearest one not yet visited.</summary>
  private static List<Pt> Cruise(Pt from, List<Pt> left) {
    List<Pt> route = [from];
    while (left.Count > 0) {
      var here = route[^1];
      var next = left.MinBy(place => {
        var near = MapMath.UnwrapAround([place], here.Item1)[0];
        return Num.Hypot(near.Item1 - here.Item1, near.Item2 - here.Item2);
      });
      route.Add(MapMath.UnwrapAround([next], here.Item1)[0]);
      left.Remove(next);
    }
    return route;
  }
}
