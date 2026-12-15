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
/// <summary>
/// One activity entry as a player sees it (see <see cref="GameActivity.ForViewer"/>).
/// <paramref name="Player"/> is the actor's current seat, or null for game events and players who have left;
/// <paramref name="Name"/> is their name at the time.
/// </summary>
public record NetworkActivity(int Seq, DateTime? At, ActivityType Type, int? Player, string? Name, int? Pile, Tile? Tile, Tile? SwappedOut, int? Stop, string? PreviousName, TileSet? Region);

public record NetworkGame(string Id, TileSet TileSet, int MinPlayers, int MaxPlayers, GameState GameState, NetworkPlayer[] Players, int CurrentPlayerIndex, List<Tile>[] Discards, Me? Me, WinningPlayer? WinningPlayer, int? WinningPlayerIndex, NetworkActivity[] Activity)
{
    /// <summary>Only the latest entries are sent; the feed shows fewer than this.</summary>
    public const int MaxActivity = 100;

    public NetworkGame(Game game, Guid me) : this(
        game.Id.ToTinyUuid(),
        game.TileSet,
        Game.MinPlayers,
        Game.MaxPlayers,
        GetGameState(game),
        game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me)).ToArray(),
        game.CurrentPlayerIndex,
        game.Discards,
        GetMe(game, me),
        GetWinningPlayer(game),
        game.WinningPlayerIndex,
        GetActivity(game, me)) { }

    private static NetworkActivity[] GetActivity(Game game, Guid me) =>
        game.Activity
            .TakeLast(MaxActivity)
            .Select(entry => entry.ForViewer(me))
            .Select(entry => new NetworkActivity(
                entry.Seq,
                entry.At,
                entry.Type,
                entry.PlayerId is Guid id && game.Players.FindIndex(p => p.Id == id) is var seat and >= 0 ? seat : null,
                entry.PlayerName,
                entry.Pile,
                entry.Tile,
                entry.SwappedOut,
                entry.Stop,
                entry.PreviousName,
                entry.Region))
            .ToArray();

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
