using GeographyGame.Games;
using GeographyGame.Games.Decks;

namespace GeographyGame.CoreTests;

/// <summary>Trails and journeys: the route fills as you go, and a tile you place stays there for good.</summary>
public class TrailAndJourneyTests
{
    public static TheoryData<TileSet> OneOfEach => [FirstOf(RouteDeckKind.Trail).TileSet, FirstOf(RouteDeckKind.Journey).TileSet];

    private static RouteDeck FirstOf(RouteDeckKind kind) => RouteDecks.All.First(d => d.Kind == kind && d.Places.Any(p => p.IsWeather));

    private static Tile?[] Empty(RouteDeck deck) => new Tile?[deck.RouteLength];

    private static bool Links(RoutePlace a, RoutePlace b) => a.Tile.BordersISOs.Contains(b.Tile.ISO);

    /// <summary>A route from start to finish that uses no place twice.</summary>
    private static RoutePlace[] FinishedRoute(RouteDeck deck)
    {
        var route = Empty(deck);
        var used = new HashSet<string>();
        for (var i = 0; i < route.Length; i++)
        {
            route[i] = deck.Places.First(p => !p.IsWeather && !used.Contains(p.Tile.ISO) && deck.Fits(route, p.Tile, i, null, used)).Tile;
            used.Add(route[i]!.ISO);
        }

        return [.. route.Select(t => deck.PlaceOf(t!))];
    }

    /// <summary>A started game: three tiles for the piles, then the given tiles on the deck.</summary>
    private static Task<Table> Started(RouteDeck deck, params Tile[] draws)
    {
        var filler = deck.Places.First(p => !p.IsWeather).Tile;
        return Table.Started([filler, filler, filler, .. draws, .. Enumerable.Repeat(filler, 20)], tileSet: deck.TileSet);
    }

    [Theory]
    [MemberData(nameof(OneOfEach))]
    public async Task The_first_to_finish_a_route_in_order_wins(TileSet tileSet)
    {
        var deck = RouteDecks.For(tileSet)!;
        var route = FinishedRoute(deck);
        var table = await Started(deck, [.. route.SelectMany(p => new[] { p.Tile, p.Tile })]);

        for (var stop = 0; stop < route.Length; stop++)
        {
            Assert.Null(table.Game.WinningPlayer);
            await table.Draw();
            await table.Place(stop);
            if (stop < route.Length - 1)
            {
                await table.Draw();
                await table.Discard();
            }
        }

        Assert.Equal(table.People[0], table.Game.WinningPlayer?.Id);

        // the route that won keeps the rules, checked against the deck's places
        Assert.All(Enumerable.Range(1, route.Length - 1), i => Assert.True(Links(route[i - 1], route[i])));
        if (deck.Kind == RouteDeckKind.Trail)
        {
            int[] stages = [.. route.Select(p => p.Section).OfType<int>()];
            Assert.Equal(stages.Order(), stages);
        }
        else
        {
            Assert.All(Enumerable.Range(1, route.Length - 1).Where(i => deck.Slots[i].Kind == RouteSlotKind.Travel), i => Assert.True(route[i - 1].Gateway));
        }
    }

    [Theory]
    [MemberData(nameof(OneOfEach))]
    public async Task A_placed_tile_stays_there(TileSet tileSet)
    {
        var deck = RouteDecks.For(tileSet)!;
        var first = FinishedRoute(deck)[0].Tile;
        var table = await Started(deck, first, first, first);
        await table.Draw();
        await table.Place(0);
        await table.Draw();
        await table.Discard();

        // the route can still be finished, so nothing goes back either
        await table.Refused(() => table.PutBack(0));
        await table.Draw();
        await table.Refused(() => table.Place(0));
    }

    [Theory]
    [MemberData(nameof(OneOfEach))]
    public async Task A_tile_must_link_to_the_placed_tile_beside_it(TileSet tileSet)
    {
        var deck = RouteDecks.For(tileSet)!;
        var (stop, placed, stranger) = (
            from i in Enumerable.Range(0, deck.RouteLength - 1)
            from a in deck.Places
            where deck.Fits(Empty(deck), a.Tile, i)
            from b in deck.Places
            where b != a && !Links(a, b) && deck.Fits(Empty(deck), b.Tile, i + 1)
            select (i, a.Tile, b.Tile)).First();

        var table = await Started(deck, placed, placed, stranger);
        await table.Draw();
        await table.Place(stop);
        await table.Draw();
        await table.Discard();
        await table.Draw();

        await table.Refused(() => table.Place(stop + 1));
    }

    [Fact]
    public async Task A_trail_goes_through_its_stages_in_order()
    {
        // two places that link and fit slots side by side, but only by going back a stage
        var (deck, stop, later, earlier) = (
            from d in RouteDecks.All
            where d.Kind == RouteDeckKind.Trail
            from i in Enumerable.Range(0, d.RouteLength - 1)
            from a in d.Places
            where a.Section is not null && d.Fits(Empty(d), a.Tile, i)
            from b in d.Places
            where b.Section < a.Section && Links(a, b) && d.Fits(Empty(d), b.Tile, i + 1)
            select (d, i, a.Tile, b.Tile)).First();

        var table = await Started(deck, later, later, earlier);
        await table.Draw();
        await table.Place(stop);
        await table.Draw();
        await table.Discard();
        await table.Draw();

        await table.Refused(() => table.Place(stop + 1));
    }

    [Fact]
    public async Task The_stop_before_a_travel_day_needs_a_gateway()
    {
        // a place of the right leg and kind, but with no airport, station or port
        var (deck, stop, place) = (
            from d in RouteDecks.All
            where d.Kind == RouteDeckKind.Journey
            from i in Enumerable.Range(0, d.RouteLength - 1)
            where d.Slots[i + 1].Kind == RouteSlotKind.Travel
            from p in d.Places
            where !p.Gateway && p.Section == d.Slots[i].Leg && p.Fits.Contains(d.Slots[i].Kind)
            select (d, i, p.Tile)).First();

        var table = await Started(deck, place);
        await table.Draw();

        await table.Refused(() => table.Place(stop));
    }

    [Theory]
    [MemberData(nameof(OneOfEach))]
    public async Task Weather_closes_its_day_to_everyone_until_the_drawers_next_turn(TileSet tileSet)
    {
        var deck = RouteDecks.For(tileSet)!;
        var weather = deck.Places.First(p => p.IsWeather);
        var stop = deck.Slots.Select((slot, i) => (slot, i)).First(s => s.slot.Day == weather.WeatherDay).i;
        var place = FinishedRoute(deck)[stop].Tile;
        var table = await Started(deck, weather.Tile, place, place, place);

        // the weather is not kept: the player who drew it draws again
        await table.Draw();
        Assert.Null(table.Current.TileInHand);
        Assert.Equal(table.People[0], table.Current.Id);

        for (var player = 0; player < 2; player++)
        {
            await table.Draw();
            await table.Refused(() => table.Place(stop));
            await table.Discard();
        }

        await table.Draw();
        await table.Place(stop);
        Assert.Equal(place.ISO, table.Host.Tiles[stop]?.ISO);
    }
}
