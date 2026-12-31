namespace GeographyGame.Client.Accounts.Stamps;

/// <summary>A continent's decks, the ones with a stamp first. `Got` counts those.</summary>
public sealed record StampBookPage(Region Region, int Got, IReadOnlyList<Deck> Decks);

public static class StampBookPages {
  /// <summary>Every deck that has a stamp: border chains first, then trips.</summary>
  public static readonly IReadOnlyList<Deck> Decks = [
    .. LobbyDecks.AllDecks.Where(d => d.Kind == DeckKind.Chain),
    .. LobbyDecks.AllDecks.Where(d => d.Kind == DeckKind.Trip),
  ];

  /// <summary>The continent a deck's stamp is filed under: its own for a continent, the one it sits in otherwise.</summary>
  private static int ContinentOf(int tileSet) => Destinations.DestinationFor(tileSet)?.Region ?? tileSet;

  /// <summary>The stamp book: a page for each continent.</summary>
  public static IReadOnlyList<StampBookPage> Of(IReadOnlyList<AccountStamp> stamps) {
    var collected = stamps.Select(s => s.TileSet).ToHashSet();
    bool Has(Deck d) => collected.Contains(LobbyDecks.DeckTileSet(d));
    return Regions.All.Select(region => {
      var decks = Decks.Where(d => ContinentOf(LobbyDecks.DeckTileSet(d)) == region.TileSet).OrderByDescending(Has).ToList();
      return new StampBookPage(region, decks.Count(Has), decks);
    }).Where(page => page.Decks.Count > 0).ToList();
  }
}
