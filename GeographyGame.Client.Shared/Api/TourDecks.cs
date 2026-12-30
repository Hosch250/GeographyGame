namespace GeographyGame.Client.Api;

/// <summary>The API's TourDeckKind.</summary>
public enum TourDeckKind {
  Continent = 0,
  Country = 1,
  City = 2,
  Trail = 3,
  Journey = 4,
  /// <summary>A history deck of provinces as they were, played like a continent. The past only.</summary>
  Empire = 5,
  /// <summary>A group of history decks, such as Europe in the past. Not a deck, and gives no visa.</summary>
  Region = 6,
}

/// <summary>
/// One deck of the Grand Tour tree with the player's stamp and visa (TourEndpoints.cs). `TileSet` is null for a
/// region of the past; `Played` and `Won` count finished Grand Tour games. `Year` is negative for BC, and only set for
/// a deck of the past.
/// </summary>
public sealed record TourDeckView(string Id, string Name, TourDeckKind Kind, IReadOnlyList<string> Parents, int? TileSet, int Played, int Won, bool Visa, int? Year = null);

/// <summary>`Decks` is today's tree; `Then` the past's, which gives today's decks no visas and takes none from them.</summary>
public sealed record TourTrees(IReadOnlyList<TourDeckView> Decks, IReadOnlyList<TourDeckView>? Then) {
  public static Task<TourTrees> Get() => Http.Request<TourTrees>(HttpMethod.Get, "api/tour");
}
