using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Achievements;

/// <summary>
/// Passport: first stamp, Frequent flyer, Jet-setter, Full passport, Globetrotter, City break, Country road. Jet-setter
/// and Full passport count today's decks only: the past (<see cref="TourEra.Then"/>) is a tree of its own.
/// </summary>
internal sealed class PassportRule : AchievementRule
{
    private static readonly int todayTrips = DestinationDecks.All.Count(d => !GrandTour.IsThen(d.TileSet));
    private readonly HashSet<TileSet> continentsWon = [];
    private readonly HashSet<TileSet> tripDecks = [];
    private readonly HashSet<TileSet> decks = [];
    private int tripsFinished;

    public override void See(FinishedGame g, AchievementBook book)
    {
        var game = g.Game;
        book.Earn(g, "first");
        var today = !GrandTour.IsThen(game.TileSet);
        var newStamp = today && decks.Add(game.TileSet);
        if (game.IsTrip)
        {
            tripsFinished++;
            if (tripsFinished == 10)
            {
                book.Earn(g, "flyer", $"Your 10th trip: {g.Deck}");
            }
            if (today && tripDecks.Add(game.TileSet) && tripDecks.Count == todayTrips)
            {
                book.Earn(g, "jet", $"{g.Deck} was the last of the {todayTrips} trips");
            }
        }
        if (newStamp && decks.Count == todayTrips + GrandTour.Continents.Count)
        {
            book.Earn(g, "full", $"{g.Deck} was the last of the {decks.Count} stamps");
        }
        if (g.Won && g.Tour?.Kind == TourDeckKind.Continent && continentsWon.Add(game.TileSet) && continentsWon.Count == GrandTour.Continents.Count)
        {
            book.Earn(g, "globe", $"{g.Deck} was your {continentsWon.Count}th continent");
        }
        if (g.Won && game.IsTrip && g.Tour?.Kind == TourDeckKind.City)
        {
            book.Earn(g, "city", $"Won a trip to {g.Deck}");
        }
        if (g.Won && game.IsTrip && g.Tour?.Kind == TourDeckKind.Country)
        {
            book.Earn(g, "country", $"Won a trip in {g.Deck}");
        }
    }

    public override void Track(AchievementBook book)
    {
        book.Track("globe", continentsWon.Count, GrandTour.Continents.Count);
        book.Track("flyer", tripsFinished, 10);
        book.Track("jet", tripDecks.Count, todayTrips);
        book.Track("full", decks.Count, todayTrips + GrandTour.Continents.Count);
    }
}
