namespace GeographyGame.Client.Accounts.Stamps;

public sealed record StampPageData {
  public required Region Region { get; init; }
  /// <summary>Stamps collected on this continent, over all its pages.</summary>
  public required int Got { get; init; }
  /// <summary>Decks on this continent, over all its pages.</summary>
  public required int Total { get; init; }
  public required int Part { get; init; }
  public required int Parts { get; init; }
  public required IReadOnlyList<Deck> Decks { get; init; }
}

public static class StampPages {
  /// <summary>Stamps on one page of the stamp book: 4 rows of 5.</summary>
  public const int StampsPerPage = 20;

  /// <summary>Every deck that has a stamp: border chains first, then trips.</summary>
  public static readonly IReadOnlyList<Deck> StampDecks = [
    .. LobbyDecks.AllDecks.Where(d => d.Kind == DeckKind.Chain),
    .. LobbyDecks.AllDecks.Where(d => d.Kind == DeckKind.Trip),
  ];

  /// <summary>The continent a deck's stamp is filed under: its own for a continent, the one it sits in otherwise.</summary>
  public static int ContinentOf(int tileSet) => Destinations.DestinationFor(tileSet)?.Region ?? tileSet;

  /// <summary>The stamp book: each continent's stamps, collected first, on pages of STAMPS_PER_PAGE.</summary>
  public static IReadOnlyList<StampPageData> PagesOf(IReadOnlyList<AccountStamp> stamps) {
    bool Has(Deck d) => stamps.Any(s => s.TileSet == LobbyDecks.DeckTileSet(d));
    return Regions.All.SelectMany(region => {
      var decks = StampDecks.Where(d => ContinentOf(LobbyDecks.DeckTileSet(d)) == region.TileSet).ToList();
      var sorted = decks.OrderByDescending(Has).ToList();
      var got = decks.Count(Has);
      var count = Num.Ceil((double)sorted.Count / StampsPerPage);
      return Enumerable.Range(0, count).Select(i => new StampPageData {
        Region = region,
        Got = got,
        Total = decks.Count,
        Part = i + 1,
        Parts = count,
        Decks = sorted.Skip(i * StampsPerPage).Take(StampsPerPage).ToList(),
      }).ToList();
    }).ToList();
  }
}
