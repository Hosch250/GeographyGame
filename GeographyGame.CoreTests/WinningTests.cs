using GeographyGame.Games;

namespace GeographyGame.CoreTests;

/// <summary>"Your route is finished when every stop is filled and each one links to the next." The first to finish wins.</summary>
public class WinningTests
{
    /// <summary>A game where the host is dealt <paramref name="route"/> in order and the other player's tiles link to nothing.</summary>
    private static async Task<Table> HostDealt(Tile[] route)
    {
        var table = await Table.Started([.. Tiles.DealtInTurn(route, Tiles.Loose("B", 10)), .. Tiles.Loose("Spare", 9)]);
        await table.FillRoutes();
        return table;
    }

    [Fact]
    public async Task A_full_route_where_every_stop_links_to_the_next_wins()
    {
        var table = await HostDealt(Tiles.LinkedRoute());

        Assert.Equal(table.People[0], table.Game.WinningPlayer?.Id);
    }

    [Fact]
    public async Task Any_player_can_win_not_only_the_host()
    {
        var table = await Table.Started([.. Tiles.DealtInTurn(Tiles.Loose("A", 10), Tiles.LinkedRoute()), .. Tiles.Loose("Spare", 9)]);
        await table.FillRoutes();

        Assert.Equal(table.People[1], table.Game.WinningPlayer?.Id);
    }

    [Theory]
    [InlineData(0), InlineData(1), InlineData(2), InlineData(3), InlineData(4), InlineData(5), InlineData(6), InlineData(7), InlineData(8)]
    public async Task One_missing_link_anywhere_does_not_win(int afterStop)
    {
        var table = await HostDealt(Tiles.WithoutLinkAfter(Tiles.LinkedRoute(), afterStop));

        Assert.All(table.Host.Tiles, Assert.NotNull);
        Assert.Null(table.Game.WinningPlayer);
    }

    [Fact]
    public async Task A_linked_route_with_an_empty_stop_does_not_win_yet()
    {
        var table = await Table.Started([.. Tiles.DealtInTurn(Tiles.LinkedRoute(), Tiles.Loose("B", 10)), .. Tiles.Loose("Spare", 9)]);
        for (var stop = 0; stop < 9; stop++)
        {
            await table.Draw();
            await table.Place(stop);
            await table.Draw();
            await table.Place(stop);
        }

        Assert.Null(table.Game.WinningPlayer);
    }

    [Fact]
    public async Task Transport_links_join_places_in_the_middle_of_a_route()
    {
        var table = await HostDealt(Tiles.LinkedRoute(transportAt: [1, 4, 8]));

        Assert.Equal(table.People[0], table.Game.WinningPlayer?.Id);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(9)]
    public async Task A_route_cannot_start_or_end_on_a_transport_link(int stop)
    {
        var table = await HostDealt(Tiles.LinkedRoute(transportAt: [stop]));

        Assert.All(table.Host.Tiles, Assert.NotNull);
        Assert.Null(table.Game.WinningPlayer);
    }

    [Fact]
    public async Task Swapping_in_the_missing_stop_wins()
    {
        var route = Tiles.LinkedRoute();
        var missing = route[4];
        route[4] = Tiles.Loose("Wrong", 1)[0];
        var table = await Table.Started([.. Tiles.DealtInTurn(route, Tiles.Loose("B", 10)), .. Tiles.Loose("Pile", 3), missing, .. Tiles.Loose("Spare", 6)]);
        await table.FillRoutes();
        Assert.Null(table.Game.WinningPlayer);

        await table.Draw();
        await table.Place(4);

        Assert.Equal(table.People[0], table.Game.WinningPlayer?.Id);
    }

    [Fact]
    public async Task No_one_can_move_once_the_game_is_won()
    {
        var table = await HostDealt(Tiles.LinkedRoute());

        foreach (var person in table.People)
        {
            await table.Refused(() => table.Draw(by: person));
        }
    }
}
