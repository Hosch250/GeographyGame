namespace GeographyGame.Games;

public enum TourDeckKind
{
    Continent = 0,
    Country = 1,
    City = 2,
    Trail = 3,
    Journey = 4,
}

/// <summary>
/// A deck in the Grand Tour tree. <paramref name="Parents"/> give its visa; <paramref name="TileSet"/> is null for a
/// planned deck that isn't built yet.
/// </summary>
public sealed record TourDeck(string Id, string Name, TourDeckKind Kind, string[] Parents, TileSet? TileSet)
{
    public bool Planned => TileSet is null;
}
