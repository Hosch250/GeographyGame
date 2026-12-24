using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;

namespace GeographyGame.Games.Bots;

/// <summary>
/// A bot player. Both kinds think the same way and differ only in what they know (<see cref="Knowledge"/>):
/// <list type="bullet">
/// <item><b>Basic</b>: its own tiles and the discard piles. Every place it still needs looks equally easy to get,
/// except one on top of a discard pile. It takes a discard only when that clearly helps.</item>
/// <item><b>Counting</b>: also the deck's copy counts, the tiles buried in the discards and the tiles opponents took.
/// It prices places by how many copies could still turn up, takes a discard only when it beats the expected value of
/// a blind draw, and buries discards its opponents seem to want.</item>
/// </list>
/// </summary>
public sealed class Bot(Catalog catalog, bool counting)
{
    /// <summary>Which of the counting bot's advantages are on: p prices, d draw rule, b burying. For experiments.</summary>
    public static string Features { get; set; } = "pdb";
    private bool UsePrices => counting && Features.Contains('p');
    private bool UseDrawRule => counting && Features.Contains('d');
    private bool UseBury => counting && Features.Contains('b');

    /// <summary>How much better a discard must make the basic bot's route before it takes one instead of drawing.</summary>
    private const double BasicTakeMargin = 0.25;

    public bool Counting => counting;
    public string Name => counting ? "Counting" : "Basic";

    // ---- shared ----

    private int?[] Current(SeatView view) => [.. view.Me.Tiles.Select(catalog.IndexOf)];

    private Knowledge Know(SeatView view) => new(view, catalog, counting, UsePrices);

    /// <summary>The pile to discard to: the first empty one if any must be filled; otherwise the one whose top matters least.</summary>
    private DiscardToEnum PileToCover(SeatView view, Knowledge know, Func<int, double> valueToMe)
    {
        var piles = view.Discards;
        for (var k = 0; k < piles.Count; k++)
        {
            if (piles[k].Count == 0) return (DiscardToEnum)k;
        }

        var best = (Pile: 0, Score: double.PositiveInfinity);
        for (var k = 0; k < piles.Count; k++)
        {
            if (catalog.IndexOf(piles[k][^1]) is not int top) continue;
            var score = valueToMe(top);
            if (UseBury) score -= 0.5 * know.OpponentWant(catalog, top, view.Seat);
            if (score < best.Score) best = (k, score);
        }

        return (DiscardToEnum)best.Pile;
    }

    // ---- border chains and trips: a drawn tile swaps into the route ----

    /// <summary>
    /// Goal games: the goal is chosen before a single tile is dealt, so the bot keeps the one the most random winning
    /// routes meet on this deck.
    /// </summary>
    public static string ChooseGoal(TileSet tileSet, IReadOnlyList<DealtGoal> offer) =>
        offer.MaxBy(g => Game.CardOf(tileSet, g)?.Rate ?? 0)!.Id;

    /// <summary>How much a goal still to meet weighs against the places a route still needs, when the goal is wholly unmet.</summary>
    public static double GoalWeight { get; set; } = 2.0;

    /// <summary>
    /// Goal games: what the goal still to meet adds to the route's score, from none (met, or no goal) to
    /// <see cref="GoalWeight"/> (nothing toward it yet). A winning route that misses the goal so scores above 0 and
    /// the bot keeps looking.
    /// </summary>
    private double GoalGap(SeatView view, int?[] route)
    {
        if (view.Goal is not { } goal) return 0;
        var progress = goal.Judge(GoalRoute.From(view.TileSet, [.. route.Select(i => i is int t ? catalog.Tiles[t] : null)]));
        if (progress.Met) return 0;
        // overland counts transport tiles against a need of 0: each one is a step away
        var short_ = progress.Need > 0 ? Math.Clamp((progress.Need - progress.Have) / progress.Need, 0, 1) : Math.Min(1, progress.Have / 3);
        return GoalWeight * Math.Max(short_, 0.1);
    }

    /// <summary>The route's score now, goal included.</summary>
    private double Now(SeatView view, SwapPlan plan) => plan.Current + GoalGap(view, Current(view));

    /// <summary>The best stop for <paramref name="place"/> among <paramref name="stops"/>, and the route's score with it there, goal included.</summary>
    private (int Stop, double Score) BestWithGoal(SeatView view, SwapPlan plan, int place, IEnumerable<int> stops)
    {
        if (view.Goal is null) return plan.Best(place, stops);
        var current = Current(view);
        var best = (Stop: -1, Score: double.PositiveInfinity);
        foreach (var i in stops)
        {
            var route = (int?[])current.Clone();
            route[i] = place;
            var score = plan.With(i, place) + GoalGap(view, route);
            if (score < best.Score) best = (i, score);
        }

        return best;
    }

