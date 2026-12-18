using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Decks;
using Microsoft.EntityFrameworkCore;

namespace GeographyGame;

/// <param name="Mode">Grand Tour or Free play. Grand Tour games on decks the player has no visa for aren't listed.</param>
public record JoinableGame(string Id, TileSet Region, int PlayerCount, DateTime LastActiveOn, GameMode Mode);

public enum GameState
{
    NotStarted,
    InProgress,
    Finished
}

/// <param name="Slots">Destination games, once the routes are dealt: the slot type of each route position.</param>
/// <param name="OpenSlots">Route games: the empty slots the tile in hand can go in now (null with no tile in hand).</param>
/// <param name="BlockedPiles">Route games: discard piles whose top tile can't be taken while the weather lasts.</param>
public record Me(Tile?[] TileSet, Tile? TileInHand, GameEventType[] NextActionTypes, DaySlot[]? Slots, int[]? OpenSlots = null, bool[]? BlockedPiles = null);
public record WinningPlayer(Tile?[] TileSet, Tile? TileInHand, DaySlot[]? Slots);

/// <param name="Template">Destination games: the itinerary template (0-2) the player picked, or null if they haven't yet.</param>
public record NetworkPlayer(string Name, bool IsMe, int? Template);

/// <summary>A place in a destination deck. <paramref name="Only"/> is Am or Pm for a half day that fits only that slot.</summary>
public record NetworkPlace(string Code, string Name, bool FullDay, DaySlot? Only, int Copies);

/// <summary>
/// A destination deck's rules: the trip, its three itinerary templates (0-based full days) and every place, so the
/// client can name a tile's links and show which slots it fits.
/// </summary>
public record NetworkDestination(string Title, string Country, int TripDays, int[][] Templates, NetworkPlace[] Places)
{
    public NetworkDestination(DestinationDeck deck) : this(
        deck.Title,
        deck.Country,
        deck.TripDays,
        [.. deck.Templates],
        [.. deck.DistinctTiles.Select(t => new NetworkPlace(
            t.ISO,
            t.Name,
            deck.IsFullDay(t),
            deck.AmOnlyCodes.Contains(t.ISO) ? DaySlot.Am : deck.PmOnlyCodes.Contains(t.ISO) ? DaySlot.Pm : null,
            t.CountInDeck))]) { }
}
/// <summary>A place in a trail or journey: the slot kinds it fits, its stage or leg, and whether it is a gateway.</summary>
public record NetworkRoutePlace(string Code, string Name, RouteSlotKind[] Fits, int? Section, bool Gateway, int? WeatherDay, int Copies);

/// <summary>A trail or journey's rules: its slots, stage or leg names and every place.</summary>
public record NetworkRoute(string Title, RouteDeckKind Kind, string[] Countries, string[] Sections, int TripDays, RouteSlot[] Slots, NetworkRoutePlace[] Places)
{
    public NetworkRoute(RouteDeck deck) : this(
        deck.Title,
        deck.Kind,
        [.. deck.Countries],
        [.. deck.Sections],
        deck.TripDays,
        [.. deck.Slots],
        [.. deck.Places.Select(p => new NetworkRoutePlace(p.Tile.ISO, p.Tile.Name, p.Fits, p.Section, p.Gateway, p.WeatherDay, p.Tile.CountInDeck))]) { }
}

/// <summary>Route games: the weather in play, the day it locks and the seat of the player who drew it.</summary>
public record NetworkWeather(Tile Tile, int Day, int Player);

/// <summary>
/// One activity entry as a player sees it (see <see cref="GameActivity.ForViewer"/>).
/// <paramref name="Player"/> is the actor's current seat, or null for game events and players who have left;
/// <paramref name="Name"/> is their name at the time.
/// </summary>
public record NetworkActivity(int Seq, DateTime? At, ActivityType Type, int? Player, string? Name, int? Pile, Tile? Tile, Tile? SwappedOut, int? Stop, string? PreviousName, TileSet? Region, int? Template);

