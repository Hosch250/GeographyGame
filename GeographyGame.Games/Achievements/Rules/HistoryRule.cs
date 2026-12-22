namespace GeographyGame.Games.Achievements;

/// <summary>
/// The past (<see cref="TourEra.Then"/>): Then and now, for winning a history deck and the deck of today's tree its
/// <see cref="TourDeck.Today"/> names, in either order; Time traveller, for a win in each era of the timeline; and
/// Where exactly?, for a win with <see cref="AchievementBook.DebatedNeed"/> places on the route whose location is
/// debated.
/// </summary>
internal sealed class HistoryRule : AchievementRule
{
    private readonly HashSet<string> nowWon = [], thenWon = [];
    private readonly SortedSet<int> eras = [];

    public override void See(FinishedGame g, AchievementBook book)
    {
        if (!g.Won || g.Tour is not { } tour)
        {
            return;
        }

        if (tour.Era == TourEra.Then)
        {
            thenWon.Add(tour.Id);
            if (tour.Today is { } today && nowWon.Contains(today))
            {
                book.Earn(g, "thenandnow", $"{g.Deck}, after {GrandTour.For(today)?.Name ?? today}");
            }
            if (tour.Year is { } year && eras.Add(AchievementBook.EraOf(year)) && eras.Count == AchievementBook.Eras.Length)
            {
                book.Earn(g, "timetraveller", $"{g.Deck} ({AchievementBook.Eras[AchievementBook.EraOf(year)].Name}) was the last era");
            }
            if (AchievementBook.Debated.GetValueOrDefault(tour.Id) is { } debated)
            {
                var places = g.Me.Route.OfType<Tile>().Where(t => debated.Contains(t.ISO)).Select(t => t.Name).Distinct().ToList();
                if (places.Count >= AchievementBook.DebatedNeed)
                {
                    book.Earn(g, "whereexactly", $"{g.Deck}: {AchievementBook.List(places)}");
                }
            }
        }
        else if (nowWon.Add(tour.Id) && GrandTour.Then.FirstOrDefault(d => d.Today == tour.Id && thenWon.Contains(d.Id)) is { } then)
        {
            book.Earn(g, "thenandnow", $"{g.Deck}, after {then.Name}");
        }
    }

    public override void Track(AchievementBook book) =>
        book.Track("timetraveller", eras.Count, AchievementBook.Eras.Length, done: [.. eras.Select(e => AchievementBook.Eras[e].Name)]);
}
