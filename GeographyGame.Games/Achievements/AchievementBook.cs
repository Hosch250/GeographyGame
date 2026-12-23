namespace GeographyGame.Games.Achievements;

/// <summary>
/// A player's achievements, worked out from their finished Grand Tour games in the order they ended. Free play games,
/// games still going and games the player left earn nothing, as for the passport's stamps. The ids match the client's
/// catalog (client/src/achievements/catalog.ts), which holds the names and rules shown to players. Each category's
/// rule is in Rules/.
/// </summary>
public sealed partial class AchievementBook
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

    /// <summary>The timeline's eras, by first year, negative for BC.</summary>
    public static readonly (int From, string Name)[] Eras =
    [
        (int.MinValue, "Before 500 BC"), (-500, "500 BC to AD 500"), (500, "500 to 1000"), (1000, "1000 to 1500"),
        (1500, "1500 to 1750"), (1750, "1750 to 1950"),
    ];

    /// <summary>The era a year falls in, as an index into <see cref="Eras"/>.</summary>
    public static int EraOf(int year) => Array.FindLastIndex(Eras, e => year >= e.From);

    /// <summary>Where exactly?: debated places a winning route needs.</summary>
    public const int DebatedNeed = 3;

    /// <summary>Off the beaten track: the most links a single-copy place can have.</summary>
    public const int OffbeatLinks = 3;

    /// <summary>
    /// Places whose location is debated, by Grand Tour id and tile code, for Where exactly?: the routes with at least
    /// <see cref="DebatedNeed"/> of them. They come from the <c>where: true</c> entries in each route module's
    /// <c>history</c> (tools/decks/routes/export-debated.mjs writes AchievementBook.Debated.cs).
    /// </summary>
    public static readonly IReadOnlyDictionary<string, IReadOnlySet<string>> Debated = AllDebated()
        .Where(e => e.Value.Count >= DebatedNeed)
        .ToDictionary(e => e.Key, e => (IReadOnlySet<string>)e.Value);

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

    private void Run(Guid userId, List<GameReview> games, Func<Guid, bool> signedUp)
    {
        // in this order, which is the order achievements earned in one game are listed
        AchievementRule[] rules =
        [
            new PassportRule(),
            new HomeTurfRule(),
            new TrailsRule(),
            new WinningWellRule(),
            new TripsRule(),
            new GeographyRule(),
            new OffTheBeatenTrackRule(),
            new HistoryRule(),
            new PlayingTogetherRule(signedUp),
            new SecretRule(),
        ];

        foreach (var game in games)
        {
            var seen = new FinishedGame(game, userId);
            foreach (var rule in rules)
            {
                rule.See(seen, this);
            }
        }

        foreach (var rule in rules)
        {
            rule.Track(this);
        }
    }

    /// <summary>
    /// Earns <paramref name="id"/> in <paramref name="game"/>, unless it's already earned: for that deck, when it's
    /// earned once for each deck (home turf tiers, Off the beaten track).
    /// </summary>
    internal void Earn(FinishedGame game, string id, string? why = null, TileSet? deck = null)
    {
        if (deck is null ? !Has(id) : !earned.Any(e => e.Id == id && e.Deck == deck))
        {
            earned.Add(new AchievementEarned(id, game.Game.Id, game.On, why, deck));
        }
    }

    /// <summary>Records progress on <paramref name="id"/>, unless it's already earned.</summary>
    internal void Track(string id, int have, int need, TileSet? deck = null, string[]? done = null)
    {
        if (!Has(id))
        {
            progress[id] = new AchievementProgress(id, Math.Min(have, need), need, deck, done);
        }
    }

    /// <summary>Records progress as given, earned or not: a home turf tier's current run.</summary>
    internal void SetProgress(AchievementProgress p) => progress[p.Id] = p;

    internal static string List(IEnumerable<string> names)
    {
        var all = names.ToList();
        return all.Count < 2 ? string.Concat(all) : $"{string.Join(", ", all[..^1])} and {all[^1]}";
    }
}
