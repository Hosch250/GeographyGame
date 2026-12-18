using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Achievements;

/// <summary>
/// An achievement earned in one game. Home turf tiers (Local, Resident, Native) are earned once for each deck, so
/// they carry the <paramref name="Deck"/>; every other achievement is earned once.
/// </summary>
/// <param name="Why">What in the game earned it, such as "Germany has 9 borders", or null when the rule says it all.</param>
public sealed record AchievementEarned(string Id, Guid GameId, DateTime On, string? Why, TileSet? Deck = null);

/// <summary>How far along an achievement not earned yet is.</summary>
/// <param name="Deck">Home turf tiers: the deck of the current run.</param>
/// <param name="Done">What's done of an achievement made of parts: the templates won with, or the trails won.</param>
public sealed record AchievementProgress(string Id, int Have, int Need, TileSet? Deck = null, string[]? Done = null);

/// <summary>
/// A player's achievements, worked out from their finished Grand Tour games in the order they ended. Free play games,
/// games still going and games the player left earn nothing, as for the passport's stamps. The ids match the client's
/// catalog (client/src/achievements/catalog.ts), which holds the names and rules shown to players.
/// </summary>
public sealed class AchievementBook
{
    /// <summary>Winning within this many turns after your route filled up: border chains, then trips.</summary>
    /// <remarks>Placeholders: set them from tools/decks/simulate.mjs, at about the fastest 10% of wins.</remarks>
    public const int ExpressChainTurns = 8, ExpressTripTurns = 12;

    /// <summary>Home turf tiers: games in a row on one deck.</summary>
    public static readonly (string Id, int Need)[] Tiers = [("local", 3), ("resident", 5), ("native", 10)];

    /// <summary>The trail decks of the Triple Crown, by Grand Tour id.</summary>
    public static readonly string[] TripleCrown = ["appalachian", "pct", "cdt"];

    /// <summary>Countries with no coast (ISO 3166 alpha-3), for Landlocked. Caspian coasts count as landlocked.</summary>
    public static readonly IReadOnlySet<string> Landlocked = new HashSet<string>
    {
        "AND", "AUT", "BLR", "CHE", "CZE", "HUN", "LIE", "LUX", "MDA", "MKD", "SMR", "SRB", "SVK", "VAT", "XKX",
        "BDI", "BFA", "BWA", "CAF", "ETH", "LSO", "MLI", "MWI", "NER", "RWA", "SSD", "SWZ", "TCD", "UGA", "ZMB", "ZWE",
        "AFG", "ARM", "AZE", "BTN", "KAZ", "KGZ", "LAO", "MNG", "NPL", "TJK", "TKM", "UZB",
        "BOL", "PRY",
    };

    private static readonly string[] TemplateNames = ["A", "B", "C"];

    private readonly List<AchievementEarned> earned = [];
    private readonly Dictionary<string, AchievementProgress> progress = [];

    /// <summary>Everything earned, in the order it was earned.</summary>
    public IReadOnlyList<AchievementEarned> Earned => earned;

    /// <summary>Progress on achievements that build up over games and aren't earned yet.</summary>
    public IReadOnlyCollection<AchievementProgress> Progress => progress.Values;

    public bool Has(string id) => earned.Any(e => e.Id == id);

    private AchievementBook()
    {
    }

    /// <param name="signedUp">Whether a player has an account with a username: only they count as rivals.</param>
    public static AchievementBook For(Guid userId, IEnumerable<GameReview> games, Func<Guid, bool> signedUp)
    {
        var book = new AchievementBook();
        var finished = games
            .Where(g => g.Mode == GameMode.GrandTour && g.FinishedOn is not null && g.Players.Any(p => p.Id == userId))
            .OrderBy(g => g.FinishedOn)
            .ToList();
        book.Run(userId, finished, signedUp);
        return book;
    }

    private static string DeckName(TileSet tileSet) => GrandTour.For(tileSet)?.Name ?? tileSet.ToString();

    private static string List(IEnumerable<string> names)
    {
        var all = names.ToList();
        return all.Count < 2 ? string.Concat(all) : $"{string.Join(", ", all[..^1])} and {all[^1]}";
    }

