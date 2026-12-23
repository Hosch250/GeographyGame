namespace GeographyGame.Games.Bots;

/// <summary>
/// Border chains and trips (continent and destination games), where a drawn tile swaps into the route. Scores a route
/// by every winning route it could become: each stop it would still need costs that place's price, and the score is a
/// soft minimum over all of them, so a route with many nearly-finished ways to win scores better than one with a
/// single way. Lower is better; 0 is a winning route.
///
/// One forward and one backward pass make it O(1) to score the route with any place in any one stop, which is what
/// every decision asks: which stop to swap a tile into, which discard is worth taking, what a blind draw is worth.
/// </summary>
public sealed class SwapPlan
{
    private const double Tau = 0.35;

    private readonly int n;
    private readonly int types;
    private readonly double[] cost;
    private readonly bool[,] allowed;
    private readonly double[,] pre;
    private readonly double[,] suf;

    /// <summary>Per stop: the offset and sum of exp(-(pre + cost + suf) / tau) over every place, all at full price.</summary>
    private readonly double[] offset;
    private readonly double[] sumBase;

    public double Current { get; }

    /// <param name="current">The place in each stop, or null for an empty stop.</param>
    /// <param name="fits">Whether a place may stand in a stop (trip slots, and no transport at either end).</param>
    /// <param name="cost">The price of each place the route still needs.</param>
    public SwapPlan(Catalog catalog, int?[] current, Func<int, int, bool> fits, double[] cost)
    {
        n = current.Length;
        types = catalog.Count;
        this.cost = cost;
        allowed = Allowed(catalog, current, fits, cost);
        double Price(int i, int t) => current[i] == t ? 0 : cost[t];
        pre = Forward(catalog, allowed, Price);
        suf = Backward(catalog, allowed, Price);
        (offset, sumBase) = Sums();
        Current = With(0, current[0]);
    }

    /// <summary>Whether each place may stand in each stop: it fits, no transport at either end, and it's priced or there already.</summary>
    private static bool[,] Allowed(Catalog catalog, int?[] current, Func<int, int, bool> fits, double[] cost)
    {
        int n = current.Length, types = catalog.Count;
        var allowed = new bool[n, types];
        for (var i = 0; i < n; i++)
        {
            for (var t = 0; t < types; t++)
            {
                allowed[i, t] = fits(i, t) && ((i != 0 && i != n - 1) || !catalog.Transport[t]) && (current[i] == t || double.IsFinite(cost[t]));
            }
        }

        return allowed;
    }

    /// <summary>Per stop and place: the soft-minimum cost of the stops before it, ending next to that place.</summary>
    private static double[,] Forward(Catalog catalog, bool[,] allowed, Func<int, int, double> price)
    {
        int n = allowed.GetLength(0), types = allowed.GetLength(1);
        var pre = new double[n, types];
        var f = new double[n, types];
        var buffer = new double[types];
        for (var i = 0; i < n; i++)
        {
            for (var t = 0; t < types; t++)
            {
                if (!allowed[i, t])
                {
                    pre[i, t] = f[i, t] = double.PositiveInfinity;
                    continue;
                }

                if (i == 0)
                {
                    pre[i, t] = 0;
                }
                else
                {
                    var k = 0;
                    foreach (var s in catalog.Adj[t])
                    {
                        if (allowed[i - 1, s]) buffer[k++] = f[i - 1, s];
                    }

                    pre[i, t] = SoftMin(buffer, k);
                }

                f[i, t] = pre[i, t] + price(i, t);
            }
        }

        return pre;
    }

    /// <summary>Per stop and place: the soft-minimum cost of the stops after it, starting next to that place.</summary>
    private static double[,] Backward(Catalog catalog, bool[,] allowed, Func<int, int, double> price)
    {
        int n = allowed.GetLength(0), types = allowed.GetLength(1);
        var suf = new double[n, types];
        var buffer = new double[types];
        for (var i = n - 1; i >= 0; i--)
        {
            for (var t = 0; t < types; t++)
            {
                if (!allowed[i, t])
                {
                    suf[i, t] = double.PositiveInfinity;
                    continue;
                }

                if (i == n - 1)
                {
                    suf[i, t] = 0;
                    continue;
                }

                var k = 0;
                foreach (var s in catalog.Adj[t])
                {
                    if (allowed[i + 1, s]) buffer[k++] = price(i + 1, s) + suf[i + 1, s];
                }

                suf[i, t] = SoftMin(buffer, k);
            }
        }

        return suf;
    }

    /// <summary>Per stop: the offset that keeps the exponentials in range, and the sum of every place's term at full price.</summary>
    private (double[] Offset, double[] SumBase) Sums()
    {
        var off = new double[n];
        var sums = new double[n];
        for (var i = 0; i < n; i++)
        {
            var min = double.PositiveInfinity;
            for (var t = 0; t < types; t++)
            {
                min = Math.Min(min, pre[i, t] + cost[t] + suf[i, t]);
                min = Math.Min(min, pre[i, t] + suf[i, t]);
            }

            off[i] = double.IsFinite(min) ? min : 0;
            var sum = 0.0;
            for (var t = 0; t < types; t++)
            {
                var x = pre[i, t] + cost[t] + suf[i, t];
                sum += double.IsFinite(x) ? Math.Exp(-(x - off[i]) / Tau) : 0;
            }

            sums[i] = sum;
        }

        return (off, sums);
    }

    private double Term(int i, int t, double price)
    {
        var x = pre[i, t] + price + suf[i, t];
        return double.IsFinite(x) ? Math.Exp(-(x - offset[i]) / Tau) : 0;
    }

    /// <summary>The route's score with <paramref name="place"/> in stop <paramref name="i"/> (null: the stop empty) and every other stop as it is.</summary>
    public double With(int i, int? place)
    {
        var sum = sumBase[i];
        if (place is int x && allowed[i, x])
        {
            sum = Math.Max(0, sum - Term(i, x, cost[x])) + Term(i, x, 0);
        }

        return sum > 0 ? offset[i] - Tau * Math.Log(sum) : double.PositiveInfinity;
    }

    /// <summary>The best stop for <paramref name="place"/> among <paramref name="stops"/>, and the route's score with it there.</summary>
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

    public bool Allowed(int i, int place) => allowed[i, place];

    private static double SoftMin(double[] xs, int k)
    {
        var min = double.PositiveInfinity;
        for (var j = 0; j < k; j++) min = Math.Min(min, xs[j]);
        if (!double.IsFinite(min)) return double.PositiveInfinity;
        var sum = 0.0;
        for (var j = 0; j < k; j++) sum += Math.Exp(-(xs[j] - min) / Tau);
        return min - Tau * Math.Log(sum);
    }
}
