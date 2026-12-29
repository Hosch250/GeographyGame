using System.Text.Json;
using GeographyGame.Database;
using GeographyGame.Games;
using Microsoft.EntityFrameworkCore;
using DbEvent = GeographyGame.Database.Models.Event;
using DbGame = GeographyGame.Database.Models.Game;

namespace GeographyGame.CoreTests;

/// <summary>
/// A game with a deck in a known order. This is the only place that knows how to talk to the engine: moves are sent as
/// the JSON a browser sends, and the game is read back from storage after each one.
/// </summary>
internal sealed class Table
{
    private readonly string database = $"core-{Guid.NewGuid()}";
    private readonly Guid gameId = Guid.NewGuid();

    /// <summary>The game as stored after the last move.</summary>
    public Game Game { get; private set; } = null!;

    /// <summary>The people who have joined, host first.</summary>
    public List<Guid> People { get; } = [];

    public Player Current => Game.CurrentPlayer;

    public Player Host => Game.Players[0];

    /// <summary>A table with people waiting for the host to start. In a trip, everyone picks the first plan.</summary>
    public static async Task<Table> Open(IEnumerable<Tile> deck, int players = 2, TileSet tileSet = TileSet.Europe)
    {
        var table = new Table();
        await using (var db = table.Connect())
        {
            var game = new DbGame { Id = table.gameId, LastActiveOn = DateTime.UtcNow };
            game.Events.Add(new DbEvent
            {
                Actor = Guid.NewGuid(),
                CreatedOn = DateTime.UtcNow,
                EventType = (int)GameEventType.CreateGame,
                EventData = JsonSerializer.SerializeToDocument(new { TileSet = tileSet, Deck = deck }),
            });
            db.Games.Add(game);
            await db.SaveChangesAsync(TestContext.Current.CancellationToken);
        }

        await table.Reload();
        for (var i = 0; i < players; i++)
        {
            await table.Join();
        }

        return table;
    }

    /// <summary>A started game.</summary>
    public static async Task<Table> Started(IEnumerable<Tile> deck, int players = 2, TileSet tileSet = TileSet.Europe)
    {
        var table = await Open(deck, players, tileSet);
        await table.Start();
        return table;
    }

    /// <summary>A continent game past the first turns: routes full of tiles that link to nothing, then <paramref name="next"/> on the deck.</summary>
    public static async Task<Table> WithFullRoutes(params Tile[] next)
    {
        var table = await Started([.. Tiles.DealtInTurn(Tiles.Loose("A", 10), Tiles.Loose("B", 10)), .. Tiles.Loose("Pile", 3), .. next]);
        await table.FillRoutes();
        return table;
    }

    public async Task Join()
    {
        var person = Guid.NewGuid();
        var isTrip = Game.Destination is not null;
        await Send(person, GameEventType.PlayerJoin, isTrip ? new { Name = "Player", Template = 0 } : new { Name = "Player" });
        People.Add(person);
    }

    public Task Start() => Send(People[0], GameEventType.StartGame, new { });

    /// <summary>Draws from the deck, for the player whose turn it is unless <paramref name="by"/> is given.</summary>
    public Task Draw(Guid? by = null) => Send(by ?? Current.Id, GameEventType.DrawTile, new { DrawFrom = "Deck" });

    /// <param name="pile">0, 1 or 2.</param>
    public Task DrawFromPile(int pile) => Send(Current.Id, GameEventType.DrawTile, new { DrawFrom = $"Discard{pile + 1}" });

    /// <summary>Puts the tile in hand in a stop, counted from 0.</summary>
    public Task Place(int stop, Guid? by = null) => Send(by ?? Current.Id, GameEventType.PlayTile, new { AtIndex = stop });

    public Task Discard(int pile = 0, Guid? by = null) => Send(by ?? Current.Id, GameEventType.DiscardTile, new { DiscardTo = $"Discard{pile + 1}" });

    /// <summary>Trails and journeys: puts a placed tile back on a pile.</summary>
    public Task PutBack(int stop, int pile = 0) => Send(Current.Id, GameEventType.ReturnTile, new { AtIndex = stop, DiscardTo = $"Discard{pile + 1}" });

    /// <summary>The first turns: everyone draws and fills their next empty stop, until the routes are full or someone wins.</summary>
    public async Task FillRoutes()
    {
        while (Game.WinningPlayer is null && Game.Players.Any(p => p.Tiles.Contains(null)))
        {
            await Draw();
            await Place(Array.IndexOf(Current.Tiles, null));
        }
    }

    /// <summary>Checks that a move is against the rules and that trying it changed nothing.</summary>
    public async Task Refused(Func<Task> move)
    {
        var before = (await Steps()).Stored;
        await Assert.ThrowsAsync<GameRuleException>(move);
        await Reload();
        Assert.Equal(before, (await Steps()).Stored);
    }

    /// <summary>The table after every event since the start, with nothing hidden, and how many events are stored.</summary>
    public async Task<(List<ReplayStep> Steps, int Stored)> Steps()
    {
        await using var db = Connect();
        var (record, _) = await new GameManager(db).LoadGameAsync(gameId);
        return (GameReplay.Build(record).Steps, record.Events.Count);
    }

    private async Task Send(Guid person, GameEventType type, object data)
    {
        await using (var db = Connect())
        {
            await new GameManager(db).HandleEventAsync(gameId, new GameEvent(person, type, JsonSerializer.SerializeToDocument(data)));
        }

        await Reload();
    }

    private async Task Reload()
    {
        await using var db = Connect();
        Game = (await new GameManager(db).LoadGameAsync(gameId)).Item2;
    }

    private SqlContext Connect() => Connect(database);

    /// <summary>An in-memory database. It has no row version to fill in, so it mustn't insist on one.</summary>
    public static SqlContext Connect(string name) =>
        new(new DbContextOptionsBuilder<SqlContext>().UseInMemoryDatabase(name, o => o.EnableNullChecks(false)).Options);
}
