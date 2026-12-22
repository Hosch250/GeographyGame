namespace GeographyGame.Games.Decks;

/// <summary>
/// A history deck of provinces as they were (design/historical-geography.md), played like a continent: a 10-tile chain
/// of provinces that border each other. The generated <c>*Deck</c> classes hold the data.
/// </summary>
/// <param name="Year">The year the deck is set in, negative for BC.</param>
public sealed record EmpireDeck(TileSet TileSet, string Title, int Year, IReadOnlyList<Tile> DistinctTiles)
{
    /// <summary>Every copy of every tile, shuffled.</summary>
    public List<Tile> NewDeck() => [.. DistinctTiles.SelectMany(t => Enumerable.Repeat(t, t.CountInDeck)).Shuffle()];
}

/// <summary>The empire decks the game can be played with, by <see cref="TileSet"/>.</summary>
public static class EmpireDecks
{
    public static IReadOnlyList<EmpireDeck> All { get; } =
    [
        new(TileSet.RomanEmpire, RomanEmpireDeck.Title, RomanEmpireDeck.Year, RomanEmpireDeck.DistinctTiles),
        new(TileSet.ClassicalGreece, ClassicalGreeceDeck.Title, ClassicalGreeceDeck.Year, ClassicalGreeceDeck.DistinctTiles),
        new(TileSet.ByzantineEmpire, ByzantineEmpireDeck.Title, ByzantineEmpireDeck.Year, ByzantineEmpireDeck.DistinctTiles),
        new(TileSet.Europe1453, Europe1453Deck.Title, Europe1453Deck.Year, Europe1453Deck.DistinctTiles),
        new(TileSet.Europe1648, Europe1648Deck.Title, Europe1648Deck.Year, Europe1648Deck.DistinctTiles),
        new(TileSet.Europe1914, Europe1914Deck.Title, Europe1914Deck.Year, Europe1914Deck.DistinctTiles),
        new(TileSet.AchaemenidPersia, AchaemenidPersiaDeck.Title, AchaemenidPersiaDeck.Year, AchaemenidPersiaDeck.DistinctTiles),
        new(TileSet.TangChina, TangChinaDeck.Title, TangChinaDeck.Year, TangChinaDeck.DistinctTiles),
        new(TileSet.MingChina, MingChinaDeck.Title, MingChinaDeck.Year, MingChinaDeck.DistinctTiles),
        new(TileSet.JapansOldProvinces, JapansOldProvincesDeck.Title, JapansOldProvincesDeck.Year, JapansOldProvincesDeck.DistinctTiles),
        new(TileSet.MongolEmpire, MongolEmpireDeck.Title, MongolEmpireDeck.Year, MongolEmpireDeck.DistinctTiles),
        new(TileSet.India1520, India1520Deck.Title, India1520Deck.Year, India1520Deck.DistinctTiles),
        new(TileSet.AbbasidCaliphate, AbbasidCaliphateDeck.Title, AbbasidCaliphateDeck.Year, AbbasidCaliphateDeck.DistinctTiles),
        new(TileSet.OttomanEmpire, OttomanEmpireDeck.Title, OttomanEmpireDeck.Year, OttomanEmpireDeck.DistinctTiles),
        new(TileSet.EgyptOfThePharaohs, EgyptOfThePharaohsDeck.Title, EgyptOfThePharaohsDeck.Year, EgyptOfThePharaohsDeck.DistinctTiles),
        new(TileSet.MaliEmpire, MaliEmpireDeck.Title, MaliEmpireDeck.Year, MaliEmpireDeck.DistinctTiles),
        new(TileSet.Mesoamerica1519, Mesoamerica1519Deck.Title, Mesoamerica1519Deck.Year, Mesoamerica1519Deck.DistinctTiles),
        new(TileSet.UnitedStates1861, UnitedStates1861Deck.Title, UnitedStates1861Deck.Year, UnitedStates1861Deck.DistinctTiles),
        new(TileSet.IncaEmpire, IncaEmpireDeck.Title, IncaEmpireDeck.Year, IncaEmpireDeck.DistinctTiles)
    ];

    private static readonly Dictionary<TileSet, EmpireDeck> byTileSet = All.ToDictionary(d => d.TileSet);

    public static EmpireDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);
}
