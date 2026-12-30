namespace GeographyGame.Client.World;

// The files in wwwroot/atlas, written by tools/atlas-map/build-data.mjs.

public sealed record Shape {
  public required string D { get; init; }
  public required Box Box { get; init; }
}

public sealed record OutlinesFile {
  public required int W { get; init; }
  public required int H { get; init; }
  public required IReadOnlyDictionary<string, Shape> Shapes { get; init; }
  public required IReadOnlyDictionary<string, string> Names { get; init; }
}

public sealed record TransportGeo {
  public IReadOnlyList<Pt>? Area { get; init; }
  public Pt? At { get; init; }
  public IReadOnlyList<IReadOnlyList<Pt>>? Lines { get; init; }
  public Pt? Hub { get; init; }
  public Pt? From { get; init; }
  public string? Skip { get; init; }
}

public sealed record DeckFile {
  public required string Id { get; init; }
  public required string Name { get; init; }
  public required int TileSet { get; init; }
  public required string Facts { get; init; }
  public required IReadOnlyList<DeckFileTiles> Tiles { get; init; }
  public required IReadOnlyList<(string, string)> Edges { get; init; }
}

public sealed record DecksFile {
  public required string GeneratedAt { get; init; }
  public required IReadOnlyList<DeckFile> Decks { get; init; }
  public required IReadOnlyDictionary<string, TransportGeo> Transport { get; init; }
  public required IReadOnlyDictionary<string, IReadOnlyList<string>> Themes { get; init; }
  public required IReadOnlyDictionary<string, PlaceClimate> Climate { get; init; }
  /// <summary>National days, from the Factbook.</summary>
  public required IReadOnlyDictionary<string, IReadOnlyList<NationalDay>> Holidays { get; init; }
}

/// <summary>A tile of a deck: its code, name and how many copies there are.</summary>
public sealed record DeckFileTiles {
  public required string C { get; init; }
  public required string N { get; init; }
  public required int K { get; init; }
}
