using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Database;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame;

public record JoinableGame(TileSet Region, int PlayerCount, DateTime LastActiveOn);
public record NetworkGame(string[] PlayerNames, List<Tile>[] Discards);

public class GameQueries(ISqlContext sqlContext)
{
    public List<JoinableGame> GetJoinableGames()
    {
        var playerJoin = (int)GameEventType.PlayerJoin;

        var games = sqlContext.Games
            .Where(w => w.Events.Count(w => w.EventType == playerJoin) < Game.MaxPlayers)   // these games have slots open still
            .Where(w => w.Events.Count(w => w.EventType > playerJoin) == 0)                 // and they have not yet been started
            .Include(i => i.Events)
            .ToList();

        return games
            .Select(s =>
                new JoinableGame(
                    s.Events.Single(s => s.EventType == (int)GameEventType.CreateGame).EventData!.Deserialize<CreateGameEvent>()!.TileSet,
                    s.Events.Count(s => s.EventType == playerJoin),
                    s.Events.OrderByDescending(o => o.CreatedOn).First().CreatedOn))
            .ToList();
    }
}
