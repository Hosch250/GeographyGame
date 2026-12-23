using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;

namespace GeographyGame.Games;

/// <summary>A game's state and the questions asked of it. Its events are handled in Game.Lobby.cs, Game.Turns.cs and Game.Seeding.cs; its route rules are in Game.Rules.cs.</summary>
public partial class Game(Guid id)
{
    public const int MinPlayers = 2;
    public const int MaxPlayers = 4;
    public const int HandSize = 10;

    /// <summary>Transport tiles ("$" codes: seas, rivers, cruises, roads, railways, flights) link countries but cannot start or end a winning route.</summary>
    public static bool IsTransportation(Tile tile) => tile.ISO.StartsWith('$');

    private bool isCreated;

    public Guid Id => id;

    /// <summary>The deck the game was created with.</summary>
    public TileSet TileSet { get; private set; }

    public GameMode Mode { get; private set; }

    /// <summary>Kept off the open games list: only people with the invite link can join.</summary>
    public bool IsPrivate { get; private set; }

    /// <summary>People the host removed from the waiting room. They can't join again.</summary>
    public IReadOnlySet<Guid> Removed => removed;
    private readonly HashSet<Guid> removed = [];

    /// <summary>The destination deck's rules (templates, full days, AM/PM-only places), or null for a continent game.</summary>
    public DestinationDeck? Destination { get; private set; }

    /// <summary>The trail or journey's rules, or null unless the game is played on one (a route game).</summary>
    public RouteDeck? Route { get; private set; }

    /// <summary>Route games: the day a weather tile has locked for everyone, until <see cref="WeatherBy"/>'s next turn.</summary>
    public int? LockedDay { get; private set; }

    /// <summary>Route games: the weather tile in play, if any.</summary>
    public Tile? Weather { get; private set; }

    /// <summary>Route games: the seat of the player who drew the weather in play.</summary>
    public int? WeatherBy { get; private set; }

    /// <summary>Stops in each player's route: 10 in a continent game, the trip's slots in a destination or route game.</summary>
    public int RouteLength => Route?.RouteLength ?? Destination?.RouteLength ?? HandSize;

    public bool IsStarted { get; private set; }

    internal List<Tile> Deck { get; private set; } = [];
    public List<Tile>[] Discards { get; private set; } = [[], [], []];

    /// <summary>
    /// Destination games, while seeding: tiles drawn that fit none of the drawer's empty slots. A later draw that fits
    /// takes one of these first; the rest are shuffled back into the deck when seeding ends.
    /// </summary>
    internal List<Tile> SetAside { get; } = [];

    public int CurrentPlayerIndex { get; private set; } = 0;
    public Player CurrentPlayer => Players.Count > 0
        ? Players[CurrentPlayerIndex]
        : throw new GameRuleException("The game has no players");

    /// <summary>True once the current player has swapped a tile into their hand this turn; they must discard next.</summary>
    public bool HasPlayedThisTurn { get; private set; }

    public Tile?[] LastDiscards { get => Discards.Select(s => s.LastOrDefault()).ToArray(); }

    public List<Player> Players { get; } = [];

    /// <summary>Everything that has happened, oldest first. Filter it with <see cref="GameActivity.ForViewer"/> before sending it.</summary>
    public List<GameActivity> Activity { get; } = [];

    public int? WinningPlayerIndex
    {
        get
        {
            var index = Players.FindIndex(IsWinningHand);
            return index == -1 ? null : index;
        }
    }

    public Player? WinningPlayer => WinningPlayerIndex is int index ? Players[index] : null;

    /// <summary>Route games: places whose every copy is already placed in some route.</summary>
    public IReadOnlySet<string> Gone()
    {
        var placed = Players.SelectMany(p => p.Tiles).OfType<Tile>().GroupBy(t => t.ISO);
        return placed.Where(g => g.Count() >= g.First().CountInDeck).Select(g => g.Key).ToHashSet();
    }

    /// <summary>Route games: the slots the tile can go in for the player now.</summary>
    public int[] OpenSlots(Player player, Tile tile) => Route?.OpenSlots(player.Tiles, tile, LockedDay, Gone()) ?? [];

    /// <summary>Route games: discard piles whose top tile the player can't take while the weather lasts.</summary>
    public bool[] BlockedPiles(Player player)
    {
        if (Route is null || LockedDay is null)
        {
            return [false, false, false];
        }

        var gone = Gone();
        return [.. Discards.Select(pile => pile.Count > 0 && Route.Blocked(player.Tiles, pile[^1], LockedDay, gone))];
    }

    /// <summary>
    /// Route games: for each discard pile, the empty slots of the player's route its top tile could go in now (none for
    /// an empty pile), so a previewed discard lights the same slots it would in hand.
    /// </summary>
    public int[][] PileOpenSlots(Player player) =>
        Route is null ? [[], [], []] : [.. Discards.Select(pile => pile.Count > 0 ? OpenSlots(player, pile[^1]) : [])];

    /// <summary>Route games: the player's route has tiles but can no longer be finished, so they may put one back.</summary>
    public bool IsStuck(Player player) =>
        Route is not null && player.Tiles.Any(t => t is not null) && !Route.Completable(player.Tiles, Gone());

    public GameEventType[] AvailableActions(Guid playerId)
    {
        if (!IsStarted)
        {
            return LobbyActions(playerId);
        }

        if (GoalsOn && WinningPlayer is null && Players.Find(p => p.Id == playerId) is { Goal: null })
        {
            return [GameEventType.ChooseGoal];
        }

        return Players.Count == 0 || CurrentPlayer.Id != playerId || WinningPlayer is not null ? [] : TurnActions(CurrentPlayer);
    }

    /// <summary>Before the start: players can leave, rename and (in a trip) pick a template; the host can make the game private, and start once enough have joined.</summary>
    private GameEventType[] LobbyActions(Guid playerId)
    {
        if (Players.All(a => a.Id != playerId))
        {
            return [];
        }

        GameEventType[] always = Destination is null
            ? [GameEventType.PlayerLeave, GameEventType.ChangeName]
            : [GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.ChooseTemplate];
        if (Players[0].Id != playerId)
        {
            return always;
        }

        GameEventType[] host = GoalFacts.HasFacts(TileSet)
            ? [.. always, GameEventType.SetPrivacy, GameEventType.SetGoals]
            : [.. always, GameEventType.SetPrivacy];
        return Players.Count >= MinPlayers ? [.. host, GameEventType.StartGame] : host;
    }

    /// <summary>What the player whose turn it is can do next.</summary>
    private GameEventType[] TurnActions(Player player)
    {
        if (player.TileInHand is null)
        {
            return Route is not null && IsStuck(player)
                ? [GameEventType.DrawTile, GameEventType.ReturnTile]
                : [GameEventType.DrawTile];
        }

        // route games: a drawn tile is placed in an empty slot it fits, or discarded
        if (Route is not null)
        {
            return OpenSlots(player, player.TileInHand).Length > 0
                ? [GameEventType.PlayTile, GameEventType.DiscardTile]
                : [GameEventType.DiscardTile];
        }

        if (player.IsSeeding)
        {
            return [GameEventType.PlayTile];
        }

        return HasPlayedThisTurn
            ? [GameEventType.DiscardTile]
            : [GameEventType.PlayTile, GameEventType.DiscardTile];
    }
}
