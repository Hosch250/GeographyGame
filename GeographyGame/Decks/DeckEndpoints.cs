using GeographyGame.Games;
using GeographyGame.Games.Decks;

namespace GeographyGame;

/// <summary>
/// A deck to explore before playing it: every place once with its copies and links, and the deck's rules (a trip's
/// days, a trail's stages). Nothing about a game: no order, no hands.
/// </summary>
public record NetworkDeck(TileSet TileSet, Tile[] Tiles, NetworkDestination? Destination, NetworkRoute? Route);

public static class DeckEndpoints
{
    public static void MapDecks(this WebApplication app)
    {
        // the same for everyone and public in any game on the deck, so it needs no account, like the atlas
        app.MapGet("/api/decks/{tileSet:int}", (TileSet tileSet) =>
        {
            if (!Enum.IsDefined(tileSet) || DeckContents.For(tileSet) is not { } tiles)
            {
                return Results.NotFound();
            }

            return Results.Ok(new NetworkDeck(
                tileSet,
                [.. tiles],
                DestinationDecks.For(tileSet) is { } destination ? new NetworkDestination(destination) : null,
                RouteDecks.For(tileSet) is { } route ? new NetworkRoute(route) : null));
        });
    }
}
