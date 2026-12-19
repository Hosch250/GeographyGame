namespace GeographyGame.Games.Decks;

/// <summary>The trail and journey decks the game can be played with, by <see cref="TileSet"/>. <see cref="All"/> is generated into RouteDecks.cs.</summary>
public static partial class RouteDecks
{
    // built on first use: All is initialised in the generated half of this class (RouteDecks.cs)
    private static readonly Lazy<Dictionary<TileSet, RouteDeck>> byTileSet = new(() => All.ToDictionary(d => d.TileSet));

    public static RouteDeck? For(TileSet tileSet) => byTileSet.Value.GetValueOrDefault(tileSet);
}
