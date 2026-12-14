using GeographyGame.Database;
using GeographyGame.Games;
using Microsoft.EntityFrameworkCore;

namespace GeographyGame;

public record JoinableGame(string Id, TileSet Region, int PlayerCount, DateTime LastActiveOn);

public enum GameState
{
    NotStarted,
    InProgress,
    Finished
}

public record Me(Tile?[] TileSet, Tile? TileInHand, GameEventType[] NextActionTypes);
public record WinningPlayer(Tile?[] TileSet, Tile? TileInHand);

public record NetworkPlayer(string Name, bool IsMe);
public record NetworkGame(string Id, int MinPlayers, int MaxPlayers, GameState GameState, NetworkPlayer[] Players, int CurrentPlayerIndex, List<Tile>[] Discards, Me? Me, WinningPlayer? WinningPlayer, int? WinningPlayerIndex)
{
    public NetworkGame(Game game, Guid me) : this(
        game.Id.ToTinyUuid(),
        Game.MinPlayers,
        Game.MaxPlayers,
        GetGameState(game),
        game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me)).ToArray(),
        game.CurrentPlayerIndex,
        game.Discards,
        GetMe(game, me),
        GetWinningPlayer(game),
        game.WinningPlayerIndex) { }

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

    private static Me? GetMe(Game game, Guid me)
    {
        var player = game.Players.SingleOrDefault(s => s.Id == me);
        if (player is null)
        {
            return null;
        }

        return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me));
    }

    private static WinningPlayer? GetWinningPlayer(Game game)
    {
        if (game.WinningPlayer is null)
        {
            return null;
        }

        return new WinningPlayer(
            game.WinningPlayer.Tiles,
            game.WinningPlayer.TileInHand);
    }
}

public class GameQueries(ISqlContext sqlContext, GameManager gameManager)
{
    private static readonly int[] StartedEventTypes =
        [(int)GameEventType.StartGame, (int)GameEventType.DrawTile, (int)GameEventType.PlayTile, (int)GameEventType.DiscardTile];

    public async ValueTask<List<JoinableGame>> GetJoinableGamesAsync()
    {
        var games = await sqlContext.Games
            .Where(w => !w.Events.Any(e => StartedEventTypes.Contains(e.EventType)))
            .Select(s => new
            {
                s.Id,
                s.LastActiveOn,
                PlayerCount = s.Events.Count(e => e.EventType == (int)GameEventType.PlayerJoin) - s.Events.Count(e => e.EventType == (int)GameEventType.PlayerLeave),
                CreateEventData = s.Events.Where(e => e.EventType == (int)GameEventType.CreateGame).Select(e => e.EventData).FirstOrDefault()
            })
            .Where(w => w.PlayerCount > 0 && w.PlayerCount < Game.MaxPlayers)
            .OrderByDescending(o => o.LastActiveOn)
            .ToListAsync();

        return games
            .Where(w => w.CreateEventData is not null)
            .Select(s => new JoinableGame(
                s.Id.ToTinyUuid(),
                s.CreateEventData!.FromJsonDocument<CreateGameEvent>().TileSet,
                s.PlayerCount,
                s.LastActiveOn))
            .ToList();
    }

    public async ValueTask<NetworkGame> GetGameAsync(Guid gameId, Guid playerId)
    {
        var (_, game) = await gameManager.LoadGameAsync(gameId);

        return new NetworkGame(game, playerId);
    }
}
