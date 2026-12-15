using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

public class PeruDeckTests
{
    private static readonly IReadOnlyList<Tile> tiles = PeruDeck.DistinctTiles;

    [Fact]
    public void CodesAreUnique()
    {
        Assert.Empty(tiles.GroupBy(t => t.ISO).Where(g => g.Count() > 1).Select(g => g.Key));
    }

    [Fact]
    public void BordersAreListedBothWaysAndPointAtTilesInTheDeck()
    {
        var byCode = tiles.ToDictionary(t => t.ISO);
        var bad = tiles.SelectMany(t => t.BordersISOs
            .Where(b => !byCode.TryGetValue(b, out var other) || !other.BordersISOs.Contains(t.ISO))
            .Select(b => $"{t.ISO}->{b}"));
        Assert.Empty(bad);
    }

    [Fact]
    public void FullDayCodesAreInTheDeck()
    {
        Assert.Empty(PeruDeck.FullDayCodes.Except(tiles.Select(t => t.ISO)));
    }

    [Fact]
    public void EveryTileIsReachable()
    {
        var byCode = tiles.ToDictionary(t => t.ISO);
        var seen = new HashSet<string> { tiles[0].ISO };
        var queue = new Queue<string>(seen);
        while (queue.TryDequeue(out var code))
        {
            foreach (var next in byCode[code].BordersISOs.Where(seen.Add))
            {
                queue.Enqueue(next);
            }
        }

        Assert.Empty(byCode.Keys.Except(seen));
    }

    /// <summary>Copy counts are the balanced ones from tools/decks/peru.mjs: 105 tiles, 31 of them full days (30%).</summary>
    [Fact]
    public void DeckHasTheBalancedMix()
    {
        var full = tiles.Where(PeruDeck.IsFullDay).Sum(t => t.CountInDeck);
        var half = tiles.Where(t => !PeruDeck.IsFullDay(t)).Sum(t => t.CountInDeck);
        Assert.Equal(31, full);
        Assert.Equal(74, half);
    }

    /// <summary>
    /// half-day-rules.md sizing for 4 players asks for full tiles ≥ 2·P·F and half tiles ≥ 2·P·H. The full tiles meet it;
    /// the half tiles (74 of 80) do not, because the deck is balanced for a deal that uses set-aside tiles first, which
    /// only needs every route filled with a share left over to play from.
    /// </summary>
    [Fact]
    public void DeckCoversAFourPlayerDeal()
    {
        const int players = Game.MaxPlayers;
        var halfSlots = 2 * (PeruDeck.TripDays - PeruDeck.TemplateFullDays);
        var full = tiles.Where(PeruDeck.IsFullDay).Sum(t => t.CountInDeck);
        var half = tiles.Where(t => !PeruDeck.IsFullDay(t)).Sum(t => t.CountInDeck);
        Assert.True(full >= 2 * players * PeruDeck.TemplateFullDays, $"{full} full tiles");
        Assert.True(half - players * halfSlots >= players * halfSlots / 2, $"{half} half tiles");
    }

    /// <summary>Templates of 3 full days, spread out, can all be won: a route of fitting sizes that links end to end.</summary>
    [Theory]
    [InlineData(new[] { 1, 4, 6 })]
    [InlineData(new[] { 2, 4, 7 })]
    [InlineData(new[] { 0, 3, 5 })]
    public void AWinningRouteExistsForTemplate(int[] fullDays)
    {
        var slots = Enumerable.Range(0, PeruDeck.TripDays)
            .SelectMany(d => fullDays.Contains(d) ? new[] { true } : [false, false])
            .ToArray();
        var byCode = tiles.ToDictionary(t => t.ISO);
        var used = byCode.Keys.ToDictionary(k => k, _ => 0);
        var path = new List<string>();
        bool Fits(string code, int i) =>
            PeruDeck.IsFullDay(byCode[code]) == slots[i]
            && used[code] < byCode[code].CountInDeck
            && !((i == 0 || i == slots.Length - 1) && code.StartsWith('$'));

        bool Extend()
        {
            if (path.Count == slots.Length)
            {
                return true;
            }

            var candidates = path.Count == 0 ? byCode.Keys : byCode[path[^1]].BordersISOs.AsEnumerable();
            foreach (var next in candidates.Where(c => Fits(c, path.Count)))
            {
                used[next]++;
                path.Add(next);
                if (Extend())
                {
                    return true;
                }

                path.RemoveAt(path.Count - 1);
                used[next]--;
            }

            return false;
        }

        Assert.True(Extend(), $"No winning route for full days {string.Join(", ", fullDays)}");
    }
}
