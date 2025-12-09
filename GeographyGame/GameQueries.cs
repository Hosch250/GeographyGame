using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Database;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame;

public record JoinableGame(Guid Id, TileSet Region, int PlayerCount, DateTime LastActiveOn);
public record NetworkGame(string[] PlayerNames, List<Tile>[] Discards);

public class GameQueries(ISqlContext sqlContext, GameManager gameManager)
{
    public async ValueTask<List<JoinableGame>> GetJoinableGamesAsync()
    {
        var games = await sqlContext.Games
            .Where(w => (w.Events.Count(w => w.EventType == (int)GameEventType.PlayerJoin) - w.Events.Count(w => w.EventType == (int)GameEventType.PlayerLeave)) < Game.MaxPlayers)     // these games have slots open still
            .Where(w => w.Events.Count(w => w.EventType > (int)GameEventType.PlayerLeave) == 0)                                                                                          // and they have not yet been started
            .Include(i => i.Events)
            .ToListAsync();

        return games
            .Select(s =>
                new JoinableGame(
                    s.Id,
                    s.Events.Single(s => s.EventType == (int)GameEventType.CreateGame).EventData!.Deserialize<CreateGameEvent>()!.TileSet,
                    s.Events.Count(s => s.EventType == (int)GameEventType.PlayerJoin),
                    s.Events.OrderByDescending(o => o.CreatedOn).First().CreatedOn))
            .ToList();
    }

    public async ValueTask<NetworkGame> GetGameAsync(Guid gameId)
    {
        var (_, game) = await gameManager.LoadGameAsync(gameId);
        return new NetworkGame(game.Players.Select(s => s.Name).ToArray(), game.Discards);
    }
}
