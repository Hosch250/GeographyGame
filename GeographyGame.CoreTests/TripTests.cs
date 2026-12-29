using GeographyGame.Games;
using GeographyGame.Games.Decks;

namespace GeographyGame.CoreTests;

/// <summary>Countries and cities: a route is a trip of full days, and days split into a morning and an afternoon.</summary>
public class TripTests
{
    /// <summary>Any deck that has every kind of place, whichever that is; its codes say which places are which kind.</summary>
    private static readonly DestinationDeck Deck = DestinationDecks.All.First(d =>
        d.AmOnlyCodes.Count > 0 && d.PmOnlyCodes.Count > 0 && d.FullDays > 0 && d.FullDays < d.TripDays && d.FullDayCodes.Count > d.FullDays);

    private static readonly DaySlot[] Slots = Deck.SlotsFor(0);
    private static readonly int Full = Array.IndexOf(Slots, DaySlot.Full);
    private static readonly int Morning = Array.IndexOf(Slots, DaySlot.Am);
    private static readonly int Afternoon = Array.IndexOf(Slots, DaySlot.Pm);

    private static Tile Place(string code) => new(code, code, 1, []);

    private static Tile FullDay(int n = 0) => Place(Deck.FullDayCodes.Order().ElementAt(n));

    private static Task<Table> Started(params Tile[] deck) => Table.Started([.. deck, .. Tiles.Loose("Spare", 60)], tileSet: Deck.TileSet);

    /// <summary>A linked trip that fits the plan: full-day places on the full days and half-day places on the rest.</summary>
    private static Tile[] LinkedTrip()
    {
        var full = 0;
        return Tiles.Linked([.. Slots.Select((slot, i) => slot == DaySlot.Full ? FullDay(full++).ISO : $"Half{i}")]);
    }

    /// <summary>The same kinds of place, linking to nothing.</summary>
    private static Tile[] LooseTrip()
    {
        var full = 0;
        return [.. Slots.Select((slot, i) => slot == DaySlot.Full ? FullDay(full++) : Place($"Other{i}"))];
    }

    [Fact]
    public async Task A_full_day_place_only_fills_a_full_day()
    {
        var table = await Started(FullDay());
        await table.Draw();

        await table.Refused(() => table.Place(Morning));
        await table.Refused(() => table.Place(Afternoon));
        await table.Place(Full);
        Assert.Equal(FullDay().ISO, table.Host.Tiles[Full]?.ISO);
    }

    [Fact]
    public async Task A_half_day_place_fills_a_morning_or_an_afternoon_but_not_a_full_day()
    {
        var table = await Started(Place("HalfA"), Place("HalfB"));
        await table.Draw();
        await table.Refused(() => table.Place(Full));
        await table.Place(Morning);

        await table.Draw();
        await table.Refused(() => table.Place(Full));
        await table.Place(Afternoon);
        Assert.Equal("HalfA", table.Game.Players[0].Tiles[Morning]?.ISO);
        Assert.Equal("HalfB", table.Game.Players[1].Tiles[Afternoon]?.ISO);
    }

    [Fact]
    public async Task Some_places_are_mornings_only_or_afternoons_only()
    {
        var table = await Started(Place(Deck.AmOnlyCodes.Order().First()), Place(Deck.PmOnlyCodes.Order().First()));
        await table.Draw();
        await table.Refused(() => table.Place(Afternoon));
        await table.Place(Morning);

        await table.Draw();
        await table.Refused(() => table.Place(Morning));
        await table.Place(Afternoon);
    }

    [Fact]
    public async Task First_turns_only_draw_tiles_that_fit_an_empty_slot()
    {
        // both players fill their full days, then more full-day places are next on the deck
        var table = await Started([.. Enumerable.Repeat(FullDay(), Deck.FullDays * 2 + 2)]);
        foreach (var day in Enumerable.Range(0, Slots.Length).Where(i => Slots[i] == DaySlot.Full))
        {
            await table.Draw();
            await table.Place(day);
            await table.Draw();
            await table.Place(day);
        }

        await table.Draw();

        Assert.False(Deck.IsFullDay(table.Current.TileInHand!));
    }

    [Fact]
    public async Task A_trip_where_every_stop_links_to_the_next_wins()
    {
        var table = await Started(Tiles.DealtInTurn(LinkedTrip(), LooseTrip()));
        await table.FillRoutes();

        Assert.Equal(table.People[0], table.Game.WinningPlayer?.Id);
    }

    [Fact]
    public async Task A_trip_with_a_missing_link_does_not_win()
    {
        var table = await Started(Tiles.DealtInTurn(Tiles.WithoutLinkAfter(LinkedTrip(), 2), LooseTrip()));
        await table.FillRoutes();

        Assert.All(table.Host.Tiles, Assert.NotNull);
        Assert.Null(table.Game.WinningPlayer);
    }
}
