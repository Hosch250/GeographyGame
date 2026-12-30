using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>Shapes returned by the backend. Enums are numeric in JSON.</summary>
public sealed record Me {
  public required string UserId { get; init; }
  public required string Name { get; init; }
  /// <summary>The avatar colour picked on the account page; absent until one is picked.</summary>
  public string? Color { get; init; }
  /// <summary>The account's login name once the player has signed up or logged in; absent for a guest.</summary>
  public string? Username { get; init; }
}

/// <summary>How a game was started (the API's GameMode): Grand Tour games need visas and earn stamps; Free play earns nothing.</summary>
public enum GameMode {
  GrandTour = 0,
  FreePlay = 1,
}

/// <summary>An open game. The server leaves out Grand Tour games on decks the player has no visa for.</summary>
public sealed record JoinableGame {
  public required string Id { get; init; }
  public required int Region { get; init; }
  public required int PlayerCount { get; init; }
  public required DateTimeOffset LastActiveOn { get; init; }
  public required GameMode Mode { get; init; }
}

/// <summary>A bot that can take a seat (the API's BotKind). Shown to players only as "Basic bot" and "Advanced bot".</summary>
public enum BotKind {
  /// <summary>Knows its own tiles and the discard piles.</summary>
  Basic = 0,
  /// <summary>Also knows the deck's copy counts and remembers the tiles opponents took.</summary>
  Counting = 1,
}

public sealed record Player {
  public required string Name { get; init; }
  public required bool IsMe { get; init; }
  /// <summary>Destination games: the itinerary template (0-2, shown as A-C) the player picked, or null if they haven't yet.</summary>
  public int? Template { get; init; }
  /// <summary>The bot playing this seat; absent or null for a person.</summary>
  public BotKind? Bot { get; init; }
  /// <summary>A bot's player id, so the host can take it out of its seat.</summary>
  public string? BotId { get; init; }
  /// <summary>Goal games, once the game is over: the goal the player kept and how their route did. Never sent before.</summary>
  public Goal? Goal { get; init; }
}

/// <summary>A slot in a destination route (the API's DaySlot): a full day, or the morning or afternoon of a split day.</summary>
public enum DaySlot {
  Full = 0,
  Am = 1,
  Pm = 2,
}

/// <summary>A place in a destination deck. `only` is Am or Pm for a half day that fits only that slot.</summary>
public sealed record DestinationPlace {
  public required string Code { get; init; }
  public required string Name { get; init; }
  public required bool FullDay { get; init; }
  public DaySlot? Only { get; init; }
  public required int Copies { get; init; }
}

/// <summary>A destination deck's rules: the trip, its three templates (0-based full days) and every place in the deck.</summary>
public sealed record Destination {
  public required string Title { get; init; }
  /// <summary>ISO alpha-3 code of the country the destination is in.</summary>
  public required string Country { get; init; }
  public required int TripDays { get; init; }
  public required IReadOnlyList<IReadOnlyList<int>> Templates { get; init; }
  public required IReadOnlyList<DestinationPlace> Places { get; init; }
}

/// <summary>A trail or journey slot's kind (the API's RouteSlotKind). Trails: start, walk, camp, finish; journeys: full, am, pm, travel.</summary>
public enum RouteSlotKind {
  Start = 0,
  Walk = 1,
  Camp = 2,
  Finish = 3,
  Full = 4,
  Am = 5,
  Pm = 6,
  Travel = 7,
}

public enum RouteDeckKind { Trail = 0, Journey = 1 }

/// <summary>One slot of a trail or journey: its 1-based day (travel days count), kind, journey leg (1-based) and gateway need.</summary>
public sealed record RouteSlot {
  public required int Day { get; init; }
  public required RouteSlotKind Kind { get; init; }
  public int? Leg { get; init; }
  /// <summary>Journeys: the slot hands over to a travel day, so it needs a gateway (airport, station or port).</summary>
  public required bool Gateway { get; init; }
}

/// <summary>
/// A place in a trail or journey deck: the slot kinds it fits, its stage or leg (1-based; null for transport that
/// fits any stage), and, for a weather tile, the day it locks.
/// </summary>
public sealed record RoutePlace {
  public required string Code { get; init; }
  public required string Name { get; init; }
  public required IReadOnlyList<RouteSlotKind> Fits { get; init; }
  public int? Section { get; init; }
  public required bool Gateway { get; init; }
  public int? WeatherDay { get; init; }
  public required int Copies { get; init; }
  /// <summary>Trails that split: the branches the place is on (indexes into Route.branches); null when every branch shares it.</summary>
  public IReadOnlyList<int>? Branches { get; init; }
}

