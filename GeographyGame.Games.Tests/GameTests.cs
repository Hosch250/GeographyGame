using static GeographyGame.Games.Tests.GameDriver;

namespace GeographyGame.Games.Tests;

public class GameTests
{
    /// <summary>A deck where seeding deals <paramref name="winner"/> a chain in order and everyone else unconnected tiles.</summary>
    private static List<Tile> DeckWhereWinnerSeedsChain(int playerCount, int winner)
    {
        var chain = Chain("C");
        var deck = new List<Tile>();
        for (var round = 0; round < Game.HandSize; round++)
        {
            for (var player = 0; player < playerCount; player++)
            {
                deck.Add(player == winner ? chain[round] : Filler($"F{player}-{round}"));
            }
        }

        deck.AddRange(Fillers("X", 6));
        return deck;
    }

    private static GameDriver StartedAndSeeded(int playerCount = 2, int extraTiles = 6)
    {
        var driver = new GameDriver(playerCount, Fillers("T", playerCount * Game.HandSize + 3 + extraTiles));
        driver.Start();
        driver.SeedAll();
        return driver;
    }

    [Theory]
    [InlineData(2, 0)]
    [InlineData(2, 1)]
    [InlineData(4, 3)]
    public void AnyPlayerCanWin(int playerCount, int winner)
    {
        var driver = new GameDriver(playerCount, DeckWhereWinnerSeedsChain(playerCount, winner));
        driver.Start();
        driver.SeedAll();

        Assert.Equal(winner, driver.Game.WinningPlayerIndex);
        Assert.Same(driver.Game.Players[winner], driver.Game.WinningPlayer);
        Assert.All(driver.PlayerIds, id => Assert.Empty(driver.Game.AvailableActions(id)));
    }

    [Fact]
    public void MovesAreRejectedAfterTheGameIsWon()
    {
        var driver = new GameDriver(2, DeckWhereWinnerSeedsChain(2, 1));
        driver.Start();
        driver.SeedAll();

        Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck)));
    }

    [Fact]
    public void ReplayAfterReshuffleIsDeterministic()
    {
        var driver = StartedAndSeeded(extraTiles: 6);

        // empty the deck onto the first discard pile
        while (driver.Game.Deck.Count > 0)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
        }

        // this draw reshuffles; keep playing a few turns past it
        for (var turn = 0; turn < 4; turn++)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard2));
        }

        var reshuffle = driver.Stored
            .Where(e => e.Type == GameEventType.DrawTile)
            .Select(e => e.Data.FromJsonDocument<DrawTileEvent>())
            .Single(e => e.ReshuffledDeck is not null);
        Assert.Equal(6, reshuffle.ReshuffledDeck!.Count);

        var live = Snapshot(driver.Game);
        Assert.Equal(live, Snapshot(driver.Replay()));
        Assert.Equal(live, Snapshot(driver.Replay()));
    }

    [Fact]
    public void ClientSuppliedDeckOrderIsIgnored()
    {
        var driver = StartedAndSeeded();

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck, [Filler("CHEAT")]));

        Assert.Null(driver.Stored[^1].Data.FromJsonDocument<DrawTileEvent>().ReshuffledDeck);
        Assert.NotEqual("CHEAT", driver.Game.CurrentPlayer.TileInHand!.ISO);
    }

    [Fact]
    public void SecondPlayInOneTurnIsRejected()
    {
        var driver = StartedAndSeeded();

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(0));

        Assert.Equal([GameEventType.DiscardTile], driver.Game.AvailableActions(driver.Game.CurrentPlayer.Id));
        Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(1)));

        // discarding ends the turn and resets the rule for the next player
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(0));
    }

    [Fact]
    public void DrawingFromAnEmptyDiscardPileIsRejected()
    {
        var driver = new GameDriver(2, Fillers("T", 30));
        driver.Start();

        // discard piles are only revealed after seeding
        Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1)));
    }

    [Fact]
    public void DiscardingWhileSeedingIsRejected()
    {
        var driver = new GameDriver(2, Fillers("T", 30));
        driver.Start();
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));

        Assert.Equal([GameEventType.PlayTile], driver.Game.AvailableActions(driver.Game.CurrentPlayer.Id));
        Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1)));
    }

    [Fact]
    public void EmptyDiscardPileMustBeRefilledFirst()
    {
        var driver = StartedAndSeeded();

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1));

        Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard2)));
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
    }

    [Fact]
    public void OnlyTheHostCanStart()
    {
        var driver = new GameDriver(2, Fillers("T", 30));

        Assert.Throws<GameRuleException>(() => driver.Act(1, GameEventType.StartGame, new StartGameEvent()));
        driver.Start();
        Assert.True(driver.Game.IsStarted);
    }

    [Fact]
    public void CannotStartWithTooFewPlayers()
    {
        var driver = new GameDriver(1, Fillers("T", 30));

        Assert.Throws<GameRuleException>(driver.Start);
    }

    [Fact]
    public void CannotStartTwice()
    {
        var driver = new GameDriver(2, Fillers("T", 30));
        driver.Start();

        Assert.Throws<GameRuleException>(driver.Start);
    }

    [Fact]
    public void CannotLeaveAfterStart()
    {
        var driver = new GameDriver(2, Fillers("T", 30));
        driver.Start();

        Assert.Throws<GameRuleException>(() => driver.Act(1, GameEventType.PlayerLeave, new PlayerLeaveEvent(Guid.Empty)));
    }

    [Fact]
    public void MovesBeforeStartAreRejected()
    {
        var driver = new GameDriver(2, Fillers("T", 30));

        Assert.Throws<GameRuleException>(() => driver.Act(0, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck)));
    }

    [Fact]
    public void NonHostPlayersCanLeaveOrRenameBeforeStart()
    {
        var driver = new GameDriver(2, Fillers("T", 30));

        Assert.Equal([GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.SetPrivacy, GameEventType.SetGoals, GameEventType.StartGame], driver.Game.AvailableActions(driver.PlayerIds[0]));
        Assert.Equal([GameEventType.PlayerLeave, GameEventType.ChangeName], driver.Game.AvailableActions(driver.PlayerIds[1]));
    }

    [Fact]
    public void GameCannotBeCreatedTwice()
    {
        var driver = new GameDriver(2, Fillers("T", 30));

        Assert.Throws<GameRuleException>(() => driver.Act(0, GameEventType.CreateGame, new CreateGameEvent(TileSet.NorthAmerica, Fillers("Z", 30))));
    }
}
