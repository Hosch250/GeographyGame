
namespace GeographyGame.Games.Bots;

/// <summary>
/// What a bot believes about where the places are. Both bots see their own tiles and every tile in the discard piles.
/// The counting bot also knows the deck's printed copy counts and remembers which tiles opponents took from the
/// discards and haven't thrown back, so it knows how many copies of each place could still turn up.
/// </summary>
public sealed class Knowledge
{
    /// <summary>The price of a place sitting on top of a discard pile: it can be taken next turn.</summary>
    public const double TopPrice = 0.5;

    /// <summary>The counting bot's price for a place with no unseen copies: only a reshuffle brings one back.</summary>
    public static double Dead { get; set; } = 4;

    /// <summary>How strongly the counting bot's prices follow unseen copies (0: not at all). For experiments.</summary>
    public static double Pow { get; set; } = 1;

    /// <summary>
    /// How strongly the counting bot assumes well-connected places sit in opponents' routes rather than the deck
    /// (0: unseen copies are spread evenly). Without it, copy counts mislead the bot in 4-player trips. For experiments.
    /// </summary>
    public static double Hold { get; set; } = 2;

    public bool Counting { get; }

    /// <summary>The price of each place the route still needs (lower: easier to get).</summary>
    public double[] Price { get; }

    /// <summary>Counting bot only: copies of each place that could still be drawn, as far as it can tell.</summary>
    public double[] Unseen { get; }

    /// <summary>Counting bot only: tiles that are drawn but never held (route games' weather).</summary>
    public double UnseenWeather { get; }

    /// <summary>Counting bot only: per opponent, the tiles it is known to hold.</summary>
    public int[][] OpponentHolds { get; }

    public bool[] OnTop { get; }

    public Knowledge(SeatView view, Catalog catalog, bool counting, bool usePrices = true)
    {
        Counting = counting;
        var types = catalog.Count;
        OnTop = TopOfPiles(view, catalog);
        Price = new double[types];
        Unseen = new double[types];
        OpponentHolds = [.. Enumerable.Range(0, view.PlayerCount).Select(_ => new int[types])];
        if (!counting)
        {
            for (var t = 0; t < types; t++) Price[t] = OnTop[t] ? TopPrice : 1;
            return;
        }

        CountHolds(view, catalog, OpponentHolds);
        CountUnseen(view, catalog, OpponentHolds, Unseen);

        // weather that has struck has left the game
        var struck = view.Activity.Count(a => a.Type == ActivityType.WeatherStruck);
        UnseenWeather = Math.Max(0, catalog.WeatherCopies - struck);

        if (Hold > 0) DiscountRouteCopies(view, catalog, OpponentHolds, Unseen);

        var mean = Unseen.Average();
        for (var t = 0; t < types; t++)
        {
            Price[t] = OnTop[t] ? TopPrice : !usePrices ? 1 : Unseen[t] <= 0 ? Dead : Math.Clamp(Math.Pow(Math.Max(mean, 0.5) / Unseen[t], Pow), 0.6, 3);
        }
    }

    /// <summary>Whether each place is on top of a discard pile the seat may take from.</summary>
    private static bool[] TopOfPiles(SeatView view, Catalog catalog)
    {
        var onTop = new bool[catalog.Count];
        var blocked = view.BlockedPiles();
        foreach (var (pile, k) in view.Discards.Select((p, k) => (p, k)))
        {
            if (pile.Count > 0 && catalog.IndexOf(pile[^1]) is int t && !blocked[k]) onTop[t] = true;
        }

        return onTop;
    }

    /// <summary>The tiles each opponent took from a pile and hasn't thrown away again.</summary>
    private static void CountHolds(SeatView view, Catalog catalog, int[][] opponentHolds)
    {
        foreach (var a in view.Activity)
        {
            var who = view.SeatOf(a.PlayerId);
            if (who < 0 || who == view.Seat || catalog.IndexOf(a.Tile) is not int t) continue;
            var holds = opponentHolds[who];
            switch (a.Type)
            {
                case ActivityType.TookFromDiscard:
                    holds[t]++;
                    break;
                case ActivityType.Discarded or ActivityType.ReturnedTile when holds[t] > 0:
                    holds[t]--;
                    break;
            }
        }
    }

    /// <summary>Each place's copies less those in the seat's route and hand, on the piles, and known to be held.</summary>
    private static void CountUnseen(SeatView view, Catalog catalog, int[][] opponentHolds, double[] unseen)
    {
        var types = catalog.Count;
        for (var t = 0; t < types; t++) unseen[t] = catalog.Copies[t];
        void See(Tile? tile)
        {
            if (catalog.IndexOf(tile) is int t) unseen[t]--;
        }

        foreach (var tile in view.Me.Tiles) See(tile);
        See(view.Me.TileInHand);
        foreach (var tile in view.Discards.SelectMany(p => p)) See(tile);
        foreach (var holds in opponentHolds)
        {
            for (var t = 0; t < types; t++) unseen[t] -= holds[t];
        }

        for (var t = 0; t < types; t++) unseen[t] = Math.Max(0, unseen[t]);
    }

    /// <summary>
    /// Unseen copies are in the deck or in opponents' routes, and opponents keep the well-connected places they need:
    /// discounts each place's unseen copies by how likely they are to be sitting in a route instead.
    /// </summary>
    private static void DiscountRouteCopies(SeatView view, Catalog catalog, int[][] opponentHolds, double[] unseen)
    {
        var inRoutes = 0.0;
        for (var p = 0; p < view.PlayerCount; p++)
        {
            if (p != view.Seat) inRoutes += view.Me.Tiles.Length - opponentHolds[p].Sum();
        }

        var unseenTotal = unseen.Sum();
        var inDeck = Math.Max(1, unseenTotal - inRoutes);
        var meanDeg = catalog.Adj.Average(a => a.Length);
        for (var t = 0; t < catalog.Count; t++)
        {
            var pull = Math.Pow(catalog.Adj[t].Length / meanDeg, Hold);
            unseen[t] *= inDeck / (inDeck + Math.Max(0, inRoutes) * pull);
        }
    }

    /// <summary>Counting bot: the chance the next blind draw is each place (weather takes the rest).</summary>
    public double[] DrawOdds()
    {
        var total = Unseen.Sum() + UnseenWeather;
        return [.. Unseen.Select(u => total > 0 ? u / total : 0)];
    }

    /// <summary>Counting bot: how much opponents seem to want a place, from the tiles they took (0 to 1).</summary>
    public double OpponentWant(Catalog catalog, int place, int mySeat)
    {
        var want = 0.0;
        for (var p = 0; p < OpponentHolds.Length; p++)
        {
            if (p == mySeat) continue;
            var holds = OpponentHolds[p];
            for (var t = 0; t < holds.Length; t++)
            {
                if (holds[t] > 0 && (t == place || catalog.AdjSet[t][place])) want += holds[t];
            }
        }

        return Math.Min(1, want / 2);
    }
}
