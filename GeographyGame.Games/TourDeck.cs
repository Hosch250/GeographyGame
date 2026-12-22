namespace GeographyGame.Games;

public enum TourDeckKind
{
    Continent = 0,
    Country = 1,
    City = 2,
    Trail = 3,
    Journey = 4,
    /// <summary>A history deck of provinces as they were, played like a continent: <see cref="TourEra.Then"/> only.</summary>
    Empire = 5,
    /// <summary>A group of history decks, such as Europe under <see cref="TourEra.Then"/>. Not a deck, and gives no visa.</summary>
    Region = 6,
}

/// <summary>Which Grand Tour tree a deck is in: today's world, or the past (design/historical-geography.md).</summary>
public enum TourEra
{
    Now = 0,
    Then = 1,
}

/// <summary>
/// A deck in the Grand Tour tree. <paramref name="Parents"/> give its visa; <paramref name="TileSet"/> is null for a
/// planned deck that isn't built yet. A <see cref="TourEra.Then"/> deck is set in one <paramref name="Year"/>
/// (negative for BC), and may name the deck of today's tree for the same place in <paramref name="Today"/>: a link
/// only, which never gives a visa.
/// </summary>
public sealed record TourDeck(string Id, string Name, TourDeckKind Kind, string[] Parents, TileSet? TileSet, TourEra Era = TourEra.Now, int? Year = null, string? Today = null)
{
    public bool Planned => TileSet is null;
}
