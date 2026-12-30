namespace GeographyGame.Client.Play.Geography;

/// <summary>A spot on a locator map, as a circle.</summary>
public sealed record LocatorSpot(double X, double Y, double R);

/// <summary>A part of a locator map, in its projected units.</summary>
public sealed record MapFrame(double X, double Y, double W, double H) {
  public double Size => Math.Max(W, H);
}

/// <summary>A sea or ocean tile's outline; `Over` means draw it over the land instead of masking it with the land.</summary>
public sealed record LocatorWater(string Path, bool Over);

public sealed record LocatorShape {
  public required string Path { get; init; }
  public required double Stroke { get; init; }
  /// <summary>The place itself, or null for a transport link.</summary>
  public LocatorSpot? Pin { get; init; }
  /// <summary>Every place a transport link reaches.</summary>
  public required IReadOnlyList<LocatorSpot> Dots { get; init; }
  public LocatorWater? Water { get; init; }
  public required MapFrame View { get; init; }
}

/// <summary>The small maps that show where a tile's place is.</summary>
public static class Locators {
  private static readonly Dictionary<int, Projection?> Projections = [];

  /// <summary>Everything needed to draw a tile's locator map, or null when the deck has no map data.</summary>
  public static LocatorShape? For(int tileSet, Tile tile) {
    if (!Projections.TryGetValue(tileSet, out var projection)) {
      Projections[tileSet] = projection = DeckMaps.ByTileSet.TryGetValue(tileSet, out var geo) ? new Projection(geo) : null;
    }
    return projection?.Locate(tile);
  }

  /// <summary>Equirectangular, with longitude scaled by the cosine of the outline's mean latitude so shapes aren't stretched.</summary>
  private sealed class Projection {
    private readonly DeckGeo geo;
    private readonly double scale;
    private readonly string land;
    /// <summary>The outline plus every place, padded.</summary>
    private readonly MapFrame full;

    public Projection(DeckGeo geo) {
      this.geo = geo;
      scale = Math.Cos(geo.Outline.SelectMany(ring => ring).Average(p => p.Item2) * Math.PI / 180);
      var shapes = geo.Outline.Select(ring => ring.Select(Project).ToList()).ToList();
      land = RingsPath(shapes);
      var places = geo.Places.Keys.Select(PointOf).OfType<Pt>();
      var (x0, y0, x1, y1) = MapMath.BoxOf([.. shapes.SelectMany(ring => ring), .. places]);
      var pad = Math.Max(x1 - x0, y1 - y0) * 0.05;
      full = new(x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad);
    }

    public LocatorShape Locate(Tile tile) {
      var sea = geo.Waters?.GetValueOrDefault(tile.Iso);
      var rings = sea?.Rings.Select(ring => ring.Select(Project).ToList()).ToList();
      var view = rings is null ? FrameOf(tile.Iso) : ZoomTo(rings.SelectMany(ring => ring).ToList());
      var transport = GameGeo.IsTransport(tile.Iso);
      var r = view.Size * 0.05;
      return new() {
        Path = land,
        Stroke = view.Size * 0.007,
        Pin = !transport && PointOf(tile.Iso) is var (x, y) ? new(x, y, r) : null,
        Dots = transport && sea is null ? tile.BordersISOs.Select(PointOf).OfType<Pt>().Select(p => new LocatorSpot(p.Item1, p.Item2, r * 0.6)).ToList() : [],
        Water = sea is null ? null : new(RingsPath(rings!), sea.Over),
        View = view,
      };
    }

    private Pt Project(LonLat lonLat) => ((lonLat.Item1 < geo.WrapBelow ? lonLat.Item1 + 360 : lonLat.Item1) * scale, -lonLat.Item2);

    private Pt? PointOf(string iso) =>
      geo.Places.TryGetValue(iso, out var place) && place is { lon: { } lon, lat: { } lat } ? Project((lon, lat)) : null;

    /// <summary>The whole deck, or the place's subregion if that has a frame of its own (the Caribbean).</summary>
    private MapFrame FrameOf(string iso) {
      if (!geo.Places.TryGetValue(iso, out var place) || geo.Subregions.GetValueOrDefault(place.subregion)?.Frame is not var (west, south, east, north)) return full;
      var (a, b) = (Project((west, north)), Project((east, south)));
      return new(a.Item1, a.Item2, b.Item1 - a.Item1, b.Item2 - a.Item2);
    }

    /// <summary>
    /// A small sea (the part inside the view) would be a speck on the whole-continent map, so zoom in on it, keeping some
    /// coast around it for context. Oceans fill much of the view and stay unzoomed.
    /// </summary>
    private MapFrame ZoomTo(IReadOnlyList<Pt> points) {
      var inside = points.Select(p => (Math.Clamp(p.Item1, full.X, full.X + full.W), Math.Clamp(p.Item2, full.Y, full.Y + full.H))).ToList();
      var (x0, y0, x1, y1) = MapMath.BoxOf(inside);
      var longest = Math.Max(x1 - x0, y1 - y0);
      if (longest > full.Size * 0.55) return full;
      var side = Math.Max(longest, full.Size * 0.1) * 1.7;
      return new((x0 + x1 - side * 1.3) / 2, (y0 + y1 - side) / 2, side * 1.3, side);
    }

    private static string RingsPath(IEnumerable<IEnumerable<Pt>> rings) =>
      string.Concat(rings.Select(ring => "M" + string.Join("L", ring.Select(p => $"{p.Item1:F1},{p.Item2:F1}")) + "Z"));
  }
}
