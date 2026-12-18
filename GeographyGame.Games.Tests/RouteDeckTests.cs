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