    private SwapPlan Plan(SeatView view, Knowledge know, int?[]? current = null)
    {
        var slots = view.Me.Slots;
        var destination = view.Destination;
        Func<int, int, bool> fits = destination is null || slots is null
            ? (_, _) => true
            : (i, t) => destination.FitsSlot(catalog.Tiles[t], slots[i]);
        return new SwapPlan(catalog, current ?? Current(view), fits, know.Price);
    }

    private IEnumerable<int> Stops(SeatView view, SwapPlan plan, int place, bool emptyOnly) =>
        Enumerable.Range(0, view.Me.Tiles.Length).Where(i => plan.Allowed(i, place) && (!emptyOnly || view.Me.Tiles[i] is null));

    /// <summary>Seeding: the empty stop to put the drawn tile in.</summary>
    public int SeedStop(SeatView view)
    {
        var know = Know(view);
        var plan = Plan(view, know);
        var place = catalog.IndexOf(view.Me.TileInHand)!.Value;
        var best = BestWithGoal(view, plan, place, Stops(view, plan, place, emptyOnly: true));
        if (best.Stop >= 0) return best.Stop;

        // no stop the planner likes; any empty stop the tile fits
        var slots = view.Me.Slots;
        return Enumerable.Range(0, view.Me.Tiles.Length).First(i =>
            view.Me.Tiles[i] is null && (slots is null || view.Destination!.FitsSlot(view.Me.TileInHand!, slots[i])));
    }

    public DrawFromEnum SwapDraw(SeatView view)
    {
        var know = Know(view);
        var plan = Plan(view, know);
        var current = Now(view, plan);
        var blocked = view.BlockedPiles();

        var take = (Pile: -1, Score: double.PositiveInfinity);
        for (var k = 0; k < view.Discards.Count; k++)
        {
            if (blocked[k] || view.Discards[k].Count == 0 || catalog.IndexOf(view.Discards[k][^1]) is not int top) continue;
            var score = Math.Min(current, BestWithGoal(view, plan, top, Stops(view, plan, top, false)).Score);
            if (score < take.Score) take = (k, score);
        }

        if (take.Pile < 0) return DrawFromEnum.Deck;

        double bar;
        if (UseDrawRule)
        {
            var odds = know.DrawOdds();
            bar = 0;
            var rest = 1.0;
            for (var t = 0; t < catalog.Count; t++)
            {
                if (odds[t] <= 0) continue;
                bar += odds[t] * Math.Min(current, BestWithGoal(view, plan, t, Stops(view, plan, t, false)).Score);
                rest -= odds[t];
            }

            bar += Math.Max(0, rest) * current;
        }
        else
        {
            bar = current - BasicTakeMargin;
        }

        return take.Score < bar - 1e-9 ? (DrawFromEnum)(take.Pile + 1) : DrawFromEnum.Deck;
    }

    /// <summary>After drawing: the stop to swap the tile in hand into, or null to discard it.</summary>
    public int? SwapStop(SeatView view)
    {
        var know = Know(view);
        var plan = Plan(view, know);
        var place = catalog.IndexOf(view.Me.TileInHand)!.Value;
        var best = BestWithGoal(view, plan, place, Stops(view, plan, place, false));
        if (best.Stop >= 0 && best.Score < Now(view, plan) - 1e-9) return best.Stop;
        if (!Stalled(view)) return null;

        // stalled: the drawn tile replaces a stop that doesn't link to both neighbours, better fit or not, until
        // the route gains a link; of those stops, the one the planner minds losing least
        var current = Current(view);
        var loose = Stops(view, plan, place, false).Where(i => current[i] != place && Loose(current, i));
        var escape = BestWithGoal(view, plan, place, loose);
        return escape.Stop >= 0 ? escape.Stop : null;
    }

    // ---- stall escape (border chains and trips) ----

    /// <summary>How many neighbouring stops of the route link to each other.</summary>
    private int Links(int?[] route)
    {
        var links = 0;
        for (var i = 0; i + 1 < route.Length; i++)
        {
            if (route[i] is int a && route[i + 1] is int b && catalog.AdjSet[a][b]) links++;
        }

        return links;
    }

    /// <summary>Whether a stop is empty or its place fails to link to a neighbour.</summary>
    private bool Loose(int?[] route, int i)
    {
        if (route[i] is not int t) return true;
        if (i > 0 && (route[i - 1] is not int before || !catalog.AdjSet[t][before])) return true;
        return i + 1 < route.Length && (route[i + 1] is not int after || !catalog.AdjSet[t][after]);
    }

    /// <summary>
    /// Stalled: in the last full pass through the deck (from one reshuffle to the next, or from the deal to the first)
    /// and since, the route never had more links than its best before that pass. Worked out from this seat's own
    /// placements in the activity log, walked back from the route it holds now.
    /// </summary>
    private bool Stalled(SeatView view)
    {
        var log = view.Activity.ToList();
        var last = log.FindLastIndex(a => a.Type == ActivityType.DeckReshuffled);
        if (last < 0) return false;
        var previous = last == 0 ? -1 : log.FindLastIndex(last - 1, a => a.Type == ActivityType.DeckReshuffled);

        // the most links the route has had since the previous reshuffle, against the most it had before it
        var route = Current(view);
        var recent = Links(route);
        var record = 0;
        for (var k = log.Count - 1; k >= 0; k--)
        {
            var a = log[k];
            if (a.Type != ActivityType.PlacedTile || a.PlayerId != view.Me.Id || a.Stop is not int stop || stop >= route.Length) continue;
            route[stop] = catalog.IndexOf(a.SwappedOut);
            var links = Links(route);
            if (k - 1 > previous) recent = Math.Max(recent, links);
            else record = Math.Max(record, links);
        }

        return recent <= record;
    }

