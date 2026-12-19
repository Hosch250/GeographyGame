using GeographyGame.Games;
using DbEvent = GeographyGame.Database.Models.Event;
using DbGame = GeographyGame.Database.Models.Game;

namespace GeographyGame.Tests;

/// <summary>
/// Builds a stored game by applying events the way the server does, so tests can put finished games in the
/// database without playing them through the API with a random deck.
/// </summary>
internal sealed class GameSeeder
{
    private readonly Game game = new(Guid.NewGuid());

    public DbGame Stored { get; } = new();

    public Game Game => game;

    private GameSeeder(TileSet tileSet, List<Tile> deck, Guid host, GameMode mode)
    {
        Stored.Id = game.Id;
        Record(host, GameEventType.CreateGame, new CreateGameEvent(tileSet, deck, mode));
    }

    /// <summary>A Grand Tour game where <paramref name="players"/> have joined, in order; the first is the host.</summary>
    public static GameSeeder Joined(TileSet tileSet, List<Tile> deck, params Guid[] players) =>
        JoinedIn(GameMode.GrandTour, tileSet, deck, players);

    /// <summary>A game in <paramref name="mode"/> where <paramref name="players"/> have joined, in order; the first is the host.</summary>
    public static GameSeeder JoinedIn(GameMode mode, TileSet tileSet, List<Tile> deck, params Guid[] players)
    {
        var seeder = new GameSeeder(tileSet, deck, players[0], mode);
        foreach (var player in players)
        {
            seeder.Record(player, GameEventType.PlayerJoin, new PlayerJoinEvent(player, $"P{player.ToString()[..4]}"));
        }
        return seeder;
    }

    /// <summary>A Grand Tour continent game the player at <paramref name="winner"/> wins while seeding; the others lose.</summary>
    public static GameSeeder Won(TileSet tileSet, int winner, params Guid[] players) =>
        WonIn(GameMode.GrandTour, tileSet, winner, players);

    /// <summary>A continent game in <paramref name="mode"/> the player at <paramref name="winner"/> wins while seeding.</summary>
    public static GameSeeder WonIn(GameMode mode, TileSet tileSet, int winner, params Guid[] players)
    {
        var seeder = JoinedIn(mode, tileSet, DeckWhereSeedingDealsAChain(players.Length, winner), players);
        seeder.Record(players[0], GameEventType.StartGame, new StartGameEvent());
        while (seeder.game.WinningPlayer is null)
        {
            var current = seeder.game.CurrentPlayer;
            seeder.Record(current.Id, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            seeder.Record(current.Id, GameEventType.PlayTile, new PlayTileEvent(Array.IndexOf(current.Tiles, null)));
        }
        return seeder;
    }

    public GameSeeder Record(Guid actor, GameEventType type, object data)
    {
        var applied = EventApplier.Apply(game, new GameEvent(actor, type, data.ToJsonDocument()), isReplay: false);
        return Store(actor, type, applied.Data);
    }

    /// <summary>Stores an event without applying it: for games that no longer replay.</summary>
    public GameSeeder Store(Guid actor, GameEventType type, object data)
    {
        Stored.LastActiveOn = DateTime.UtcNow;
        Stored.Events.Add(new DbEvent
        {
            Actor = actor,
            CreatedOn = Stored.LastActiveOn,
            EventType = (int)type,
            EventData = data as System.Text.Json.JsonDocument ?? data.ToJsonDocument(),
        });
        return this;
    }

    public DbGame LastActive(DateTime at)
    {
        Stored.LastActiveOn = at;
        return Stored;
    }

    /// <summary>Plenty of unconnected tiles: no one can win.</summary>
    public static List<Tile> Fillers(string prefix, int count) =>
        Enumerable.Range(0, count).Select(i => new Tile($"{prefix}{i}", $"{prefix}{i}", 1, [])).ToList();

    /// <summary>A deck where seeding deals <paramref name="winner"/> ten tiles that border each other in order.</summary>
    private static List<Tile> DeckWhereSeedingDealsAChain(int playerCount, int winner)
    {
        var deck = new List<Tile>();
        for (var round = 0; round < Game.HandSize; round++)
        {
            for (var player = 0; player < playerCount; player++)
            {
                deck.Add(player == winner
                    ? new Tile($"C{round}", $"C{round}", 1, new[] { round - 1, round + 1 }.Where(n => n >= 0 && n < Game.HandSize).Select(n => $"C{n}").ToArray())
                    : new Tile($"F{player}-{round}", $"F{player}-{round}", 1, []));
            }
        }
        deck.AddRange(Fillers("X", 6));
        return deck;
    }
}
