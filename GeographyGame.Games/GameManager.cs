using GeographyGame.Database.Models;
using GeographyGame.Games.Database;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame.Games;

public record GameEvent(Guid PlayerId, GameEventType Type, JsonDocument? Data = null);
public enum GameEventType
{
    Unknown = 0,
    CreateGame = 1,
    PlayerJoin = 2,
    DrawTile = 3,
    PlayTile = 4,
    DiscardTile = 5
}

public class GameManager(ISqlContext sqlContext)
{
    public async Task<Game> LoadGameAsync(Guid id)
    {
        var dbRecord = await sqlContext.Games.Include(i => i.Events).FirstOrDefaultAsync(f => f.Id == id) ?? throw new Exception($"Key '{id}' was not found");

        var game = new Game();
        foreach (var ev in dbRecord.Events.OrderBy(o => o.CreatedOn))
        {
            HandleEvent(game, new GameEvent(ev.Actor, (GameEventType) ev.EventType, ev.EventData));
        }

        return game;
    }

    public async Task<Game> HandleEventAsync(Guid gameId, GameEvent gameEvent)
    {
        var game = await LoadGameAsync(gameId);
        if (gameEvent.PlayerId != game.CurrentPlayer.Id)
        {
            throw new Exception("Wait for your turn");
        }

        HandleEvent(game, gameEvent);

        await SaveEvent();

        return game;

        async Task SaveEvent()
        {
            var dbRecord = await sqlContext.Games.FindAsync(gameId);
            dbRecord!.Events.Add(new GeographyGame.Database.Models.Event
            {
                Actor = gameEvent.PlayerId,
                CreatedOn = DateTime.UtcNow,
                EventData = gameEvent.Data,
                EventType = (int)gameEvent.Type
            });

            await sqlContext.SaveChangesAsync();
        }
    }

    private static void HandleEvent(Game game, GameEvent gameEvent)
    {
        dynamic data = (gameEvent.Type) switch
        {
            GameEventType.CreateGame => gameEvent.Data!.Deserialize<CreateGameEvent>()!,
            GameEventType.PlayerJoin => gameEvent.Data!.Deserialize<PlayerJoinEvent>()!,
            GameEventType.DrawTile => gameEvent.Data!.Deserialize<DrawTileEvent>()!,
            GameEventType.PlayTile => gameEvent.Data!.Deserialize<PlayTileEvent>()!,
            GameEventType.DiscardTile => gameEvent.Data!.Deserialize<DiscardTileEvent>()!,
            _ => throw new NotImplementedException()
        };

        game.Handle(data);
    }
}
