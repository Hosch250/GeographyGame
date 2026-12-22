using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Bots;

/// <summary>
/// The deck's places as a player sees them on the map: each place, what it borders and whether it's a transport link.
/// <see cref="Copies"/> is the printed copy count, which only the counting bot reads.
/// </summary>
public sealed class Catalog
{
    public TileSet TileSet { get; }
    public Tile[] Tiles { get; }
    public int[] Copies { get; }
    public bool[] Transport { get; }
    public int[][] Adj { get; }
    public bool[][] AdjSet { get; }

    /// <summary>Route games: copies of weather tiles in the deck. They are drawn but never held.</summary>
    public int WeatherCopies { get; }

    private readonly Dictionary<string, int> index;

    public Catalog(TileSet tileSet, IEnumerable<Tile> deck, RouteDeck? route)
    {
        TileSet = tileSet;
        var distinct = deck.DistinctBy(t => t.ISO).ToList();
        WeatherCopies = route is null ? 0 : distinct.Where(route.IsWeather).Sum(t => t.CountInDeck);
        Tiles = [.. distinct.Where(t => route is null || !route.IsWeather(t))];
        index = Tiles.Select((t, i) => (t.ISO, i)).ToDictionary(p => p.ISO, p => p.i);
        Copies = [.. Tiles.Select(t => t.CountInDeck)];
        Transport = [.. Tiles.Select(Game.IsTransportation)];
        Adj = [.. Tiles.Select(t => t.BordersISOs.Where(index.ContainsKey).Select(b => index[b]).Distinct().ToArray())];
        AdjSet = [.. Adj.Select(a => { var s = new bool[Tiles.Length]; foreach (var j in a) s[j] = true; return s; })];
    }

    private static readonly System.Collections.Concurrent.ConcurrentDictionary<TileSet, Catalog> cache = new();

    /// <summary>The catalog for a tile set, built once.</summary>
    public static Catalog For(TileSet tileSet) => cache.GetOrAdd(tileSet, ts =>
    {
        var route = RouteDecks.For(ts);
        IEnumerable<Tile> tiles = ts switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.DistinctTiles,
            TileSet.SouthAmerica => SouthAmericaDeck.DistinctTiles,
            TileSet.Europe => EuropeDeck.DistinctTiles,
            TileSet.Africa => AfricaDeck.DistinctTiles,
            TileSet.Asia => AsiaDeck.DistinctTiles,
            TileSet.Oceania => OceaniaDeck.DistinctTiles,
            _ => DestinationDecks.For(ts)?.DistinctTiles ?? route?.Places.Select(p => p.Tile) ?? EmpireDecks.For(ts)?.DistinctTiles
                ?? throw new ArgumentException($"Unknown tile set {ts}"),
        };
        return new Catalog(ts, tiles, route);
    });

    public int Count => Tiles.Length;

    public int? IndexOf(Tile? tile) => tile is not null && index.TryGetValue(tile.ISO, out var i) ? i : null;
}
