using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;
using System.Text.Json.Serialization;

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
/// <param name="Goal">Goal games: the goal the player kept, with their route's progress toward it.</param>
/// <param name="GoalOffer">Goal games, before choosing: the three goals dealt to the player.</param>
/// <param name="PileOpenSlots">Route games: for each discard pile, the empty slots its top tile could go in now.</param>
public record Me(Tile?[] TileSet, Tile? TileInHand, GameEventType[] NextActionTypes, DaySlot[]? Slots, int[]? OpenSlots = null, bool[]? BlockedPiles = null, NetworkGoal? Goal = null, NetworkGoal[]? GoalOffer = null, int[][]? PileOpenSlots = null);

/// <summary>A goal card as one deck deals it, and (once kept) a route's progress toward it.</summary>
/// <param name="Rule">The rule with its knob filled in ("3 places exporting crude oil").</param>
/// <param name="LookIn">The Guidebook section that has the facts.</param>
/// <param name="Rate">The share of random winning routes on the deck that meet it (percent).</param>
/// <param name="Progress">With a goal kept: met or not, how many (or how much) the route has against what it needs, and the codes that count.</param>
/// <param name="RouteComplete">With a goal kept: the route would win but for the goal.</param>
public record NetworkGoal(
    string Id,
    [property: JsonConverter(typeof(JsonStringEnumConverter<GoalFamily>))] GoalFamily Family,
    string Icon,
    string Title,
    string Rule,
    string LookIn,
    double Rate,
    GoalProgress? Progress = null,
    bool RouteComplete = false)
{
    public static NetworkGoal Of(DeckGoal goal, GoalProgress? progress = null, bool routeComplete = false) =>
        new(goal.Id, goal.Card.Family, goal.Card.Icon, goal.Card.Title, goal.Rule, goal.Card.LookIn, goal.Rate, progress, routeComplete);
}
public record WinningPlayer(Tile?[] TileSet, Tile? TileInHand, DaySlot[]? Slots);

/// <param name="Template">Destination games: the itinerary template (0-2) the player picked, or null if they haven't yet.</param>
/// <param name="Bot">The bot playing this seat, or null for a person.</param>
/// <param name="BotId">A bot's player id, so the host can take it out of its seat. People's ids are never sent.</param>
/// <param name="Goal">Goal games, once the game is over: the goal the player kept and how their route did. Never sent before the end.</param>
public record NetworkPlayer(string Name, bool IsMe, int? Template, BotKind? Bot = null, Guid? BotId = null, NetworkGoal? Goal = null);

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
/// <summary>
/// A place in a trail or journey: the slot kinds it fits, its stage or leg, whether it is a gateway, and on a trail
/// that splits, the branches it is on (indexes into <see cref="NetworkRoute.Branches"/>; null when every branch shares it).
/// </summary>
public record NetworkRoutePlace(string Code, string Name, RouteSlotKind[] Fits, int? Section, bool Gateway, int? WeatherDay, int Copies, int[]? Branches = null);

/// <summary>A trail's branch: its name, the routes it covers and its own stage names.</summary>
public record NetworkRouteBranch(string Name, string About, string[] Sections);

/// <summary>A trail or journey's rules: its slots, stage or leg names, every place, and a trail's branches.</summary>
public record NetworkRoute(string Title, RouteDeckKind Kind, string[] Countries, string[] Sections, int TripDays, RouteSlot[] Slots, NetworkRoutePlace[] Places, NetworkRouteBranch[] Branches)
{
    public NetworkRoute(RouteDeck deck) : this(
        deck.Title,
        deck.Kind,
        [.. deck.Countries],
        [.. deck.Sections],
        deck.TripDays,
        [.. deck.Slots],
        [.. deck.Places.Select(p => new NetworkRoutePlace(p.Tile.ISO, p.Tile.Name, p.Fits, p.Section, p.Gateway, p.WeatherDay, p.Tile.CountInDeck, p.Branches))],
        [.. deck.BranchList.Select(b => new NetworkRouteBranch(b.Name, b.About, [.. b.Sections]))]) { }
}

/// <summary>Route games: the weather in play, the day it locks and the seat of the player who drew it.</summary>
public record NetworkWeather(Tile Tile, int Day, int Player);

/// <summary>
/// One activity entry as a player sees it (see <see cref="GameActivity.ForViewer"/>).
/// <paramref name="Player"/> is the actor's current seat, or null for game events and players who have left;
/// <paramref name="Name"/> is their name at the time.
/// </summary>
/// <param name="Goal">For a goal choice, the card kept: the chooser's own only.</param>
public record NetworkActivity(int Seq, DateTime? At, ActivityType Type, int? Player, string? Name, int? Pile, Tile? Tile, Tile? SwappedOut, int? Stop, string? PreviousName, TileSet? Region, int? Template, string? Goal = null);

/// <param name="Destination">The destination deck's rules, or null for a continent game.</param>
/// <param name="RouteLength">Stops in every route: 10 for a continent, the trip's slots for a destination.</param>
/// <param name="Mode">Grand Tour or Free play: only a Grand Tour win earns visas.</param>
/// <param name="Route">The trail or journey's rules, or null unless the game is played on one.</param>
/// <param name="Weather">Route games: the weather in play, or null.</param>
/// <param name="IsPrivate">Kept off the open games list: only people with the invite link can join.</param>
/// <param name="RemovedMe">The host took the viewer out of the waiting room, so they can't join again.</param>
public record NetworkGame(string Id, TileSet TileSet, int MinPlayers, int MaxPlayers, GameState GameState, NetworkPlayer[] Players, int CurrentPlayerIndex, List<Tile>[] Discards, Me? Me, WinningPlayer? WinningPlayer, int? WinningPlayerIndex, NetworkActivity[] Activity, NetworkDestination? Destination, int RouteLength, GameMode Mode, NetworkRoute? Route = null, NetworkWeather? Weather = null, bool IsPrivate = false, bool RemovedMe = false, bool GoalsOn = false)
{
    /// <summary>Only the latest entries are sent; the feed shows fewer than this.</summary>
    public const int MaxActivity = 100;

    public NetworkGame(Game game, Guid me) : this(
        game.Id.ToTinyUuid(),
        game.TileSet,
        Game.MinPlayers,
        Game.MaxPlayers,
        GameView.State(game),
        game.Players.Select(s => new NetworkPlayer(s.Name, s.Id == me, s.Template, s.Bot, s.Bot is null ? null : s.Id, GameView.RevealedGoal(game, s))).ToArray(),
        game.CurrentPlayerIndex,
        game.Discards,
        GameView.Mine(game, me),
        GameView.Winner(game),
        game.WinningPlayerIndex,
        GameView.Activity(game, me, MaxActivity),
        game.Destination is { } destination ? new NetworkDestination(destination) : null,
        game.RouteLength,
        game.Mode,
        game.Route is { } route ? new NetworkRoute(route) : null,
        game.Weather is { } weather && game.LockedDay is int day && game.WeatherBy is int by ? new NetworkWeather(weather, day, by) : null,
        game.IsPrivate,
        game.Removed.Contains(me),
        game.GoalsOn) { }
}
