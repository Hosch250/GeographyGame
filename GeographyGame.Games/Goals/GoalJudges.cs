using System.Text.RegularExpressions;

namespace GeographyGame.Games.Goals;

/// <summary>The building blocks the goal cards are made of. Each returns a judge of a route's progress.</summary>
internal static partial class GoalJudges
{
    public const double Million = 1_000_000;

    /// <summary>At least <paramref name="k"/> places that pass <paramref name="test"/>.</summary>
    public static Func<GoalRoute, GoalProgress> Count(Func<PlaceFacts, bool> test, int k) => route =>
    {
        var hits = route.Places.Where(p => test(p.Facts)).Select(p => p.Code).ToArray();
        return new(hits.Length >= k, hits.Length, k, hits);
    };

    /// <summary>The places' values add up to <paramref name="target"/>, each place once.</summary>
    public static Func<GoalRoute, GoalProgress> Total(Func<PlaceFacts, double?> value, double target) => route =>
    {
        var counted = route.Places.Where(p => value(p.Facts) > 0).ToArray();
        var sum = counted.Sum(p => value(p.Facts)!.Value);
        return new(sum >= target, sum, target, [.. counted.Select(p => p.Code)]);
    };

    /// <summary>At least <paramref name="k"/> different values among the places.</summary>
    public static Func<GoalRoute, GoalProgress> Distinct(Func<PlaceFacts, IEnumerable<string>> values, int k) => route =>
    {
        var seen = new HashSet<string>();
        var counting = new List<string>();
        foreach (var place in route.Places)
        {
            var added = false;
            foreach (var v in values(place.Facts)) added |= seen.Add(v);
            if (added) counting.Add(place.Code);
        }
        return new(seen.Count >= k, seen.Count, k, [.. counting]);
    };

    /// <summary>At least <paramref name="k"/> places with a value in common.</summary>
    public static Func<GoalRoute, GoalProgress> Share(Func<PlaceFacts, IEnumerable<string>> values, int k) => route =>
    {
        var best = route.Places
            .SelectMany(p => values(p.Facts).Distinct().Select(v => (v, p.Code)))
            .GroupBy(x => x.v, x => x.Code)
            .OrderByDescending(g => g.Count())
            .FirstOrDefault()?.ToArray() ?? [];
        return new(best.Length >= k, best.Length, k, best);
    };

    /// <summary>The longest stretch of linked stops in a row, each with a value, that <paramref name="continues"/> from one stop to the next.</summary>
    private static Func<GoalRoute, GoalProgress> Run(Func<PlaceFacts, bool> has, Func<PlaceFacts, PlaceFacts, bool> continues, int k) => route =>
    {
        List<string> best = [], run = [];
        for (var i = 0; i < route.Stops.Count; i++)
        {
            if (route.Stops[i] is not { IsTransport: false } stop || !has(stop.Facts)) { run = []; continue; }
            if (run.Count > 0 && !(route.Linked(i - 1) && continues(route.Stops[i - 1]!.Facts, stop.Facts))) run = [];
            run.Add(stop.Code);
            if (run.Count > best.Count) best = [.. run];
        }
        return new(best.Count >= k, best.Count, k, [.. best]);
    };

    /// <summary><paramref name="k"/> linked stops in a row, each with a higher value than the last.</summary>
    public static Func<GoalRoute, GoalProgress> Ladder(Func<PlaceFacts, double?> value, int k) =>
        Run(f => value(f) is not null, (a, b) => value(b) > value(a), k);

    /// <summary><paramref name="k"/> linked stops in a row with the same value.</summary>
    public static Func<GoalRoute, GoalProgress> SameRun(Func<PlaceFacts, string?> value, int k) =>
        Run(f => value(f) is not null, (a, b) => value(a) == value(b), k);

    /// <summary>At least <paramref name="k"/> pairs of linked neighbouring stops that pass <paramref name="test"/>.</summary>
    public static Func<GoalRoute, GoalProgress> Links(Func<PlaceFacts, PlaceFacts, bool> test, int k) => route =>
    {
        var links = 0;
        var counting = new List<string>();
        for (var i = 0; i + 1 < route.Stops.Count; i++)
        {
            if (!route.Linked(i) || !test(route.Stops[i]!.Facts, route.Stops[i + 1]!.Facts)) continue;
            links++;
            counting.Add(route.Stops[i]!.Code);
            counting.Add(route.Stops[i + 1]!.Code);
        }
        return new(links >= k, links, k, [.. counting.Distinct()]);
    };

    /// <summary>One place that passes <paramref name="first"/> and another that passes <paramref name="second"/>.</summary>
    public static Func<GoalRoute, GoalProgress> Pair(Func<PlaceFacts, bool> first, Func<PlaceFacts, bool> second) => route =>
    {
        foreach (var a in route.Places.Where(p => first(p.Facts)))
            foreach (var b in route.Places.Where(p => p != a && second(p.Facts)))
                return new(true, 2, 2, [a.Code, b.Code]);
        var half = route.Places.FirstOrDefault(p => first(p.Facts) || second(p.Facts));
        return half is null ? new(false, 0, 2, []) : new(false, 1, 2, [half.Code]);
    };

    /// <summary>One place under <paramref name="cold"/> °C and another over <paramref name="hot"/> °C in the same month.</summary>
    public static Func<GoalRoute, GoalProgress> HotAndCold(double cold, double hot) => route =>
    {
        GoalProgress? partial = null;
        for (var m = 0; m < 12; m++)
        {
            var month = m;
            var progress = Pair(f => f.Temperature?[month] < cold, f => f.Temperature?[month] > hot)(route);
            if (progress.Met) return progress;
            if (partial is null || progress.Have > partial.Have) partial = progress;
        }
        return partial!;
    };

    /// <summary>The capitals' clocks are at least <paramref name="hours"/> apart.</summary>
    public static Func<GoalRoute, GoalProgress> TimeSpan(double hours) => route =>
    {
        var zoned = route.Places.Where(p => p.Facts.CapitalUtc is not null).ToArray();
        if (zoned.Length < 2) return new(false, 0, hours, []);
        var east = zoned.MaxBy(p => p.Facts.CapitalUtc)!;
        var west = zoned.MinBy(p => p.Facts.CapitalUtc)!;
        var span = east.Facts.CapitalUtc!.Value - west.Facts.CapitalUtc!.Value;
        return new(span >= hours, span, hours, [west.Code, east.Code]);
    };

    /// <summary>At least <paramref name="k"/> different seas or oceans among the transport tiles.</summary>
    public static Func<GoalRoute, GoalProgress> Seas(int k) => route =>
    {
        var seas = route.Stops.OfType<GoalStop>().Where(s => s.IsTransport && SeaName().IsMatch(s.Tile.Name))
            .Select(s => s.Code).Distinct().ToArray();
        return new(seas.Length >= k, seas.Length, k, seas);
    };

    /// <summary>No transport tiles at all (the route must still be complete to win).</summary>
    public static GoalProgress Overland(GoalRoute route)
    {
        var transport = route.Stops.OfType<GoalStop>().Where(s => s.IsTransport).Select(s => s.Code).ToArray();
        return new(transport.Length == 0, transport.Length, 0, transport);
    }

    public static bool ExportsOre(PlaceFacts f) => f.ExportGoods.Any(g => Ore().IsMatch(g));

    [GeneratedRegex(@"Sea|Ocean|Gulf|Strait|Channel|Bay")]
    private static partial Regex SeaName();

    [GeneratedRegex(@"\bores?\b")]
    private static partial Regex Ore();
}
