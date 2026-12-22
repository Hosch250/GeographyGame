using GeographyGame.Database;
using GeographyGame.Games;
using Microsoft.EntityFrameworkCore;

namespace GeographyGame;

public class GameQueries(ISqlContext sqlContext, GameManager gameManager, GameReviewCache reviews, BotRunner bots)
{
    private static readonly int[] StartedEventTypes =
        [(int)GameEventType.StartGame, (int)GameEventType.DrawTile, (int)GameEventType.PlayTile, (int)GameEventType.DiscardTile];

    /// <summary>A game no one has touched in this long before it started is dropped from the open games.</summary>
    public static readonly TimeSpan OpenGameMaxIdle = TimeSpan.FromHours(1);

    /// <summary>
    /// Open games the player may join: every Free play game, and Grand Tour games on decks they have a visa for. A game
    /// that hasn't started and has been idle for over <see cref="OpenGameMaxIdle"/> isn't offered, and neither is a
    /// private one or one the host removed the player from.
    /// </summary>
    public async ValueTask<List<JoinableGame>> GetJoinableGamesAsync(Guid playerId)
    {
        var idleSince = DateTime.UtcNow - OpenGameMaxIdle;
        var games = await sqlContext.Games
            .Where(w => w.LastActiveOn >= idleSince)
            .Where(w => !w.Events.Any(e => StartedEventTypes.Contains(e.EventType)))
            .Select(s => new
            {
                s.Id,
                s.LastActiveOn,
                PlayerCount = s.Events.Count(e => e.EventType == (int)GameEventType.PlayerJoin) - s.Events.Count(e => e.EventType == (int)GameEventType.PlayerLeave),
                CreateEventData = s.Events.Where(e => e.EventType == (int)GameEventType.CreateGame).Select(e => e.EventData).FirstOrDefault(),
                // the latest privacy change, if the host made one since creating the game
                PrivacyEventData = s.Events.Where(e => e.EventType == (int)GameEventType.SetPrivacy).OrderByDescending(e => e.Id).Select(e => e.EventData).FirstOrDefault(),
                // the host's removals; stored with the removed player's id and seat
                RemovalData = s.Events.Where(e => e.EventType == (int)GameEventType.PlayerLeave && e.Actor != playerId).Select(e => e.EventData).ToList(),
            })
            .Where(w => w.PlayerCount > 0 && w.PlayerCount < Game.MaxPlayers)
            .OrderByDescending(o => o.LastActiveOn)
            .ToListAsync();

        var open = games
            .Where(w => w.CreateEventData is not null)
            .Select(s => (Game: s, Create: s.CreateEventData!.FromJsonDocument<CreateGameEvent>()))
            .Where(o => !(o.Game.PrivacyEventData?.FromJsonDocument<SetPrivacyEvent>().Private ?? o.Create.Private))
            .Where(o => !o.Game.RemovalData.Any(d => d is not null && d.FromJsonDocument<PlayerLeaveEvent>() is { Seat: not null } leave && leave.Id == playerId))
            .ToList();

        // continents are open to everyone, so the passport is only replayed when a Grand Tour game needs a visa
        static bool NeedsVisa(CreateGameEvent create) => Passport.NeedsVisa(create.Mode, create.TileSet);
        var passport = open.Any(o => NeedsVisa(o.Create)) ? await Passport.LoadAsync(sqlContext, reviews, playerId) : null;

        return open
            .Where(o => !NeedsVisa(o.Create) || passport!.CanPlay(o.Create.TileSet))
            .Select(o => new JoinableGame(o.Game.Id.ToTinyUuid(), o.Create.TileSet, o.Game.PlayerCount, o.Game.LastActiveOn, o.Create.Mode))
            .ToList();
    }

    public async ValueTask<NetworkGame> GetGameAsync(Guid gameId, Guid playerId)
    {
        var (_, game) = await gameManager.LoadGameAsync(gameId);

        // picks up a game left waiting on a bot, after a restart say
        bots.Kick(game);
        return new NetworkGame(game, playerId);
    }

    /// <summary>
    /// A won game, event by event, with nothing hidden. Anyone who can open the game can open its replay, but only
    /// once it is won: until then it would give away the routes and the deck.
    /// </summary>
    public async ValueTask<NetworkReplay> GetReplayAsync(Guid gameId, Guid playerId)
    {
        var (dbRecord, _) = await gameManager.LoadGameAsync(gameId);
        var (game, steps) = GameReplay.Build(dbRecord);
        if (game.WinningPlayer is null)
        {
            throw new GameRuleException("The replay opens once the game is won");
        }

        return NetworkReplay.From(game, steps, playerId);
    }
}
