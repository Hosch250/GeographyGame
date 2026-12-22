using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;
using DbEvent = GeographyGame.Database.Models.Event;
using DbGame = GeographyGame.Database.Models.Game;

namespace GeographyGame.Games.Tests;

public class GameReplayTests
{
    /// <summary>
    /// A person and three bots play a game through, the person's turns played as a bot would. Bots sometimes stall on
    /// a deck (about one 4-player Tokyo game in six never finishes), and these tests are about the replay, not the bots,
    /// so a game that hasn't finished in <see cref="MovesPerGame"/> moves is dropped for a new one.
    /// </summary>
    private static GameDriver Played(TileSet tileSet)
    {
        for (var attempt = 0; attempt < 10; attempt++)
        {
            if (TryPlay(tileSet) is { } finished)
            {
                return finished;
            }
        }
        Assert.Fail($"No {tileSet} bot game finished in 10 tries");
        return null!;
    }

    /// <summary>Far past the slowest finished game the bot tool has seen (about 1,000 turns of 2 or 3 moves).</summary>
    private const int MovesPerGame = 5_000;

    private static GameDriver? TryPlay(TileSet tileSet)
    {
        var deck = tileSet switch
        {
            TileSet.Europe => EuropeDeck.Tiles,
            _ => DestinationDecks.For(tileSet)?.NewDeck() ?? RouteDecks.For(tileSet)!.NewDeck(),
        };
        var driver = new GameDriver(1, deck, tileSet);
        foreach (var kind in new[] { BotKind.Basic, BotKind.Counting, BotKind.Counting })
        {
            driver.Act(0, GameEventType.PlayerJoin, new PlayerJoinEvent(Guid.Empty, "", null, kind));
        }
        driver.Start();

        var game = driver.Game;
        for (var moves = 0; game.WinningPlayer is null && moves < MovesPerGame; moves++)
        {
            driver.Apply(BotMoves.Next(game) ?? BotMoves.Next(game, playAs: BotKind.Counting)!);
        }
        return game.WinningPlayer is null ? null : driver;
    }

    private static DbGame Stored(GameDriver driver)
    {
        var db = new DbGame { Id = driver.Game.Id };
        var at = DateTime.UtcNow;
        var id = 1;
        foreach (var ev in driver.Stored)
        {
            db.Events.Add(new DbEvent { Id = id++, Actor = ev.PlayerId, EventType = (int)ev.Type, EventData = ev.Data, CreatedOn = at });
        }
        return db;
    }

    [Theory]
    [InlineData(TileSet.Europe)]
    [InlineData(TileSet.Tokyo)]
    [InlineData(TileSet.Camino)]
    [InlineData(TileSet.SilkRoad)]
    public void EveryEventFromTheStartIsAStepEndingOnTheFinishedTable(TileSet tileSet)
    {
        var driver = Played(tileSet);
        var played = driver.Game;

        var (game, steps) = GameReplay.Build(Stored(driver));

        var started = driver.Stored.FindIndex(e => e.Type == GameEventType.StartGame);
        Assert.Equal(driver.Stored.Count - started, steps.Count);

        var last = steps[^1];
        Assert.Equal(played.Players.Select(p => p.Tiles.Select(t => t?.ISO)), last.Routes.Select(r => r.Select(t => t?.ISO)));
        Assert.Equal(played.Players.Select(p => p.TileInHand?.ISO), last.Hands.Select(t => t?.ISO));
        Assert.Equal(played.Discards.Select(p => p.Select(t => t.ISO)), last.Discards.Select(p => p.Select(t => t.ISO)));
        Assert.Equal(played.Deck.Select(t => t.ISO), last.Deck.Select(t => t.ISO));
        Assert.Equal(played.WinningPlayerIndex, game.WinningPlayerIndex);

        // the steps hold every activity entry from the start on, once each, in order
        var fromStart = played.Activity.SkipWhile(a => a.Type != ActivityType.Started).Select(a => a.Seq);
        Assert.Equal(fromStart, steps.SelectMany(s => s.Activity).Select(a => a.Seq));
        Assert.Equal(ActivityType.Won, steps[^1].Activity[^1].Type);
    }

    [Theory]
    [InlineData(TileSet.Europe)]
    [InlineData(TileSet.Tokyo)]
    [InlineData(TileSet.Camino)]
    public void TurnsCountEachPlayersTurnAfterTheDeal(TileSet tileSet)
    {
        var (game, steps) = GameReplay.Build(Stored(Played(tileSet)));

        Assert.Equal(0, steps[0].Turn);
        Assert.Null(steps[0].Player);
        Assert.All(steps.Zip(steps.Skip(1)), pair => Assert.InRange(pair.Second.Turn - pair.First.Turn, 0, 1));

        // within a turn, every turn event is the same player's; the next turn is the next seat's
        var turns = steps.Where(s => s.Turn > 0 && s.Player is not null).GroupBy(s => s.Turn).ToList();
        Assert.All(turns, t => Assert.Single(t.Select(s => s.Player).Distinct()));
        Assert.All(turns.Zip(turns.Skip(1)), pair =>
            Assert.Equal((pair.First.First().Player!.Value + 1) % game.Players.Count, pair.Second.First().Player));
        Assert.Equal(turns.Count, steps[^1].Turn);
    }

    [Fact]
    public void ADealtContinentStepAccountsForEveryTile()
    {
        var (_, steps) = GameReplay.Build(Stored(Played(TileSet.Europe)));
        var total = EuropeDeck.Tiles.Count;

        Assert.All(steps, s => Assert.Equal(total,
            s.Routes.Sum(r => r.Count(t => t is not null)) + s.Hands.Count(t => t is not null) + s.Discards.Sum(p => p.Length) + s.Deck.Length));
    }
}
