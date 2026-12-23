using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Bots;

/// <summary>
/// Trails and journeys, where a placed tile stays put. Scores a route like <see cref="SwapPlan"/>: every way it could
/// still be finished costs the prices of the places its empty stops need, and the score is a soft minimum over all of
/// them (lower is better). A forward and a backward pass over (place, stage reached) states make it cheap to score the
/// route with any place added to any empty stop.
/// </summary>
public sealed class RoutePlan
{
    private readonly int n;
    private readonly int types;
    private readonly int stages;
    private readonly double[] weight;
    private readonly bool[] filled;

    // [stop][place * stages + stage]
    private readonly double[][] fwd;
    private readonly double[][] bwd;

    private const double Tau = 0.25;

    public double Mass { get; }

    /// <summary>The route's score: lower is better.</summary>
    public double Current => Mass > 0 ? -Tau * Math.Log(Mass) : double.PositiveInfinity;

    public RoutePlan(Catalog catalog, RouteDeck route, int?[] current, double[] price)
    {
        n = current.Length;
        types = catalog.Count;
        weight = [.. price.Select(p => Math.Exp(-p / Tau))];
        var places = catalog.Tiles.Select(route.PlaceOf).ToArray();
        var trail = route.Kind == RouteDeckKind.Trail;
        stages = route.Sections.Count + 1;
        int StageOf(int t) => trail && places[t].Section is int s ? s : -1;

        filled = [.. current.Select(c => c is not null)];
        var fits = new bool[n, types];
        for (var i = 0; i < n; i++)
        {
            for (var t = 0; t < types; t++)
            {
                fits[i, t] = current[i] is int c ? c == t : route.KindFits(places[t], route.Slots[i]) && weight[t] > 0;
            }
        }

        fwd = Forward(catalog, fits, StageOf);
        bwd = Backward(catalog, fits, StageOf);
        Mass = fwd[n - 1].Sum();
    }

    /// <summary>A placed tile counts as given; an empty stop costs the weight of the place that would fill it.</summary>
    private double W(int i, int t) => filled[i] ? 1 : weight[t];

    private double[][] NewStates() => [.. Enumerable.Range(0, n).Select(_ => new double[types * stages])];

    /// <summary>Per stop and state: the total weight of the ways to reach it from the first stop, never going back a stage.</summary>
    private double[][] Forward(Catalog catalog, bool[,] fits, Func<int, int> stageOf)
    {
        var fwd = NewStates();
        for (var t = 0; t < types; t++)
        {
            if (!fits[0, t]) continue;
            var s = Math.Max(0, stageOf(t));
            fwd[0][t * stages + s] = W(0, t);
        }

        for (var i = 1; i < n; i++)
        {
            for (var p = 0; p < types; p++)
            {
                for (var s = 0; s < stages; s++)
                {
                    var m = fwd[i - 1][p * stages + s];
                    if (m == 0) continue;
                    foreach (var q in catalog.Adj[p])
                    {
                        if (!fits[i, q]) continue;
                        var qs = stageOf(q);
                        if (qs >= 0 && qs < s) continue;
                        fwd[i][q * stages + Math.Max(s, qs)] += m * W(i, q);
                    }
                }
            }
        }

        return fwd;
    }

    /// <summary>Per stop and state: the total weight of the ways on from it to the last stop.</summary>
    private double[][] Backward(Catalog catalog, bool[,] fits, Func<int, int> stageOf)
    {
        var bwd = NewStates();
        for (var x = 0; x < types * stages; x++) bwd[n - 1][x] = 1;
        for (var i = n - 2; i >= 0; i--)
        {
            for (var p = 0; p < types; p++)
            {
                for (var s = 0; s < stages; s++)
                {
                    var sum = 0.0;
                    foreach (var q in catalog.Adj[p])
                    {
                        if (!fits[i + 1, q]) continue;
                        var qs = stageOf(q);
                        if (qs >= 0 && qs < s) continue;
                        sum += W(i + 1, q) * bwd[i + 1][q * stages + Math.Max(s, qs)];
                    }

                    bwd[i][p * stages + s] = sum;
                }
            }
        }

        return bwd;
    }

    /// <summary>The route's score with <paramref name="place"/> added to empty stop <paramref name="i"/>.</summary>
    public double With(int i, int place)
    {
        if (filled[i] || weight[place] <= 0) return double.PositiveInfinity;
        var m = 0.0;
        for (var s = 0; s < stages; s++)
        {
            m += fwd[i][place * stages + s] * bwd[i][place * stages + s];
        }

        m /= weight[place];
        return m > 0 ? -Tau * Math.Log(m) : double.PositiveInfinity;
    }

    public (int Stop, double Score) Best(int place, IEnumerable<int> stops)
    {
        var best = (Stop: -1, Score: double.PositiveInfinity);
        foreach (var i in stops)
        {
            var score = With(i, place);
            if (score < best.Score) best = (i, score);
        }

        return best;
    }

    public IEnumerable<int> EmptyStops => Enumerable.Range(0, n).Where(i => !filled[i]);
}
