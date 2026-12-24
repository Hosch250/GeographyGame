using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

/// <summary>Every registered trail and journey deck (tools/decks/routes, exported to GeographyGame.Games/Decks).</summary>
public class RouteDeckTests
{
    public static TheoryData<TileSet> RouteTileSets => [.. RouteDecks.All.Select(d => d.TileSet)];

    private static RouteDeck Deck(TileSet tileSet) => RouteDecks.For(tileSet)!;

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void CodesAreUnique(TileSet tileSet) =>
        Assert.Empty(Deck(tileSet).Places.GroupBy(p => p.Tile.ISO).Where(g => g.Count() > 1).Select(g => g.Key));

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void BordersAreListedBothWays(TileSet tileSet)
    {
        var byCode = Deck(tileSet).Places.ToDictionary(p => p.Tile.ISO, p => p.Tile);
        var oneWay = byCode.Values.SelectMany(t => t.BordersISOs
            .Where(b => !byCode.TryGetValue(b, out var other) || !other.BordersISOs.Contains(t.ISO))
            .Select(b => $"{t.ISO}->{b}"));
        Assert.Empty(oneWay);
    }

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void AnEmptyRouteCanBeFinished(TileSet tileSet) =>
        Assert.True(Deck(tileSet).Completable(new Tile?[Deck(tileSet).RouteLength]));

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void EveryPlaceCanBePlayedOnAnEmptyRoute(TileSet tileSet)
    {
        var deck = Deck(tileSet);
        var empty = new Tile?[deck.RouteLength];
        var unplayable = deck.Places.Where(p => !p.IsWeather && deck.OpenSlots(empty, p.Tile).Length == 0).Select(p => p.Tile.ISO);
        Assert.Empty(unplayable);
    }

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void BranchesNameEveryStageAndNeverLinkAcross(TileSet tileSet)
    {
        var deck = Deck(tileSet);
        Assert.All(deck.BranchList, b => Assert.Equal(deck.Sections.Count, b.Sections.Count));
        Assert.All(deck.Places, p => Assert.All(p.Branches ?? [], i => Assert.InRange(i, 0, deck.BranchList.Count - 1)));
        // the stage list hides the other branch once a route is on one, so no place may link across: the game's links
        // are what keep a route on its branch
        var byCode = deck.Places.ToDictionary(p => p.Tile.ISO);
        var across = deck.Places
            .Where(p => p.Branches is { Length: > 0 })
            .SelectMany(p => p.Tile.BordersISOs
                .Where(b => byCode[b].Branches is { Length: > 0 } other && !other.Intersect(p.Branches!).Any())
                .Select(b => $"{p.Tile.ISO}-{b}"));
        Assert.Empty(across);
    }

    [Fact]
    public void KilimanjaroSplitsIntoWestAndEast()
    {
        var deck = Deck(TileSet.Kilimanjaro);
        Assert.Equal(["West", "East"], deck.BranchList.Select(b => b.Name));
        Assert.Equal("Mawenzi Tarn", deck.BranchList[1].Sections[4]);
        Assert.Equal([1], deck.PlaceOf(deck.Places.Single(p => p.Tile.ISO == "KIB").Tile).Branches);
        Assert.Null(deck.Places.Single(p => p.Tile.ISO == "UHU").Branches);
    }

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void WeatherLocksADayOfTheTrip(TileSet tileSet)
    {
        var deck = Deck(tileSet);
        Assert.All(deck.Places.Where(p => p.IsWeather), p => Assert.InRange(p.WeatherDay!.Value, 1, deck.TripDays));
    }

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void DeckIsBigEnoughForFourPlayers(TileSet tileSet)
    {
        var deck = Deck(tileSet);
        Assert.True(deck.NewDeck().Count >= 4 * deck.RouteLength + 3);
    }

    [Theory]
    [MemberData(nameof(RouteTileSets))]
    public void GameCanBeCreatedWithEachTileSet(TileSet tileSet)
    {
        var driver = new GameDriver(4, Deck(tileSet).NewDeck(), tileSet);
        driver.Start();
        Assert.NotNull(driver.Game.Route);
        Assert.All(driver.Game.Discards, pile => Assert.Single(pile));
    }
}