/// <param name="Destination">The destination deck's rules, or null for a continent game.</param>
/// <param name="RouteLength">Stops in every route: 10 for a continent, the trip's slots for a destination.</param>
/// <param name="Mode">Grand Tour or Free play: only a Grand Tour win earns visas.</param>
/// <param name="Route">The trail or journey's rules, or null unless the game is played on one.</param>
/// <param name="Weather">Route games: the weather in play, or null.</param>
public record NetworkGame(string Id, TileSet TileSet, int MinPlayers, int MaxPlayers, GameState GameState, NetworkPlayer[] Players, int CurrentPlayerIndex, List<Tile>[] Discards, Me? Me, WinningPlayer? WinningPlayer, int? WinningPlayerIndex, NetworkActivity[] Activity, NetworkDestination? Destination, int RouteLength, GameMode Mode, NetworkRoute? Route = null, NetworkWeather? Weather = null)
{
    /// <summary>Only the latest entries are sent; the feed shows fewer than this.</summary>
    public const int MaxActivity = 100;

    public NetworkGame(Game game, Guid me) : this(
        game.Id.ToTinyUuid(),
        game.TileSet,
        Game.MinPlayers,
        Game.MaxPlayers,
        GetGameState(game),
        game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me, s.Template)).ToArray(),
        game.CurrentPlayerIndex,
        game.Discards,
        GetMe(game, me),
        GetWinningPlayer(game),
        game.WinningPlayerIndex,
        GetActivity(game, me),
        game.Destination is { } destination ? new NetworkDestination(destination) : null,
        game.RouteLength,
        game.Mode,
        game.Route is { } route ? new NetworkRoute(route) : null,
        game.Weather is { } weather && game.LockedDay is int day && game.WeatherBy is int by ? new NetworkWeather(weather, day, by) : null) { }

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
                entry.Region,
                entry.Template))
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

        if (game.Route is not null && game.IsStarted)
        {
            int[]? open = player.TileInHand is { } hand ? game.OpenSlots(player, hand) : null;
            return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots, open, game.BlockedPiles(player));
        }

        return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots);
    }

    private static WinningPlayer? GetWinningPlayer(Game game)
    {
        if (game.WinningPlayer is null)
        {
            return null;
        }

        return new WinningPlayer(
            game.WinningPlayer.Tiles,
            game.WinningPlayer.TileInHand,
            game.WinningPlayer.Slots);
    }
}

public class GameQueries(ISqlContext sqlContext, GameManager gameManager, GameReviewCache reviews)
{
    private static readonly int[] StartedEventTypes =
        [(int)GameEventType.StartGame, (int)GameEventType.DrawTile, (int)GameEventType.PlayTile, (int)GameEventType.DiscardTile];

    /// <summary>A game no one has touched in this long before it started is dropped from the open games.</summary>
    public static readonly TimeSpan OpenGameMaxIdle = TimeSpan.FromHours(1);

    /// <summary>
    /// Open games the player may join: every Free play game, and Grand Tour games on decks they have a visa for. A game
    /// that hasn't started and has been idle for over <see cref="OpenGameMaxIdle"/> isn't offered.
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
                CreateEventData = s.Events.Where(e => e.EventType == (int)GameEventType.CreateGame).Select(e => e.EventData).FirstOrDefault()
            })
            .Where(w => w.PlayerCount > 0 && w.PlayerCount < Game.MaxPlayers)
            .OrderByDescending(o => o.LastActiveOn)
            .ToListAsync();

        var open = games
            .Where(w => w.CreateEventData is not null)
            .Select(s => (Game: s, Create: s.CreateEventData!.FromJsonDocument<CreateGameEvent>()))
            .ToList();

        // continents are open to everyone, so the passport is only replayed when a Grand Tour game needs a visa
        bool NeedsVisa(CreateGameEvent create) => create.Mode == GameMode.GrandTour && GrandTour.For(create.TileSet)?.Kind != TourDeckKind.Continent;
        var passport = open.Any(o => NeedsVisa(o.Create)) ? await Passport.LoadAsync(sqlContext, reviews, playerId) : null;

        return open
            .Where(o => !NeedsVisa(o.Create) || passport!.CanPlay(o.Create.TileSet))
            .Select(o => new JoinableGame(o.Game.Id.ToTinyUuid(), o.Create.TileSet, o.Game.PlayerCount, o.Game.LastActiveOn, o.Create.Mode))
            .ToList();
    }

    public async ValueTask<NetworkGame> GetGameAsync(Guid gameId, Guid playerId)
    {
        var (_, game) = await gameManager.LoadGameAsync(gameId);

        return new NetworkGame(game, playerId);
    }
}
