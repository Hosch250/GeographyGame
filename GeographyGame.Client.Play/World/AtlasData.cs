namespace GeographyGame.Client.World;

public sealed record AtlasState(Atlas? Atlas, string? Error = null);

/// <summary>Loads the atlas: once per page, shared by every map.</summary>
public static class AtlasData {
  private static Task<Atlas>? loading;

  /// <summary>Transport links' codes start with "$".</summary>
  public static bool IsLink(string code) => code.StartsWith('$');

  /// <summary>The atlas data, or null while it loads; `Error` is set if it couldn't be fetched.</summary>
  public static AtlasState UseAtlas() {
    var (state, setState) = UseState(() => new AtlasState(loading is { IsCompletedSuccessfully: true } ? loading.Result : null));
    UseEffect(async cancel => {
      if (state.Atlas is not null) return;
      AtlasState next;
      try {
        next = new(await (loading ??= Load()));
      } catch (Exception e) {
        loading = null; // a later mount tries again
        next = new(null, e.Message);
      }
      if (!cancel.IsCancellationRequested) setState(next);
    }, [state.Atlas]);
    return state;
  }

  /// <summary>Deck for a backend TileSet number.</summary>
  public static AtlasDeck? DeckForTileSet(Atlas atlas, int tileSet) => atlas.Decks.FirstOrDefault(d => d.TileSet == tileSet);

  /// <summary>Atlas deck ids (?deck=) by the backend's TileSet number, for links into the atlas before its data has loaded.</summary>
  public static readonly IReadOnlyList<string> DeckIds = ["NorthAmerica", "SouthAmerica", "Europe", "Africa", "Asia", "Oceania"];

  private static async Task<Atlas> Load() {
    var outlines = Http.GetFile<OutlinesFile>("/atlas/outlines.json");
    var decks = Http.GetFile<DecksFile>("/atlas/decks.json");
    return AtlasBuilder.Build(await outlines, await decks);
  }
}
