namespace GeographyGame.Games.Achievements;

/// <summary>Home turf: Local, Resident and Native for games in a row on one deck, and Citizen for 10 Locals.</summary>
internal sealed class HomeTurfRule : AchievementRule
{
    private readonly Dictionary<string, HashSet<TileSet>> tiersEarned = AchievementBook.Tiers.ToDictionary(t => t.Id, _ => new HashSet<TileSet>());
    private TileSet? runDeck;
    private int run;

    public override void See(FinishedGame g, AchievementBook book)
    {
        // finishing a game on another deck starts the count again
        run = runDeck == g.Game.TileSet ? run + 1 : 1;
        runDeck = g.Game.TileSet;
        foreach (var (id, need) in AchievementBook.Tiers)
        {
            if (run >= need && tiersEarned[id].Add(g.Game.TileSet))
            {
                book.Earn(g, id, $"{need} {g.Deck} games in a row", g.Game.TileSet);
                if (id == "local" && tiersEarned[id].Count == 10)
                {
                    book.Earn(g, "citizen", $"Your 10th Local: {g.Deck}");
                }
            }
        }
    }

    public override void Track(AchievementBook book)
    {
        foreach (var (id, need) in AchievementBook.Tiers)
        {
            // the current run counts towards a tier its deck hasn't earned yet
            if (runDeck is { } deck && !tiersEarned[id].Contains(deck))
            {
                book.SetProgress(new AchievementProgress(id, run, need, deck));
            }
        }
        book.Track("citizen", tiersEarned["local"].Count, 10);
    }
}
