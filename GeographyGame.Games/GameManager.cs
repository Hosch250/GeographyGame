using GeographyGame.Database;
using GeographyGame.Games.Decks;
using Microsoft.EntityFrameworkCore;
using DbGame = GeographyGame.Database.Models.Game;
using DbEvent = GeographyGame.Database.Models.Event;

namespace GeographyGame.Games;

public class GameManager(ISqlContext sqlContext)
{
    // these events can be taken by any player without waiting for "their turn"
    // specific validation of all events is handled inside the game class
    private static readonly GameEventType[] AnyTimeEvents = [GameEventType.PlayerJoin, GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.ChooseTemplate, GameEventType.SetPrivacy, GameEventType.SetGoals, GameEventType.ChooseGoal];

    /// <param name="goals">Goal cards on (continent decks only).</param>
    public async Task<Game> CreateGameAsync(TileSet tileSet, Guid playerId, string playerName, GameMode mode = GameMode.GrandTour, bool isPrivate = false, bool goals = false)
    {
        var deck = tileSet switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.Tiles,
            TileSet.SouthAmerica => SouthAmericaDeck.Tiles,
            TileSet.Europe => EuropeDeck.Tiles,
            TileSet.Africa => AfricaDeck.Tiles,
            TileSet.Asia => AsiaDeck.Tiles,
            TileSet.Oceania => OceaniaDeck.Tiles,
            _ => DestinationDecks.For(tileSet)?.NewDeck() ?? RouteDecks.For(tileSet)?.NewDeck() ?? EmpireDecks.For(tileSet)?.NewDeck() ?? throw new GameRuleException($"Unknown tile set '{tileSet}'")
        };

        var game = new Game(Guid.NewGuid());
        var dbRecord = new DbGame { Id = game.Id };

        var now = DateTime.UtcNow;
        AppendEvent(dbRecord, EventApplier.Apply(game, new GameEvent(playerId, GameEventType.CreateGame, new CreateGameEvent(tileSet, deck, mode, isPrivate, goals).ToJsonDocument()), isReplay: false, now), now);
        AppendEvent(dbRecord, EventApplier.Apply(game, new GameEvent(playerId, GameEventType.PlayerJoin, new PlayerJoinEvent(playerId, playerName).ToJsonDocument()), isReplay: false, now), now);

        sqlContext.Games.Add(dbRecord);
        await sqlContext.SaveChangesAsync();

        return game;
    }

    /// <param name="check">Runs on the loaded game before the event applies, to refuse it (a visa check on joining).</param>
    public async Task<Game> HandleEventAsync(Guid gameId, GameEvent gameEvent, Func<Game, Task>? check = null)
    {
        if (gameEvent.Type == GameEventType.CreateGame)
        {
            throw new GameRuleException("Games can only be created through the create endpoint");
        }

        var (dbRecord, game) = await LoadGameAsync(gameId);

        if (!AnyTimeEvents.Contains(gameEvent.Type) && gameEvent.PlayerId != game.CurrentPlayer.Id)
        {
            throw new GameRuleException("Wait for your turn");
        }

        if (check is not null)
        {
            await check(game);
        }

        var now = DateTime.UtcNow;
        AppendEvent(dbRecord, EventApplier.Apply(game, gameEvent, isReplay: false, now), now);

        // LastActiveOn changes on every append, so the Games row is updated and EF checks its rowversion:
        // a concurrent append to the same game fails with DbUpdateConcurrencyException instead of interleaving
        await sqlContext.SaveChangesAsync();

        return game;
    }

    public async Task<(DbGame, Game)> LoadGameAsync(Guid id)
    {
        var dbRecord = await sqlContext.Games.Include(i => i.Events).FirstOrDefaultAsync(f => f.Id == id)
            ?? throw new GameNotFoundException(id.ToTinyUuid());

        return (dbRecord, Replay(dbRecord));
    }

    /// <summary>Rebuilds a game from its stored events, which must be loaded.</summary>
    public static Game Replay(DbGame dbRecord)
    {
        var game = new Game(dbRecord.Id);
        foreach (var ev in dbRecord.Events.OrderBy(o => o.Id))
        {
            // stored times are UTC, but come back from the database with an unspecified kind
            EventApplier.Apply(game, new GameEvent(ev.Actor, (GameEventType)ev.EventType, ev.EventData!), isReplay: true, DateTime.SpecifyKind(ev.CreatedOn, DateTimeKind.Utc));
        }

        return game;
    }

    private static void AppendEvent(DbGame game, GameEvent ev, DateTime now)
    {
        game.LastActiveOn = now;
        game.Events.Add(new DbEvent
        {
            Actor = ev.PlayerId,
            CreatedOn = now,
            EventData = ev.Data,
            EventType = (int)ev.Type
        });
    }
}