/// <summary>One of a trail's branches: a route takes one, as places of one don't link to places of another.</summary>
public sealed record RouteBranch {
  /// <summary>"West".</summary>
  public required string Name { get; init; }
  /// <summary>The routes it covers: "Machame, Lemosho and Umbwe".</summary>
  public required string About { get; init; }
  /// <summary>Its stage names, one per stage.</summary>
  public required IReadOnlyList<string> Sections { get; init; }
}

/// <summary>A trail or journey's rules. Routes start empty and fill as the game goes; placed tiles stay put.</summary>
public sealed record Route {
  public required string Title { get; init; }
  public required RouteDeckKind Kind { get; init; }
  /// <summary>ISO alpha-3 codes of the countries crossed, in order.</summary>
  public required IReadOnlyList<string> Countries { get; init; }
  /// <summary>Stage names (trails) or leg names (journeys), in order.</summary>
  public required IReadOnlyList<string> Sections { get; init; }
  public required int TripDays { get; init; }
  public required IReadOnlyList<RouteSlot> Slots { get; init; }
  public required IReadOnlyList<RoutePlace> Places { get; init; }
  /// <summary>Trails that split: the branches a route chooses between; empty otherwise.</summary>
  public IReadOnlyList<RouteBranch>? Branches { get; init; }
}

/// <summary>Weather in play: it locks `day` for everyone until `player` (a seat) starts their next turn.</summary>
public sealed record Weather {
  public required Tile Tile { get; init; }
  public required int Day { get; init; }
  public required int Player { get; init; }
}

public sealed record Tile {
  public required string Name { get; init; }
  public required string Iso { get; init; }
  public required int CountInDeck { get; init; }
  public required IReadOnlyList<string> BordersISOs { get; init; }
  public string? Icon { get; init; }
}

/// <summary>The signed-in player's own tiles and what they may do next (null when watching a game you're not in).</summary>
public sealed record PlayerHand {
  public required IReadOnlyList<Tile?> TileSet { get; init; }
  public Tile? TileInHand { get; init; }
  public required IReadOnlyList<ActionType> NextActionTypes { get; init; }
  /// <summary>Destination games, once the game starts: the slot type of each route position.</summary>
  public IReadOnlyList<DaySlot>? Slots { get; init; }
  /// <summary>Route games, with a tile in hand: the slots it can go in now.</summary>
  public IReadOnlyList<int>? OpenSlots { get; init; }
  /// <summary>Route games: discard piles whose top only fits the day the weather has locked, so can't be taken.</summary>
  public IReadOnlyList<bool>? BlockedPiles { get; init; }
  /// <summary>Route games: for each discard pile, the empty slots its top tile could go in now.</summary>
  public IReadOnlyList<IReadOnlyList<int>>? PileOpenSlots { get; init; }
  /// <summary>Goal games: the goal you kept, with your route's progress toward it.</summary>
  public Goal? Goal { get; init; }
  /// <summary>Goal games, until you choose: the three goals you were dealt.</summary>
  public IReadOnlyList<Goal>? GoalOffer { get; init; }
}

/// <summary>How far a route is toward a goal: the count (or total, or span) it has against what it needs, and the codes that count.</summary>
public sealed record GoalProgress {
  public required bool Met { get; init; }
  public required double Have { get; init; }
  public required double Need { get; init; }
  public required IReadOnlyList<string> Counting { get; init; }
}

/// <summary>What a goal card asks about. The server sends the name.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<GoalFamily>))]
public enum GoalFamily { People, Trade, Land, Climate, Holidays, History, Language, Transport }

/// <summary>A goal card as the game's deck deals it.</summary>
public sealed record Goal {
  public required string Id { get; init; }
  public required GoalFamily Family { get; init; }
  public required string Icon { get; init; }
  public required string Title { get; init; }
  /// <summary>The rule with its setting filled in: "3 places exporting crude oil".</summary>
  public required string Rule { get; init; }
  /// <summary>The Guidebook section with the facts: "Trade → Exports".</summary>
  public required string LookIn { get; init; }
  /// <summary>The share of random winning routes on this deck that meet it, in percent.</summary>
  public required double Rate { get; init; }
  /// <summary>With a goal kept: the route's progress toward it.</summary>
  public GoalProgress? Progress { get; init; }
  /// <summary>With a goal kept: the route would win but for the goal.</summary>
  public bool? RouteComplete { get; init; }
}

