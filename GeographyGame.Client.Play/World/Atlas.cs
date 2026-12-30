namespace GeographyGame.Client.World;

// The index the map works from.

public sealed record TGeo {
  public required LinkKind Kind { get; init; }
  /// <summary>Path for a sea (closed) or a river, road or railway (open lines).</summary>
  public string? D { get; init; }
  /// <summary>Where a route line meets it and where its name goes.</summary>
  public required Pt Anchor { get; init; }
  /// <summary>The ports a cruise calls at, in order.</summary>
  public IReadOnlyList<Pt>? Cruise { get; init; }
  public required Box Box { get; init; }
}

public sealed record AtlasDeck {
  public required string Id { get; init; }
  public required string Name { get; init; }
  public required int TileSet { get; init; }
  public required string Facts { get; init; }
  public required IReadOnlyList<(string, string)> Edges { get; init; }
  public required IReadOnlyList<DeckFileTiles> Tiles { get; init; }
  public required Dictionary<string, DeckFileTiles> Tile { get; init; }
  public required Dictionary<string, HashSet<string>> Adj { get; init; }
  /// <summary>Map position of each place (and each transport link's anchor).</summary>
  public required Dictionary<string, Pt> Pts { get; init; }
  /// <summary>Subregion key of each place.</summary>
  public required Dictionary<string, string> Sub { get; init; }
  public required IReadOnlyDictionary<string, Subregion> Subregions { get; init; }
  public required Dictionary<string, TGeo> Tgeo { get; init; }
}

public sealed record PlaceInDeck {
  public required AtlasDeck D { get; init; }
  public required string Sub { get; init; }
  public required int Copies { get; init; }
}

public sealed class AtlasPlace {
  public required string Code { get; init; }
  public required string Name { get; init; }
  public required List<PlaceInDeck> Decks { get; init; }
  public required IReadOnlyList<string> Themes { get; init; }
  public PlaceClimate? Climate { get; set; }
  public IReadOnlyList<PlaceHoliday>? Holidays { get; set; }
}

public sealed record AtlasLink {
  public required AtlasDeck D { get; init; }
  public required string C { get; init; }
  public required TGeo G { get; init; }
  public required string Key { get; init; }
}

public sealed record Atlas {
  public required int H { get; init; }
  public required IReadOnlyDictionary<string, Shape> Shapes { get; init; }
  public required IReadOnlyList<AtlasDeck> Decks { get; init; }
  public required IReadOnlyDictionary<string, AtlasDeck> DeckById { get; init; }
  public required IReadOnlyDictionary<string, AtlasPlace> Places { get; init; }
  public required IReadOnlyList<AtlasLink> Links { get; init; }
  public required IReadOnlyDictionary<string, AtlasLink> LinkByKey { get; init; }
  /// <summary>Places drawn as a fixed-size dot: their main landmass is too small to see or hover.</summary>
  public required HashSet<string> Dots { get; init; }
  public required string GeneratedAt { get; init; }
  public required Func<string, MainBox?> MainBox { get; init; }
  public required Func<string, Pt> DotPos { get; init; }
}

/// <summary>The box of a place's main landmasses. `BigDim` is the longer side of the biggest one.</summary>
public sealed record MainBox(Box Box, double BigDim);
