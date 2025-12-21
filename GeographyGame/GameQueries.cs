using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Database;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace GeographyGame;

public record JoinableGame(string Id, TileSet Region, int PlayerCount, DateTime LastActiveOn);

public enum GameState
{
    NotStarted,
    InProgress,
    Finished
}

public record Me(Tile?[] TileSet, Tile? TileInHand, GameEventType[] NextActionTypes);

public record NetworkPlayer(string Name, bool IsMe);
public record NetworkGame(string Id, int MinPlayers, int MaxPlayers, GameState GameState, NetworkPlayer[] Players, int CurrentPlayerIndex, List<Tile>[] Discards, Me? Me)
{
    public NetworkGame(Game game, Guid me, GameEventType lastActionType) : this(
        game.Id.ToTinyUuid(),
        Game.MinPlayers,
        Game.MaxPlayers,
        GetGameState(game),
        game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me)).ToArray(),
        game.CurrentPlayerIndex,
        game.Discards,
        game.Players.Any(a => a.Id == me) ? new Me(game.Players.Single(s => s.Id == me).Tiles, game.Players.Single(s => s.Id == me).TileInHand, game.AvailableActions(me, lastActionType)) : null) { }

    public static NetworkGame Create(Database.Models.Game dbGame, Game game, Guid me)
    {
        var lastAction = dbGame.Events.OrderBy(l => l.CreatedOn).Last();

        GameEventType[] nextAction;
        if (game.WinningPlayer is not null)
        {
            nextAction = [];
        }
        else if (!game.IsStarted && game.Players.Count >= Game.MinPlayers && game.Players[0].Id == me)
        {
            nextAction = [GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.StartGame];
        }
        else if (!game.IsStarted)
        {
            nextAction = [GameEventType.PlayerLeave, GameEventType.ChangeName];
        }
        if (game.Players[game.CurrentPlayerIndex].TileInHand is null)
        {
            nextAction = [GameEventType.DrawTile];
        }
        else if (lastAction.EventType == (int) GameEventType.PlayTile)
        {
            nextAction = [GameEventType.DiscardTile];
        }
        else
        {
            nextAction = [GameEventType.PlayTile, GameEventType.DiscardTile];
        }

        var meObj = game.Players.Any(a => a.Id == me)
            ? new Me(game.Players.Single(s => s.Id == me).Tiles, game.Players.Single(s => s.Id == me).TileInHand, nextAction)
            : null;

        return new(
                game.Id.ToTinyUuid(),
                Game.MinPlayers,
                Game.MaxPlayers,
                GetGameState(game),
                game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me)).ToArray(),
                game.CurrentPlayerIndex,
                game.Discards,
                meObj);
    }

    private static GameState GetGameState(Game game)
    {
        if (!game.IsStarted)
        {
            return GameState.NotStarted;
        }

        if (game.WinningPlayer is not null)
        {
            return GameState.Finished;
        }

        return GameState.InProgress;
    }
}

public class GameQueries(ISqlContext sqlContext, IHttpContextAccessor context, GameManager gameManager)
{
    public async ValueTask<List<JoinableGame>> GetJoinableGamesAsync()
    {
        var games = await sqlContext.Games
            .Where(w => (w.Events.Count(w => w.EventType == (int)GameEventType.PlayerJoin) - w.Events.Count(w => w.EventType == (int)GameEventType.PlayerLeave)) < Game.MaxPlayers)     // these games have slots open still
            .Where(w => w.Events.Count(w => new[] { (int)GameEventType.StartGame, (int)GameEventType.DrawTile, (int)GameEventType.PlayTile, (int)GameEventType.DiscardTile }.Contains(w.EventType)) == 0)                                                                                         // and they have not yet been started
            .Include(i => i.Events)
            .ToListAsync();

        return games
            .Select(s =>
                new JoinableGame(
                    s.Id.ToTinyUuid(),
                    s.Events.Single(s => s.EventType == (int)GameEventType.CreateGame).EventData!.FromJsonDocument<CreateGameEvent>().TileSet,
                    s.Events.Count(s => s.EventType == (int)GameEventType.PlayerJoin) - s.Events.Count(s => s.EventType == (int)GameEventType.PlayerLeave),
                    s.Events.OrderByDescending(o => o.CreatedOn).First().CreatedOn))
            .ToList();
    }

    public async ValueTask<NetworkGame> GetGameAsync(string gameId)
    {
        var (dbGame, game) = await gameManager.LoadGameAsync(gameId.FromTinyUuid());

        return new NetworkGame(game, GetPlayerId(context.HttpContext!), (GameEventType) dbGame.Events.OrderBy(o => o.CreatedOn).Last().EventType);
    }

    private Guid GetPlayerId(HttpContext context) => Guid.Parse(context.User.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
