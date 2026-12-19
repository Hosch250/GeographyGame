using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Achievements;

/// <summary>Trips: Early bird, Night owl, Dawn to dusk and Template master.</summary>
internal sealed class TripsRule : AchievementRule
{
    private static readonly string[] TemplateNames = ["A", "B", "C"];

    private readonly SortedSet<int> templatesWon = [];

    public override void See(FinishedGame g, AchievementBook book)
    {
        if (!g.Won || !g.Game.IsTrip || g.Game.Game.Destination is not { } destination)
        {
            return;
        }

        var me = g.Me;
        var route = me.Route.OfType<Tile>().ToList();
        var mornings = route.Where(t => destination.AmOnlyCodes.Contains(t.ISO)).Select(t => t.Name).ToList();
        var evenings = route.Where(t => destination.PmOnlyCodes.Contains(t.ISO)).Select(t => t.Name).ToList();
        if (mornings.Count >= 2)
        {
            book.Earn(g, "early", AchievementBook.List(mornings));
        }
        if (evenings.Count >= 2)
        {
            book.Earn(g, "owl", AchievementBook.List(evenings));
        }
        if (DawnToDusk(me, destination) is { } day)
        {
            book.Earn(g, "dawn", day);
        }
        if (me.Template is int template && templatesWon.Add(template) && templatesWon.Count == TemplateNames.Length)
        {
            book.Earn(g, "tmpl", $"Template {TemplateNames[template]} was the last of the three");
        }
    }

    public override void Track(AchievementBook book) =>
        book.Track("tmpl", templatesWon.Count, TemplateNames.Length, done: [.. templatesWon.Select(t => TemplateNames[t])]);

    /// <summary>A split day of the player's route with a morning-only place then an evening-only one, described.</summary>
    private static string? DawnToDusk(PlayerReview me, DestinationDeck destination)
    {
        if (me.Slots is not { } slots)
        {
            return null;
        }

        var day = 0;
        for (var i = 0; i < slots.Count; i++)
        {
            day++;
            if (slots[i] != DaySlot.Am || i + 1 >= slots.Count)
            {
                continue;
            }

            if (me.Route[i] is { } am && me.Route[i + 1] is { } pm && destination.AmOnlyCodes.Contains(am.ISO) && destination.PmOnlyCodes.Contains(pm.ISO))
            {
                return $"Day {day}: {am.Name}, then {pm.Name}";
            }
            i++; // the afternoon of the same day
        }

        return null;
    }
}