public sealed record Game {
  public required string Id { get; init; }
  /// <summary>The deck: 0 North America, 1 South America, 2 Europe, 3 Africa, 4 Asia, 5 Oceania.</summary>
  public required int TileSet { get; init; }
  public required int MaxPlayers { get; init; }
  public required int MinPlayers { get; init; }
  public required GameState GameState { get; init; }
  public required IReadOnlyList<Player> Players { get; init; }
  public required int CurrentPlayerIndex { get; init; }
  public required IReadOnlyList<IReadOnlyList<Tile>> Discards { get; init; }
  public PlayerHand? Me { get; init; }
  /// <summary>The winner's hand, once the game is over.</summary>
  public PlayerHand? WinningPlayer { get; init; }
  public int? WinningPlayerIndex { get; init; }
  /// <summary>The latest activity, oldest first, already filtered by the server for this player.</summary>
  public required IReadOnlyList<GameActivity> Activity { get; init; }
  /// <summary>The destination deck's rules, or null for a continent game.</summary>
  public Destination? Destination { get; init; }
  /// <summary>Stops in every route: 10 for a continent, the trip's slots for a destination.</summary>
  public required int RouteLength { get; init; }
  /// <summary>Grand Tour or Free play: only a Grand Tour win earns visas.</summary>
  public required GameMode Mode { get; init; }
  /// <summary>The trail or journey's rules, or null unless the game is played on one.</summary>
  public Route? Route { get; init; }
  /// <summary>Route games: the weather in play, if any.</summary>
  public Weather? Weather { get; init; }
  /// <summary>Kept off the open games list: only people with the invite link can join.</summary>
  public bool? IsPrivate { get; init; }
  /// <summary>The host took you out of the waiting room, so you can't join again.</summary>
  public bool? RemovedMe { get; init; }
  /// <summary>Goal cards are on: each player keeps one of three goals, and a route only wins if it meets it.</summary>
  public bool? GoalsOn { get; init; }
}

public enum ActivityType {
  Created = 1,
  Joined = 2,
  Left = 3,
  Renamed = 4,
  Started = 5,
  DrewFromDeck = 6,
  TookFromDiscard = 7,
  PlacedTile = 8,
  Discarded = 9,
  DeckReshuffled = 10,
  DiscardsRevealed = 11,
  Won = 12,
  ChoseTemplate = 13,
  /// <summary>Route games: drew weather from the deck; `stop` is the day it locked.</summary>
  WeatherStruck = 14,
  /// <summary>Route games: put a placed tile back on a discard pile; `stop` is the slot it left.</summary>
  ReturnedTile = 15,
  /// <summary>The host took this person out of the waiting room.</summary>
  Removed = 16,
  /// <summary>Goal games: a player kept a goal; `goal` names it in your own entry only.</summary>
  ChoseGoal = 17,
}

/// <summary>
/// One activity entry. An opponent's deck draw arrives without `tile`, and their placement without
/// `tile`, `swappedOut` or `stop`; the server never sends what other players may not see.
/// </summary>
public sealed record GameActivity {
  public required int Seq { get; init; }
  public DateTimeOffset? At { get; init; }
  public required ActivityType Type { get; init; }
  /// <summary>The actor's current seat, or null for game events and players who have left.</summary>
  public int? Player { get; init; }
  /// <summary>The actor's name at the time.</summary>
  public string? Name { get; init; }
  /// <summary>Discard pile index, 0-2.</summary>
  public int? Pile { get; init; }
  public Tile? Tile { get; init; }
  public Tile? SwappedOut { get; init; }
  /// <summary>Route stop index, 0-9.</summary>
  public int? Stop { get; init; }
  public string? PreviousName { get; init; }
  public int? Region { get; init; }
  /// <summary>For a template choice, the template picked (0-2).</summary>
  public int? Template { get; init; }
  /// <summary>For your own goal choice, the card kept; never sent for anyone else's.</summary>
  public string? Goal { get; init; }
}

public enum ActionType {
  CreateGame = 1,
  PlayerJoin = 2,
  PlayerLeave = 3,
  DrawTile = 4,
  PlayTile = 5,
  DiscardTile = 6,
  ChangeName = 7,
  StartGame = 8,
  ChooseTemplate = 9,
  ReturnTile = 10,
  SetPrivacy = 11,
  SetGoals = 12,
  ChooseGoal = 13,
}

public enum GameState {
  NotStarted = 0,
  InProgress = 1,
  Finished = 2,
}

public static class GameRules {
  public const int MaxPlayers = 4;

  /// <summary>Stops in a continent route. Destination routes have `Game.routeLength` stops.</summary>
  public const int RouteLength = 10;
}
