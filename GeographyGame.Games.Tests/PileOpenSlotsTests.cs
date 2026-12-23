using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

/// <summary>Trails and journeys: the open slots of each discard pile's top tile, which a previewed discard lights.</summary>
public class PileOpenSlotsTests
{
    private static readonly RouteDeck Inca = RouteDecks.For(TileSet.IncaTrail)!;

    /// <summary>A two-player Inca Trail game whose first three tiles are revealed onto the discard piles.</summary>
    private static GameDriver NewGame(params string[] discards)
    {
        var pool = Inca.NewDeck();
        var order = new List<Tile>();
        foreach (var code in discards)
        {
            var tile = pool.First(t => t.ISO == code);
            pool.Remove(tile);
            order.Add(tile);
        }

        var driver = new GameDriver(2, [.. order, .. pool.Where(t => !Inca.IsWeather(t))], TileSet.IncaTrail);
        driver.Start();
        return driver;
    }

    [Fact]
    public void Each_pile_gives_the_open_slots_of_its_top_tile()
    {
        var d = NewGame("KMP", "CUS", "MAC");
        var player = d.Game.CurrentPlayer;

        var open = d.Game.PileOpenSlots(player);

        Assert.Equal(3, open.Length);
        for (var i = 0; i < 3; i++)
        {
            Assert.Equal(d.Game.OpenSlots(player, d.Game.Discards[i][^1]), open[i]);
        }

        // Km 82 is a trailhead: on an empty route it can only start it
        Assert.Equal([0], open[0]);
    }

    [Fact]
    public void An_empty_pile_has_no_open_slots()
    {
        var d = NewGame("KMP", "CUS", "MAC");
        d.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1));

        // the taken pile stays empty until the turn is over
        Assert.Empty(d.Game.Discards[0]);
        Assert.Empty(d.Game.PileOpenSlots(d.Game.CurrentPlayer)[0]);
    }
}
