using GeographyGame.Games;

namespace GeographyGame.CoreTests;

/// <summary>Made-up tiles, so the rules are tested without depending on what is in a real deck.</summary>
internal static class Tiles
{
    /// <summary>Tiles that link to nothing.</summary>
    public static Tile[] Loose(string prefix, int count) =>
        [.. Enumerable.Range(0, count).Select(i => new Tile($"{prefix}{i}", $"{prefix}{i}", 1, []))];

    /// <summary>A tile for each code, each linking to the one before it and the one after it.</summary>
    public static Tile[] Linked(params string[] codes) =>
        [.. codes.Select((code, i) => new Tile(code, code, 1, [.. new[] { i - 1, i + 1 }.Where(n => n >= 0 && n < codes.Length).Select(n => codes[n])]))];

    /// <summary>Ten linked stops, a full continent route, with transport links at the given stops.</summary>
    public static Tile[] LinkedRoute(params int[] transportAt) =>
        Linked([.. Enumerable.Range(0, 10).Select(i => transportAt.Contains(i) ? $"$S{i}" : $"S{i}")]);

    /// <summary>The same tiles without the link between stop <paramref name="stop"/> and the next.</summary>
    public static Tile[] WithoutLinkAfter(Tile[] route, int stop)
    {
        var (a, b) = (route[stop], route[stop + 1]);
        return [.. route.Select(t =>
            t == a ? new Tile(a.Name, a.ISO, 1, [.. a.BordersISOs.Where(code => code != b.ISO)])
            : t == b ? new Tile(b.Name, b.ISO, 1, [.. b.BordersISOs.Where(code => code != a.ISO)])
            : t)];
    }

    /// <summary>The order that deals each player their own tiles when they draw in turn.</summary>
    public static Tile[] DealtInTurn(params Tile[][] players) =>
        [.. Enumerable.Range(0, players[0].Length).SelectMany(round => players.Select(tiles => tiles[round]))];
}
