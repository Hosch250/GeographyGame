using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

public class DeckTests
{
    private static IReadOnlyList<Tile> Distinct(TileSet tileSet) => tileSet switch
    {
        TileSet.NorthAmerica => NorthAmericaDeck.DistinctTiles,
        TileSet.SouthAmerica => SouthAmericaDeck.DistinctTiles,
        TileSet.Europe => EuropeDeck.DistinctTiles,
        TileSet.Africa => AfricaDeck.DistinctTiles,
        TileSet.Asia => AsiaDeck.DistinctTiles,
        TileSet.Oceania => OceaniaDeck.DistinctTiles,
        _ => EmpireDecks.For(tileSet)?.DistinctTiles ?? throw new ArgumentOutOfRangeException(nameof(tileSet)),
    };

    /// <summary>The continent and empire decks; destination decks are checked in DestinationDeckTests, route decks in RouteDeckTests.</summary>
    public static TheoryData<TileSet> AllTileSets => [.. Enum.GetValues<TileSet>().Where(t => DestinationDecks.For(t) is null && RouteDecks.For(t) is null)];

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void CodesAreUnique(TileSet tileSet)
    {
        var duplicates = Distinct(tileSet).GroupBy(t => t.ISO).Where(g => g.Count() > 1).Select(g => g.Key);
        Assert.Empty(duplicates);
    }

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void BordersPointAtTilesInTheDeck(TileSet tileSet)
    {
        var codes = Distinct(tileSet).Select(t => t.ISO).ToHashSet();
        var missing = Distinct(tileSet)
            .SelectMany(t => t.BordersISOs.Where(b => !codes.Contains(b)).Select(b => $"{t.ISO}->{b}"));
        Assert.Empty(missing);
    }

    /// <summary>The win check reads borders one way (each tile must list the next), so every border has to be listed on both tiles.</summary>
    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void BordersAreListedBothWays(TileSet tileSet)
    {
        var byCode = Distinct(tileSet).ToDictionary(t => t.ISO);
        var oneWay = Distinct(tileSet)
            .SelectMany(t => t.BordersISOs.Where(byCode.ContainsKey).Where(b => !byCode[b].BordersISOs.Contains(t.ISO)).Select(b => $"{t.ISO}->{b}"));
        Assert.Empty(oneWay);
    }

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void DeckIsBigEnoughForFourPlayers(TileSet tileSet)
    {
        // seeding deals every player a full hand and one tile to each discard pile, and play needs a few more to draw
        var total = Distinct(tileSet).Sum(t => t.CountInDeck);
        Assert.True(total >= Game.MaxPlayers * Game.HandSize + 3 + 6, $"{tileSet} has {total} tiles");
    }

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void EveryTileIsReachable(TileSet tileSet)
    {
        var byCode = Distinct(tileSet).ToDictionary(t => t.ISO);
        var seen = new HashSet<string> { byCode.Keys.First() };
        var queue = new Queue<string>(seen);
        while (queue.TryDequeue(out var code))
        {
            foreach (var next in byCode[code].BordersISOs.Where(byCode.ContainsKey))
            {
                if (seen.Add(next))
                {
                    queue.Enqueue(next);
                }
            }
        }

        Assert.Empty(byCode.Keys.Except(seen));
    }

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void AWinningRouteExists(TileSet tileSet)
    {
        var byCode = Distinct(tileSet).ToDictionary(t => t.ISO);
        var used = byCode.Keys.ToDictionary(k => k, _ => 0);
        var path = new List<string>();

        bool Extend()
        {
            if (path.Count == Game.HandSize)
            {
                return !path[^1].StartsWith('$');
            }

            foreach (var next in byCode[path[^1]].BordersISOs.Where(byCode.ContainsKey))
            {
                if (used[next] >= byCode[next].CountInDeck)
                {
                    continue;
                }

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

        var found = byCode.Keys.Where(k => !k.StartsWith('$')).Any(start =>
        {
            used[start] = 1;
            path.Add(start);
            if (Extend())
            {
                return true;
            }

            path.Clear();
            used[start] = 0;
            return false;
        });

        Assert.True(found, $"{tileSet} has no {Game.HandSize}-tile route that starts and ends on land");
    }

    [Theory]
    [MemberData(nameof(AllTileSets))]
    public void GameCanBeCreatedWithEachTileSet(TileSet tileSet)
    {
        var driver = new GameDriver(4, tileSet switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.Tiles,
            TileSet.SouthAmerica => SouthAmericaDeck.Tiles,
            TileSet.Europe => EuropeDeck.Tiles,
            TileSet.Africa => AfricaDeck.Tiles,
            TileSet.Asia => AsiaDeck.Tiles,
            TileSet.Oceania => OceaniaDeck.Tiles,
            _ => EmpireDecks.For(tileSet)?.NewDeck() ?? throw new ArgumentOutOfRangeException(nameof(tileSet)),
        });
        driver.Start();
        driver.SeedAll();

        // seeding stops early only if someone is dealt a winning hand, which is rare but possible with a real deck
        Assert.True(driver.Game.WinningPlayer is not null || driver.Game.Players.All(p => p.Tiles.All(t => t is not null)));
    }
}
