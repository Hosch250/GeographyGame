using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

public class BotTests
{
    private static GameDriver HostOnly(TileSet tileSet = TileSet.Europe) => new(1, Match(tileSet), tileSet);

    private static List<Tile> Match(TileSet tileSet) => tileSet switch
    {
        TileSet.Europe => EuropeDeck.Tiles,
        _ => DestinationDecks.For(tileSet)?.NewDeck() ?? RouteDecks.For(tileSet)!.NewDeck(),
    };

    private static void AddBot(GameDriver driver, BotKind kind, int actor = 0) =>
        driver.Act(actor, GameEventType.PlayerJoin, new PlayerJoinEvent(Guid.Empty, "", null, kind));

    [Fact]
    public void TheHostSeatsABotThatTheServerNames()
    {
        var driver = HostOnly();
        AddBot(driver, BotKind.Basic);
        AddBot(driver, BotKind.Basic);
        AddBot(driver, BotKind.Counting);

        var players = driver.Game.Players;
        Assert.Equal(["Basic bot", "Basic bot 2", "Advanced bot"], players.Skip(1).Select(p => p.Name));
        Assert.Equal([null, BotKind.Basic, BotKind.Basic, BotKind.Counting], players.Select(p => p.Bot));
        Assert.Equal(4, players.Select(p => p.Id).Distinct().Count());
        Assert.DoesNotContain(players, p => p.Id == Guid.Empty);
    }

    [Fact]
    public void ABotInATripGetsATemplate()
    {
        var driver = HostOnly(TileSet.Tokyo);
        AddBot(driver, BotKind.Counting);

        Assert.InRange(driver.Game.Players[1].Template!.Value, 0, 2);
    }

    [Fact]
    public void OnlyTheHostSeatsOrRemovesABot()
    {
        var driver = new GameDriver(2, EuropeDeck.Tiles);
        Assert.Throws<GameRuleException>(() => AddBot(driver, BotKind.Basic, actor: 1));

        AddBot(driver, BotKind.Basic);
        var bot = driver.Game.Players[2].Id;
        Assert.Throws<GameRuleException>(() => driver.Act(1, GameEventType.PlayerLeave, new PlayerLeaveEvent(bot)));

        driver.Act(0, GameEventType.PlayerLeave, new PlayerLeaveEvent(bot));
        Assert.Equal(2, driver.Game.Players.Count);
        Assert.All(driver.Game.Players, p => Assert.Null(p.Bot));
    }

    [Fact]
    public void LeavingWithSomeoneElsesIdStillOnlyRemovesYou()
    {
        var driver = new GameDriver(3, EuropeDeck.Tiles);
        driver.Act(0, GameEventType.PlayerLeave, new PlayerLeaveEvent(driver.PlayerIds[1]));

        Assert.Equal([driver.PlayerIds[1], driver.PlayerIds[2]], driver.Game.Players.Select(p => p.Id));
    }

    [Fact]
    public void WhenTheHostLeavesTheNextPersonHostsNotABot()
    {
        var driver = HostOnly();
        AddBot(driver, BotKind.Basic);
        var person = Guid.NewGuid();
        driver.Join(person, null);

        driver.Act(0, GameEventType.PlayerLeave, new PlayerLeaveEvent(driver.PlayerIds[0]));

        Assert.Equal(person, driver.Game.Players[0].Id);
        Assert.Equal(BotKind.Basic, driver.Game.Players[1].Bot);
    }

    [Fact]
    public void WhenTheLastPersonLeavesTheBotsGoToo()
    {
        var driver = HostOnly();
        AddBot(driver, BotKind.Basic);
        driver.Act(0, GameEventType.PlayerLeave, new PlayerLeaveEvent(driver.PlayerIds[0]));

        Assert.Empty(driver.Game.Players);
    }

    [Theory]
    [InlineData(TileSet.Europe, BotKind.Basic)]
    [InlineData(TileSet.Tokyo, BotKind.Counting)]
    [InlineData(TileSet.Camino, BotKind.Counting)]
    [InlineData(TileSet.SilkRoad, BotKind.Basic)]
    public void BotsPlayAGameThroughAndItReplays(TileSet tileSet, BotKind kind)
    {
        // a person hosts and plays alongside three bots; the person's turns are played by a bot of the other kind
        var driver = HostOnly(tileSet);
        AddBot(driver, kind);
        AddBot(driver, kind == BotKind.Basic ? BotKind.Counting : BotKind.Basic);
        AddBot(driver, kind);
        driver.Start();
        var game = driver.Game;

        var moves = 0;
        while (game.WinningPlayer is null && moves++ < 20_000 && game.Activity.Count(a => a.Type == ActivityType.DeckReshuffled) < 15)
        {
            if (BotMoves.Next(game) is { } move)
            {
                Assert.Equal(game.CurrentPlayer.Id, move.PlayerId);
                driver.Apply(move);
                continue;
            }

            // the person's turn: play it as a bot would, under their own id
            Assert.Null(game.CurrentPlayer.Bot);
            driver.Apply(BotMoves.Next(game, playAs: BotKind.Counting)!);
        }

        var replay = driver.Replay();
        Assert.Equal(GameDriver.Snapshot(game), GameDriver.Snapshot(replay));
        Assert.Equal(game.Players.Select(p => (p.Id, p.Name, p.Bot)), replay.Players.Select(p => (p.Id, p.Name, p.Bot)));
    }
}
