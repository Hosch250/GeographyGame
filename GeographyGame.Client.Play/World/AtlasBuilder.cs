namespace GeographyGame.Client.World;

/// <summary>Indexes the atlas's files for the map.</summary>
internal static class AtlasBuilder {
  public static Atlas Build(OutlinesFile outlines, DecksFile file) {
    var decks = file.Decks.Select(deck => BuildDeck(deck, file.Transport)).ToList();
    var places = BuildPlaces(outlines, file, decks);
    var mainBoxes = new Dictionary<string, MainBox?>();
    // main landmasses only, unwrapped across the date line
    MainBox? MainBoxOf(string code) {
      if (!mainBoxes.TryGetValue(code, out var box)) mainBoxes[code] = box = outlines.Shapes.TryGetValue(code, out var shape) ? MainLand(shape) : null;
      return box;
    }
    Pt DotPos(string code) {
      if (places.GetValueOrDefault(code)?.Decks.At(0)?.D.Pts.TryGetValue(code, out var point) == true) return point;
      return outlines.Shapes.TryGetValue(code, out var shape) ? Middle(shape.Box) : (MapMath.W / 2.0, 300);
    }
    var links = decks.SelectMany(d => d.Tgeo.Select(link => new AtlasLink { D = d, C = link.Key, G = link.Value, Key = d.Id + link.Key })).ToList();
    return new() {
      H = outlines.H,
      Shapes = outlines.Shapes,
      Decks = decks,
      DeckById = decks.ToDictionary(d => d.Id),
      Places = places,
      Links = links,
      LinkByKey = links.ToDictionary(l => l.Key),
      Dots = places.Keys.Where(code => (MainBoxOf(code)?.BigDim ?? 0) < 4).ToHashSet(),
      GeneratedAt = file.GeneratedAt,
      MainBox = MainBoxOf,
      DotPos = DotPos,
    };
  }

  private static Dictionary<string, AtlasPlace> BuildPlaces(OutlinesFile outlines, DecksFile file, List<AtlasDeck> decks) {
    var places = new Dictionary<string, AtlasPlace>();
    // this year's dates: the moving holidays are worked out each time the atlas loads
    var year = DateTime.Now.Year;
    AtlasPlace Add(string code, string name) {
      if (places.TryGetValue(code, out var known)) return known;
      return places[code] = new() {
        Code = code,
        Name = name,
        Decks = [],
        Themes = file.Themes.GetValueOrDefault(code) ?? ["temperate"],
        Climate = file.Climate?.GetValueOrDefault(code),
        Holidays = HolidayCatalog.PlaceHolidays(code, year, file.Holidays?.GetValueOrDefault(code)),
      };
    }
    foreach (var deck in decks) foreach (var tile in deck.Tiles.Where(t => !AtlasData.IsLink(t.C))) {
      Add(tile.C, tile.N).Decks.Add(new() { D = deck, Sub = deck.Sub.GetValueOrDefault(tile.C, ""), Copies = tile.K });
    }
    foreach (var code in outlines.Shapes.Keys) Add(code, outlines.Names.GetValueOrDefault(code) ?? code);
    return places;
  }

  private static MainBox MainLand(Shape shape) {
    var rings = MapMath.RingBoxes(shape.D);
    var biggest = rings.MaxBy(r => r.Area)!;
    var main = rings.Where(r => r.Area >= biggest.Area * 0.04).ToList();
    var middles = main.Select(r => (r.X0 + r.X1) / 2).ToList();
    var half = MapMath.W / 2.0;
    var wraps = middles.Max() - middles.Min() > half;
    double Shift(RingBox r) => wraps && (r.X0 + r.X1) / 2 < half ? MapMath.W : 0;
    return new(
      (main.Min(r => r.X0 + Shift(r)), main.Min(r => r.Y0), main.Max(r => r.X1 + Shift(r)), main.Max(r => r.Y1)),
      Math.Max(biggest.X1 - biggest.X0, biggest.Y1 - biggest.Y0));
  }

  private static AtlasDeck BuildDeck(DeckFile file, IReadOnlyDictionary<string, TransportGeo> transport) {
    var geo = DeckMaps.ByTileSet.GetValueOrDefault(file.TileSet);
    var deck = new AtlasDeck {
      Id = file.Id, Name = file.Name, TileSet = file.TileSet, Facts = file.Facts, Edges = file.Edges, Tiles = file.Tiles,
      Tile = file.Tiles.ToDictionary(t => t.C),
      Adj = file.Tiles.ToDictionary(t => t.C, _ => new HashSet<string>()),
      Pts = [], Sub = [], Tgeo = [],
      Subregions = geo?.Subregions ?? new Dictionary<string, Subregion>(),
    };
    foreach (var tile in file.Tiles.Where(t => !AtlasData.IsLink(t.C))) {
      if (geo is null || !geo.Places.TryGetValue(tile.C, out var place)) continue;
      deck.Sub[tile.C] = place.subregion;
      if (place is { lon: { } lon, lat: { } lat }) deck.Pts[tile.C] = MapMath.ProjLL((lon, lat));
    }
    foreach (var (a, b) in file.Edges) {
      deck.Adj.GetValueOrDefault(a)?.Add(b);
      deck.Adj.GetValueOrDefault(b)?.Add(a);
    }
    foreach (var tile in file.Tiles.Where(t => AtlasData.IsLink(t.C))) {
      var stops = deck.Adj[tile.C].Where(deck.Pts.ContainsKey).ToList();
      var link = LinkShapes.Build(tile, transport.GetValueOrDefault($"{file.Id}:{tile.C}") ?? new(), stops, deck.Pts);
      deck.Tgeo[tile.C] = link;
      deck.Pts[tile.C] = link.Anchor;
    }
    return deck;
  }

  private static Pt Middle(Box box) => ((box.Item1 + box.Item3) / 2, (box.Item2 + box.Item4) / 2);
}
