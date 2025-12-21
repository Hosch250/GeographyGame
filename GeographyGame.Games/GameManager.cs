using GeographyGame.Database;
using GeographyGame.Games.Database;
using GeographyGame.Games.Decks;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
namespace GeographyGame.Games;

public record GameEvent(Guid PlayerId, GameEventType Type, JsonDocument Data);
public enum GameEventType
{
    CreateGame = 1,
    PlayerJoin = 2,
    PlayerLeave = 3,
    DrawTile = 4,
    PlayTile = 5,
    DiscardTile = 6,
    ChangeName = 7,
    StartGame = 8
}

public class GameManager(ISqlContext sqlContext)
{
    public async Task<Game> CreateGameAsync(TileSet tileSet, Guid playerId, string playerName)
    {
        var game = new Game(Guid.NewGuid());

        var createEv = new CreateGameEvent(tileSet, tileSet switch
        {
            TileSet.NorthAmerica => NorthAmericaDeck.Tiles,
            _ => throw new NotImplementedException()
        });
        game.Handle(createEv);

        var joinEv = new PlayerJoinEvent(playerId, string.IsNullOrWhiteSpace(playerName) ? "<Player 1>" : playerName);
        game.Handle(joinEv);

        var dbRecord = new GeographyGame.Database.Models.Game
        {
            Id = game.Id
        };
        AppendEvent(dbRecord, new GameEvent(playerId, GameEventType.CreateGame, createEv.ToJsonDocument()));
        AppendEvent(dbRecord, new GameEvent(playerId, GameEventType.PlayerJoin, joinEv.ToJsonDocument()));

        sqlContext.Games.Add(dbRecord);
        await sqlContext.SaveChangesAsync();

        return game;
    }

    public async Task<Game> HandleEventAsync(Guid gameId, GameEvent gameEvent)
    {
        var (dbRecord, game) = await LoadGameAsync(gameId);

        // these events can be taken by any player without waiting for "their turn"
        // specific validation of all events is handled inside the game class
        GameEventType[] nonValidated = [GameEventType.CreateGame, GameEventType.PlayerJoin, GameEventType.PlayerLeave, GameEventType.ChangeName];
        if (!nonValidated.Contains(gameEvent.Type) && gameEvent.PlayerId != game.CurrentPlayer.Id)
        {
            throw new Exception("Wait for your turn");
        }

        await HandleEventAsync(game, gameEvent);

        AppendEvent(dbRecord, gameEvent);
        await sqlContext.SaveChangesAsync();

        return game;
    }

    public async Task<(GeographyGame.Database.Models.Game, Game)> LoadGameAsync(Guid id)
    {
        var dbRecord = await sqlContext.Games.Include(i => i.Events).FirstOrDefaultAsync(f => f.Id == id) ?? throw new Exception($"Key '{id}' was not found");

        var game = new Game(dbRecord.Id);
        foreach (var ev in dbRecord.Events.OrderBy(o => o.CreatedOn))
        {
            await HandleEventAsync(game, new GameEvent(ev.Actor, (GameEventType)ev.EventType, ev.EventData!));
        }

        return (dbRecord, game);
    }

    private async Task HandleEventAsync(Game game, GameEvent gameEvent)
    {
        dynamic data = (gameEvent.Type) switch
        {
            GameEventType.CreateGame => gameEvent.Data.FromJsonDocument<CreateGameEvent>()!,
            GameEventType.PlayerJoin => gameEvent.Data.FromJsonDocument<PlayerJoinEvent>()! with { Id = gameEvent.PlayerId },
            GameEventType.PlayerLeave => gameEvent.Data.FromJsonDocument<PlayerLeaveEvent>()! with { Id = gameEvent.PlayerId },
            GameEventType.DrawTile => gameEvent.Data.FromJsonDocument<DrawTileEvent>()!,
            GameEventType.PlayTile => gameEvent.Data.FromJsonDocument<PlayTileEvent>()!,
            GameEventType.DiscardTile => gameEvent.Data.FromJsonDocument<DiscardTileEvent>()!,
            GameEventType.ChangeName => gameEvent.Data.FromJsonDocument<ChangeNameEvent>()! with { Id = gameEvent.PlayerId },
            GameEventType.StartGame => gameEvent.Data.FromJsonDocument<StartGameEvent>()!,
            _ => throw new NotImplementedException()
        };

        game.Handle(data);
        await AutomatedEventsAsync(game);
    }

    private static void AppendEvent(GeographyGame.Database.Models.Game game, GameEvent ev)
    {
        game.Events.Add(new GeographyGame.Database.Models.Event
        {
            Actor = ev.PlayerId,
            CreatedOn = DateTime.UtcNow,
            EventData = ev.Data,
            EventType = (int)ev.Type
        });
    }

    private async Task AutomatedEventsAsync(Game game)
    {
        if (!game.IsStarted)
        {
            return;
        }

        if (game.Discards.All(a => a.Count == 0) && !game.Players.Any(a => a.IsSeeding))
        {
            game.RevealDiscards();
        }

        if (game.CurrentPlayer.IsSeeding && game.CurrentPlayer.TileInHand is null)
        {
            await HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck).ToJsonDocument()));
        }
    }
}
