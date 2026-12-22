namespace GeographyGame.Games.Achievements;

/// <summary>Playing together: Host, Regular and Rival. Bots are not company: a game with only bots for opponents hosts no one, and a bot is never a rival.</summary>
/// <param name="signedUp">Whether a player has an account with a username: only they count as rivals.</param>
internal sealed class PlayingTogetherRule(Func<Guid, bool> signedUp) : AchievementRule
{
    private readonly HashSet<DateOnly> days = [];
    private readonly Dictionary<Guid, int> together = [];
    private int hosted;

    public override void See(FinishedGame g, AchievementBook book)
    {
        if (g.Game.Host == g.UserId && g.Game.Players.Any(p => p.Id != g.UserId && p.IsPerson) && ++hosted == 5)
        {
            book.Earn(g, "host", "Your 5th hosted game to finish");
        }
        if (days.Add(DateOnly.FromDateTime(g.On)) && days.Count == 7)
        {
            book.Earn(g, "regular", "Games on 7 different days");
        }
        foreach (var other in g.Game.Players.Where(p => p.Id != g.UserId && p.IsPerson && signedUp(p.Id)))
        {
            together[other.Id] = together.GetValueOrDefault(other.Id) + 1;
            if (together[other.Id] == 5)
            {
                book.Earn(g, "rival", $"5 games with {other.Name}");
            }
        }
    }

    public override void Track(AchievementBook book)
    {
        book.Track("host", hosted, 5);
        book.Track("regular", days.Count, 7);
        book.Track("rival", together.Values.DefaultIfEmpty().Max(), 5);
    }
}
