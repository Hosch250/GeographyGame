namespace GeographyGame.Games.Goals;

/// <summary>One tile of a route, with the facts the goal cards read.</summary>
public sealed record GoalStop(Tile Tile, PlaceFacts Facts)
{
    public string Code => Tile.ISO;
    public bool IsTransport => Game.IsTransportation(Tile);
}

/// <summary>
/// A route as the goal cards see it: its ten slots in order (empty while seeding), and its distinct places, since
/// goals count places, not tiles, and transport tiles are never places.
/// </summary>
public sealed class GoalRoute
{
    public IReadOnlyList<GoalStop?> Stops { get; }

    /// <summary>Each place once, in route order, without transport tiles.</summary>
    public IReadOnlyList<GoalStop> Places { get; }

    public GoalRoute(IReadOnlyList<GoalStop?> stops)
    {
        Stops = stops;
        Places = [.. stops.OfType<GoalStop>().Where(s => !s.IsTransport).DistinctBy(s => s.Code)];
    }

    /// <summary>The route of <paramref name="tiles"/> on <paramref name="tileSet"/>. A place missing from the facts has none.</summary>
    public static GoalRoute From(TileSet tileSet, IReadOnlyList<Tile?> tiles) =>
        new([.. tiles.Select(t => t is null ? null : new GoalStop(t, GoalFacts.For(tileSet, t.ISO) ?? PlaceFacts.Transport(t.Name)))]);

    /// <summary>True when stops <paramref name="i"/> and i + 1 are places that border each other, with no transport between.</summary>
    public bool Linked(int i) =>
        i >= 0 && i + 1 < Stops.Count
        && Stops[i] is { IsTransport: false } a && Stops[i + 1] is { IsTransport: false } b
        && a.Tile.BordersISOs.Contains(b.Code);
}

/// <summary>
/// How far a route is toward a goal: whether it is met, the count (or total, or span) it has against what it needs,
/// and the places (or transport tiles) that count.
/// </summary>
public sealed record GoalProgress(bool Met, double Have, double Need, string[] Counting);
