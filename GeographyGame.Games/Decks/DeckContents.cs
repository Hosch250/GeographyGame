namespace GeographyGame.Games.Decks;

/// <summary>What is in a deck, as the deck explorer shows it: every place once, with its copies and links. Never an order.</summary>
public static class DeckContents
{
    /// <summary>Each place in the deck once, or null for a tile set with no deck.</summary>
    public static IReadOnlyList<Tile>? For(TileSet tileSet)
    {
        List<Tile>? tiles = tileSet switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.Tiles,
            TileSet.SouthAmerica => SouthAmericaDeck.Tiles,
            TileSet.Europe => EuropeDeck.Tiles,
            TileSet.Africa => AfricaDeck.Tiles,
            TileSet.Asia => AsiaDeck.Tiles,
            TileSet.Oceania => OceaniaDeck.Tiles,
            _ => null,
        };
        if (tiles is not null)
        {
            return [.. tiles.DistinctBy(t => t.ISO).OrderBy(t => t.Name, StringComparer.Ordinal)];
        }

        return DestinationDecks.For(tileSet)?.DistinctTiles ?? RouteDecks.For(tileSet)?.Places.Select(p => p.Tile).ToList() ?? EmpireDecks.For(tileSet)?.DistinctTiles;
    }
}
