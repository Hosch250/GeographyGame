namespace GeographyGame.Games.Achievements;

/// <summary>
/// Off the beaten track: a win, border chain or trip, through a place with a single copy in the deck and at most
/// <see cref="AchievementBook.OffbeatLinks"/> links. Earned once for each deck.
/// </summary>
internal sealed class OffTheBeatenTrackRule : AchievementRule
{
    public override void See(FinishedGame g, AchievementBook book)
    {
        if (!g.Won)
        {
            return;
        }

        // the loneliest such place on the route: fewest links, then first on the route
        var lone = g.Me.Route
            .OfType<Tile>()
            .Where(t => !Game.IsTransportation(t) && t.CountInDeck == 1)
            .Select(t => (Tile: t, Links: Links(t)))
            .Where(p => p.Links <= AchievementBook.OffbeatLinks)
            .OrderBy(p => p.Links)
            .FirstOrDefault();
        if (lone.Tile is { } tile)
        {
            book.Earn(g, "offbeat", $"{tile.Name}: one copy, {lone.Links} {(lone.Links == 1 ? "link" : "links")}", g.Game.TileSet);
        }
    }

    /// <summary>The places and transport links a tile joins onto.</summary>
    private static int Links(Tile t) => t.BordersISOs.Distinct().Count();
}
