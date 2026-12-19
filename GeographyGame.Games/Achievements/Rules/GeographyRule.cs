namespace GeographyGame.Games.Achievements;

/// <summary>Geography, for border chains: Island hopper, Crossroads, Landlocked and Small world.</summary>
internal sealed class GeographyRule : AchievementRule
{
    public override void See(FinishedGame g, AchievementBook book)
    {
        if (!g.Won || g.Game.IsTrip)
        {
            return;
        }

        var route = g.Me.Route.OfType<Tile>().ToList();
        var links = route.Where(Game.IsTransportation).Select(t => t.Name).ToList();
        if (links.Count >= 3)
        {
            book.Earn(g, "island", AchievementBook.List(links));
        }
        if (route.Where(t => !Game.IsTransportation(t)).MaxBy(t => t.BordersISOs.Count(b => !b.StartsWith('$'))) is { } big
            && big.BordersISOs.Count(b => !b.StartsWith('$')) is var borders && borders >= 8)
        {
            book.Earn(g, "big", $"{big.Name} has {borders} borders");
        }
        if (route.All(t => AchievementBook.Landlocked.Contains(t.ISO)))
        {
            book.Earn(g, "land", "Every country on your route is landlocked");
        }
        if (route.FirstOrDefault(t => t.ISO is "SMR" or "VAT") is { } small)
        {
            book.Earn(g, "vatican", $"Your route went through {small.Name}");
        }
    }
}
