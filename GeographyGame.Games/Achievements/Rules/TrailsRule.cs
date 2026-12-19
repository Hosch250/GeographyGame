namespace GeographyGame.Games.Achievements;

/// <summary>Trails: the Triple Crown, for winning each of its three trails.</summary>
internal sealed class TrailsRule : AchievementRule
{
    private readonly HashSet<string> trailsWon = [];

    public override void See(FinishedGame g, AchievementBook book)
    {
        if (g.Won && g.Tour is { Kind: TourDeckKind.Trail } tour && AchievementBook.TripleCrown.Contains(tour.Id) && trailsWon.Add(tour.Id)
            && trailsWon.Count == AchievementBook.TripleCrown.Length)
        {
            book.Earn(g, "triple", $"{g.Deck} was the last of the three");
        }
    }

    public override void Track(AchievementBook book) =>
        book.Track("triple", trailsWon.Count, AchievementBook.TripleCrown.Length, done: [.. trailsWon]);
}