    public DiscardToEnum SwapDiscard(SeatView view)
    {
        var know = Know(view);
        var plan = Plan(view, know);
        var now = Now(view, plan);
        return PileToCover(view, know, top => now - Math.Min(now, BestWithGoal(view, plan, top, Stops(view, plan, top, false)).Score));
    }

    // ---- trails and journeys: a placed tile stays put ----

    private RoutePlan RoutePlan(SeatView view, Knowledge know, int?[]? current = null) =>
        new(catalog, view.Route!, current ?? Current(view), know.Price);

    /// <summary>The route's score with the tile in its best open stop, or null if it has none (open stops come from the game's own check).</summary>
    private double? BestPlacement(SeatView view, RoutePlan plan, Tile tile, out int stop)
    {
        var open = view.OpenSlots(tile);
        stop = -1;
        if (open.Length == 0 || catalog.IndexOf(tile) is not int place) return null;
        var best = plan.Best(place, open);
        stop = best.Stop >= 0 ? best.Stop : open[0];
        return best.Stop >= 0 ? best.Score : plan.Current;
    }

    public DrawFromEnum RouteDraw(SeatView view)
    {
        var know = Know(view);
        var plan = RoutePlan(view, know);
        var current = plan.Current;
        var blocked = view.BlockedPiles();

        var take = (Pile: -1, Score: double.PositiveInfinity);
        for (var k = 0; k < view.Discards.Count; k++)
        {
            if (blocked[k] || view.Discards[k].Count == 0) continue;
            if (BestPlacement(view, plan, view.Discards[k][^1], out _) is double score && score < take.Score) take = (k, score);
        }

        if (take.Pile < 0) return DrawFromEnum.Deck;

        double bar;
        if (UseDrawRule)
        {
            // expected score after a blind draw: each place goes in its best stop if that helps (an approximation of the
            // game's own open-stop check, which needs the tile in hand), and weather or a dud leaves the route as it is
            var odds = know.DrawOdds();
            var lockedDay = view.LockedDay;
            var stops = plan.EmptyStops.Where(i => view.Route!.Slots[i].Day != lockedDay).ToArray();
            bar = 0;
            var rest = 1.0;
            for (var t = 0; t < catalog.Count; t++)
            {
                if (odds[t] <= 0) continue;
                bar += odds[t] * Math.Min(current, plan.Best(t, stops).Score);
                rest -= odds[t];
            }

            bar += Math.Max(0, rest) * current;
        }
        else
        {
            bar = current - BasicTakeMargin;
        }

        return take.Score < bar - 1e-9 ? (DrawFromEnum)(take.Pile + 1) : DrawFromEnum.Deck;
    }

    /// <summary>After drawing: the stop to place the tile in, or null to discard it.</summary>
    public int? RouteStop(SeatView view)
    {
        var know = Know(view);
        var plan = RoutePlan(view, know);
        return BestPlacement(view, plan, view.Me.TileInHand!, out var stop) is double score && score < plan.Current - 1e-9 ? stop : null;
    }

    public DiscardToEnum RouteDiscard(SeatView view)
    {
        var know = Know(view);
        var plan = RoutePlan(view, know);
        var stops = plan.EmptyStops.ToArray();
        return PileToCover(view, know, top => Math.Max(0, plan.Current - plan.Best(top, stops).Score));
    }

    /// <summary>
    /// Stuck: the placed tile to put back, the one whose loss leaves the best route, and the pile it goes on: the one
    /// whose top that route needs least, as with any discard.
    /// </summary>
    public (int Stop, DiscardToEnum Pile) RouteReturn(SeatView view)
    {
        var know = Know(view);
        var current = Current(view);
        var best = (Stop: -1, Score: double.PositiveInfinity);
        for (var i = 0; i < current.Length; i++)
        {
            if (current[i] is null) continue;
            var without = (int?[])current.Clone();
            without[i] = null;
            var score = RoutePlan(view, know, without).Current;
            if (score < best.Score) best = (i, score);
        }

        if (best.Stop < 0) best.Stop = Array.FindIndex(current, c => c is not null);
        var after = (int?[])current.Clone();
        after[best.Stop] = null;
        var plan = RoutePlan(view, know, after);
        var stops = plan.EmptyStops.ToArray();
        return (best.Stop, PileToCover(view, know, top => Math.Max(0, plan.Current - plan.Best(top, stops).Score)));
    }
}