    private void Run(Guid userId, List<GameReview> games, Func<Guid, bool> signedUp)
    {
        var continentsWon = new HashSet<TileSet>();
        var tripsFinished = 0;
        var tripDecks = new HashSet<TileSet>();
        var decks = new HashSet<TileSet>();
        var templatesWon = new SortedSet<int>();
        var hosted = 0;
        var days = new HashSet<DateOnly>();
        var together = new Dictionary<Guid, int>();
        var winsInARow = 0;
        var tiersEarned = Tiers.ToDictionary(t => t.Id, _ => new HashSet<TileSet>());
        TileSet? runDeck = null;
        var run = 0;
        var trailsWon = new HashSet<string>();

        foreach (var game in games)
        {
            var me = game.Players.First(p => p.Id == userId);
            var won = game.Winner == userId;
            var on = game.FinishedOn!.Value;
            var deck = DeckName(game.TileSet);
            var tour = GrandTour.For(game.TileSet);
            void Earn(string id, string? why = null, TileSet? tierDeck = null)
            {
                if (tierDeck is null ? !Has(id) : !earned.Any(e => e.Id == id && e.Deck == tierDeck))
                {
                    earned.Add(new AchievementEarned(id, game.Id, on, why, tierDeck));
                }
            }

            // Passport
            Earn("first");
            decks.Add(game.TileSet);
            if (game.IsTrip)
            {
                tripsFinished++;
                tripDecks.Add(game.TileSet);
                if (tripsFinished == 10)
                {
                    Earn("flyer", $"Your 10th trip: {deck}");
                }
                if (tripDecks.Count == DestinationDecks.All.Count)
                {
                    Earn("jet", $"{deck} was the last of the {DestinationDecks.All.Count} trips");
                }
            }
            if (decks.Count == DestinationDecks.All.Count + GrandTour.Continents.Count)
            {
                Earn("full", $"{deck} was the last of the {decks.Count} stamps");
            }
            if (won && tour?.Kind == TourDeckKind.Continent && continentsWon.Add(game.TileSet) && continentsWon.Count == GrandTour.Continents.Count)
            {
                Earn("globe", $"{deck} was your {continentsWon.Count}th continent");
            }
            if (won && game.IsTrip && tour?.Kind == TourDeckKind.City)
            {
                Earn("city", $"Won a trip to {deck}");
            }
            if (won && game.IsTrip && tour?.Kind == TourDeckKind.Country)
            {
                Earn("country", $"Won a trip in {deck}");
            }

            // Home turf: finishing a game on another deck starts the count again
            run = runDeck == game.TileSet ? run + 1 : 1;
            runDeck = game.TileSet;
            foreach (var (id, need) in Tiers)
            {
                if (run >= need && tiersEarned[id].Add(game.TileSet))
                {
                    Earn(id, $"{need} {deck} games in a row", game.TileSet);
                    if (id == "local" && tiersEarned[id].Count == 10)
                    {
                        Earn("citizen", $"Your 10th Local: {deck}");
                    }
                }
            }

            // Trails
            if (won && tour?.Kind == TourDeckKind.Trail && TripleCrown.Contains(tour.Id) && trailsWon.Add(tour.Id) && trailsWon.Count == TripleCrown.Length)
            {
                Earn("triple", $"{deck} was the last of the three");
            }

            // Winning well
            if (won)
            {
                if (me.Takes == 0)
                {
                    Earn("clean", "You never took a tile from the discards");
                }
                if (me.Takes >= 5)
                {
                    Earn("scav", $"{me.Takes} tiles from the discards");
                }
                if (me.TurnsWithFullRoute <= (game.IsTrip ? ExpressTripTurns : ExpressChainTurns))
                {
                    Earn("express", $"Won {me.TurnsWithFullRoute} turn{(me.TurnsWithFullRoute == 1 ? "" : "s")} after your route filled up");
                }
                var comeback = (game.RouteLength - 1 + 2) / 3;
                if (me.MostBehind >= comeback)
                {
                    Earn("comeback", $"You were {me.MostBehind} links behind");
                }
                if (game.Players.FirstOrDefault(p => p.Id != userId && p.Links == game.RouteLength - 2) is { } close)
                {
                    Earn("photo", $"{close.Name} needed one more link");
                }
                if (game.Players.Count == Game.MaxPlayers)
                {
                    Earn("house", $"Won a game with {Game.MaxPlayers} players");
                }
            }
            winsInARow = won ? winsInARow + 1 : 0;
            if (winsInARow == 3)
            {
                Earn("roll", "3 wins in a row");
            }

            // Trips
            if (won && game.IsTrip && game.Game.Destination is { } destination)
            {
                var route = me.Route.OfType<Tile>().ToList();
                var mornings = route.Where(t => destination.AmOnlyCodes.Contains(t.ISO)).Select(t => t.Name).ToList();
                var evenings = route.Where(t => destination.PmOnlyCodes.Contains(t.ISO)).Select(t => t.Name).ToList();
                if (mornings.Count >= 2)
                {
                    Earn("early", List(mornings));
                }
                if (evenings.Count >= 2)
                {
                    Earn("owl", List(evenings));
                }
                if (DawnToDusk(me, destination) is { } day)
                {
                    Earn("dawn", day);
                }
                if (me.Template is int template && templatesWon.Add(template) && templatesWon.Count == TemplateNames.Length)
                {
                    Earn("tmpl", $"Template {TemplateNames[template]} was the last of the three");
                }
            }

            // Geography: border chains
            if (won && !game.IsTrip)
            {
                var route = me.Route.OfType<Tile>().ToList();
                var links = route.Where(Game.IsTransportation).Select(t => t.Name).ToList();
                if (links.Count >= 3)
                {
                    Earn("island", List(links));
                }
                if (route.Where(t => !Game.IsTransportation(t)).MaxBy(t => t.BordersISOs.Count(b => !b.StartsWith('$'))) is { } big
                    && big.BordersISOs.Count(b => !b.StartsWith('$')) is var borders && borders >= 8)
                {
                    Earn("big", $"{big.Name} has {borders} borders");
                }
                if (route.All(t => Landlocked.Contains(t.ISO)))
                {
                    Earn("land", "Every country on your route is landlocked");
                }
                if (route.FirstOrDefault(t => t.ISO is "SMR" or "VAT") is { } small)
                {
                    Earn("vatican", $"Your route went through {small.Name}");
                }
            }

            // Playing together
            if (game.Host == userId && ++hosted == 5)
            {
                Earn("host", "Your 5th hosted game to finish");
            }
            if (days.Add(DateOnly.FromDateTime(on)) && days.Count == 7)
            {
                Earn("regular", "Games on 7 different days");
            }
            foreach (var other in game.Players.Where(p => p.Id != userId && signedUp(p.Id)))
            {
                together[other.Id] = together.GetValueOrDefault(other.Id) + 1;
                if (together[other.Id] == 5)
                {
                    Earn("rival", $"5 games with {other.Name}");
                }
            }

            // Secret
            if (me.DiscardedWinner is { } bridge)
            {
                Earn("bridge", $"You discarded {bridge.Name}");
            }
        }

        void Track(string id, int have, int need, TileSet? deck = null, string[]? done = null)
        {
            if (!Has(id))
            {
                progress[id] = new AchievementProgress(id, Math.Min(have, need), need, deck, done);
            }
        }

        Track("globe", continentsWon.Count, GrandTour.Continents.Count);
        Track("flyer", tripsFinished, 10);
        Track("jet", tripDecks.Count, DestinationDecks.All.Count);
        Track("full", decks.Count, DestinationDecks.All.Count + GrandTour.Continents.Count);
        foreach (var (id, need) in Tiers)
        {
            // the current run counts towards a tier its deck hasn't earned yet
            if (runDeck is { } deck && !tiersEarned[id].Contains(deck))
            {
                progress[id] = new AchievementProgress(id, run, need, deck);
            }
        }
        Track("citizen", tiersEarned["local"].Count, 10);
        Track("triple", trailsWon.Count, TripleCrown.Length, done: [.. trailsWon]);
        Track("roll", winsInARow, 3);
        Track("tmpl", templatesWon.Count, TemplateNames.Length, done: [.. templatesWon.Select(t => TemplateNames[t])]);
        Track("host", hosted, 5);
        Track("regular", days.Count, 7);
        Track("rival", together.Values.DefaultIfEmpty().Max(), 5);
    }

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

    /// <summary>
    /// Where the trip achievements can be earned, from the deck data: decks with two or more morning-only places (Early
    /// bird) or evening-only places (Night owl), and for Dawn to dusk a morning-only place that borders an
    /// evening-only one in each deck that has such a pair.
    /// </summary>
    public static AchievementHints Hints { get; } = new(
        [.. DestinationDecks.All.Where(d => d.AmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. DestinationDecks.All.Where(d => d.PmOnlyCodes.Count >= 2).Select(d => d.TileSet)],
        [.. DestinationDecks.All.SelectMany(d => d.DistinctTiles
            .Where(am => d.AmOnlyCodes.Contains(am.ISO))
            .SelectMany(am => d.DistinctTiles.Where(pm => d.PmOnlyCodes.Contains(pm.ISO) && am.BordersISOs.Contains(pm.ISO)).Select(pm => new DawnPair(d.TileSet, am.Name, pm.Name)))
            .Take(1))]);
}

public sealed record DawnPair(TileSet TileSet, string Morning, string Evening);

public sealed record AchievementHints(TileSet[] EarlyBird, TileSet[] NightOwl, DawnPair[] DawnToDusk);
