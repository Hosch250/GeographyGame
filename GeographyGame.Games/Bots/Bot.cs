using GeographyGame.Games.Decks;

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
        var best = plan.Best(place, Stops(view, plan, place, emptyOnly: true));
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
        var current = plan.Current;
        var blocked = view.BlockedPiles();

        var take = (Pile: -1, Score: double.PositiveInfinity);
        for (var k = 0; k < view.Discards.Count; k++)
        {
            if (blocked[k] || view.Discards[k].Count == 0 || catalog.IndexOf(view.Discards[k][^1]) is not int top) continue;
            var score = Math.Min(current, plan.Best(top, Stops(view, plan, top, false)).Score);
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
                bar += odds[t] * Math.Min(current, plan.Best(t, Stops(view, plan, t, false)).Score);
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
        var best = plan.Best(place, Stops(view, plan, place, false));
        return best.Stop >= 0 && best.Score < plan.Current - 1e-9 ? best.Stop : null;
    }

    public DiscardToEnum SwapDiscard(SeatView view)
    {
        var know = Know(view);
        var plan = Plan(view, know);
        return PileToCover(view, know, top => plan.Current - Math.Min(plan.Current, plan.Best(top, Stops(view, plan, top, false)).Score));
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

    /// <summary>Stuck: the placed tile to put back, the one whose loss leaves the best route.</summary>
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
        var pile = view.Discards.FirstIndexOf(p => p.Count == 0);
        return (best.Stop, (DiscardToEnum)(pile >= 0 ? pile : 0));
    }
}
