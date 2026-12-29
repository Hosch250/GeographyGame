namespace GeographyGame.CoreTests;

/// <summary>Who can play, the first turns, and what a turn is.</summary>
public class TurnTests
{
    [Theory]
    [InlineData(2)]
    [InlineData(3)]
    [InlineData(4)]
    public async Task Two_to_four_people_can_play(int players)
    {
        var table = await Table.Started(Tiles.Loose("T", 60), players);

        Assert.True(table.Game.IsStarted);
        Assert.Equal(players, table.Game.Players.Count);
    }

    [Fact]
    public async Task One_person_cannot_start_alone()
    {
        var table = await Table.Open(Tiles.Loose("T", 60), players: 1);

        await table.Refused(table.Start);
    }

    [Fact]
    public async Task A_fifth_person_cannot_join()
    {
        var table = await Table.Open(Tiles.Loose("T", 60), players: 4);

        await table.Refused(table.Join);
    }

    [Fact]
    public async Task No_one_can_join_or_play_out_of_order_around_the_start()
    {
        var table = await Table.Open(Tiles.Loose("T", 60));
        await table.Refused(() => table.Draw());

        await table.Start();
        await table.Refused(table.Join);
    }

    [Fact]
    public async Task Routes_start_with_ten_empty_stops_and_the_piles_closed()
    {
        var table = await Table.Started(Tiles.Loose("T", 60));

        Assert.All(table.Game.Players, p => Assert.Equal(new Games.Tile?[10], p.Tiles));
        Assert.All(table.Game.Discards, Assert.Empty);
        await table.Refused(() => table.DrawFromPile(0));
    }

    [Fact]
    public async Task On_the_first_turns_a_tile_goes_in_any_empty_stop_without_linking()
    {
        var table = await Table.Started(Tiles.Loose("T", 60));

        await table.Draw();
        await table.Place(7);
        Assert.Equal("T0", table.Host.Tiles[7]?.ISO);
        Assert.Equal(table.People[1], table.Current.Id);

        await table.Draw();
        await table.Place(0);
        await table.Draw();
        await table.Refused(() => table.Place(7));
        await table.Refused(() => table.Discard());
        await table.Place(8);
        Assert.Equal("T2", table.Host.Tiles[8]?.ISO);
    }

    [Fact]
    public async Task The_three_piles_open_once_every_route_is_full()
    {
        var table = await Table.Started(Tiles.Loose("T", 60));
        for (var i = 0; i < 19; i++)
        {
            await table.Draw();
            await table.Place(i / 2);
        }

        Assert.All(table.Game.Discards, Assert.Empty);
        await table.Draw();
        await table.Place(9);

        Assert.Equal(3, table.Game.Discards.Length);
        Assert.All(table.Game.Discards, pile => Assert.Single(pile));
    }

    [Fact]
    public async Task Only_the_player_whose_turn_it_is_can_move()
    {
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 5));
        var other = table.People[1];

        await table.Refused(() => table.Draw(by: other));
        await table.Draw();
        await table.Refused(() => table.Place(0, by: other));
        await table.Refused(() => table.Discard(by: other));
    }

    [Fact]
    public async Task A_turn_starts_with_drawing_exactly_one_tile()
    {
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 5));

        await table.Refused(() => table.Place(0));
        await table.Refused(() => table.Discard());
        await table.Draw();
        Assert.Equal("Next0", table.Host.TileInHand?.ISO);
        await table.Refused(() => table.Draw());
        await table.Refused(() => table.DrawFromPile(0));
    }

    [Fact]
    public async Task Swapping_a_tile_in_discards_the_one_that_was_there_and_ends_the_turn()
    {
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 5));

        await table.Draw();
        await table.Place(3);
        Assert.Equal("Next0", table.Host.Tiles[3]?.ISO);
        Assert.Equal("A3", table.Host.TileInHand?.ISO);
        await table.Refused(() => table.Place(4));

        await table.Discard(pile: 1);
        Assert.Equal("A3", table.Game.Discards[1][^1].ISO);
        Assert.Null(table.Host.TileInHand);
        Assert.Equal(table.People[1], table.Current.Id);
    }

    [Fact]
    public async Task Discarding_the_drawn_tile_keeps_the_route_as_it_was()
    {
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 5));
        var route = table.Host.Tiles.Select(t => t?.ISO).ToArray();

        await table.Draw();
        await table.Discard(pile: 2);

        Assert.Equal(route, table.Host.Tiles.Select(t => t?.ISO));
        Assert.Equal("Next0", table.Game.Discards[2][^1].ISO);
        Assert.Equal(table.People[1], table.Current.Id);
    }

    [Fact]
    public async Task A_player_can_take_the_top_tile_of_a_pile_that_another_player_discarded()
    {
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 5));
        await table.Draw();
        await table.Discard(pile: 1);
        var under = table.Game.Discards[1][^2].ISO;

        await table.DrawFromPile(1);

        Assert.Equal("Next0", table.Current.TileInHand?.ISO);
        Assert.Equal(under, table.Game.Discards[1][^1].ISO);
    }

    [Theory]
    [InlineData(2)]
    [InlineData(3)]
    [InlineData(4)]
    public async Task Turns_go_round_the_table_in_order(int players)
    {
        var table = await Table.Started(Tiles.Loose("T", 60), players);

        for (var turn = 0; turn < players * 2; turn++)
        {
            Assert.Equal(table.People[turn % players], table.Current.Id);
            await table.Draw();
            await table.Place(turn / players);
        }
    }

    [Fact]
    public async Task The_deck_never_runs_dry_and_no_tile_is_ever_lost_or_copied()
    {
        // four tiles are left on the deck, so thirty turns go through it several times
        var table = await Table.WithFullRoutes(Tiles.Loose("Next", 4));
        for (var turn = 0; turn < 30; turn++)
        {
            await table.Draw();
            if (turn % 3 == 0)
            {
                await table.Place(turn % 10);
            }

            await table.Discard(turn % 3);
        }

        string[] all = [.. Tiles.Loose("A", 10).Concat(Tiles.Loose("B", 10)).Concat(Tiles.Loose("Pile", 3)).Concat(Tiles.Loose("Next", 4)).Select(t => t.ISO).Order()];
        Assert.All((await table.Steps()).Steps, step => Assert.Equal(all, step.Routes.SelectMany(r => r)
            .Concat(step.Hands).OfType<Games.Tile>()
            .Concat(step.Discards.SelectMany(p => p))
            .Concat(step.Deck)
            .Select(t => t.ISO).Order()));
    }
}
