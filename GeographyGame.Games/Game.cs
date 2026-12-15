namespace GeographyGame.Games;

public sealed record Tile(string Name, string ISO, int CountInDeck, string[] BordersISOs, string? Icon = null)
{
    public override int GetHashCode() => ISO.GetHashCode();
    public bool Equals(Tile? obj) => obj is not null && ISO == obj.ISO;
}

public sealed record Player(Guid Id, string Name, Tile?[] Tiles)
{
    public Tile? TileInHand { get; set; }

    public bool IsSeeding { get => Tiles.Any(a => a is null); }
}

public enum TileSet
{
    NorthAmerica = 0,
    SouthAmerica = 1,
    Europe = 2,
    Africa = 3,
    Asia = 4,
    Oceania = 5,
}
public record CreateGameEvent(TileSet TileSet, List<Tile> Deck);

public record PlayerJoinEvent(Guid Id, string Name);

public record PlayerLeaveEvent(Guid Id);

public enum DrawFromEnum { Deck, Discard1, Discard2, Discard3 }

/// <param name="ReshuffledDeck">
/// Set by the server, never the client, when drawing from an empty deck: the new deck order after the
/// discard piles are shuffled back in. Storing it keeps replaying the events deterministic.
/// </param>
public record DrawTileEvent(DrawFromEnum DrawFrom, List<Tile>? ReshuffledDeck = null);

public record PlayTileEvent(int AtIndex);

public enum DiscardToEnum { Discard1, Discard2, Discard3 }
public record DiscardTileEvent(DiscardToEnum DiscardTo);

public record ChangeNameEvent(Guid Id, string NewName);

public record StartGameEvent(Guid Id = default);

public class Game(Guid id)
{
    public const int MinPlayers = 2;
    public const int MaxPlayers = 4;
    public const int HandSize = 10;

    /// <summary>Transport tiles ("$" codes: seas, rivers, cruises, roads, railways, flights) link countries but cannot start or end a winning route.</summary>
    private static bool IsTransportation(Tile tile) => tile.ISO.StartsWith('$');

    private bool isCreated;

    public Guid Id => id;

    /// <summary>The deck the game was created with.</summary>
    public TileSet TileSet { get; private set; }
    public bool IsStarted { get; private set; }

    internal List<Tile> Deck { get; private set; } = [];
    public List<Tile>[] Discards { get; private set; } = [[], [], []];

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

    private static bool IsWinningHand(Player player)
    {
        if (player.IsSeeding)
        {
            return false;
        }

        if (IsTransportation(player.Tiles[0]!) || IsTransportation(player.Tiles[^1]!))
        {
            return false;
        }

        for (int i = 1; i < player.Tiles.Length; i++)
        {
            if (!player.Tiles[i - 1]!.BordersISOs.Contains(player.Tiles[i]!.ISO))
            {
                return false;
            }
        }

        return true;
    }

    public GameEventType[] AvailableActions(Guid playerId)
    {
        if (!IsStarted)
        {
            if (Players.All(a => a.Id != playerId))
            {
                return [];
            }

            return Players.Count >= MinPlayers && Players[0].Id == playerId
                ? [GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.StartGame]
                : [GameEventType.PlayerLeave, GameEventType.ChangeName];
        }

        if (Players.Count == 0 || CurrentPlayer.Id != playerId || WinningPlayer is not null)
        {
            return [];
        }

        if (CurrentPlayer.TileInHand is null)
        {
            return [GameEventType.DrawTile];
        }

        if (CurrentPlayer.IsSeeding)
        {
            return [GameEventType.PlayTile];
        }

        return HasPlayedThisTurn
            ? [GameEventType.DiscardTile]
            : [GameEventType.PlayTile, GameEventType.DiscardTile];
    }

    /// <summary>Every tile below the top tile of each discard pile: what goes back into the deck when it runs out.</summary>
    internal List<Tile> ReshufflePool() => Discards.SelectMany(pile => pile.Take(pile.Count - 1)).ToList();

    internal bool NeedsReshuffle(DrawFromEnum drawFrom) => drawFrom == DrawFromEnum.Deck && Deck.Count == 0;

    internal void Handle(CreateGameEvent ev)
    {
        if (isCreated)
        {
            throw new GameRuleException("Game has already been created");
        }

        isCreated = true;
        TileSet = ev.TileSet;
        Deck.AddRange(ev.Deck);
    }

    internal void Handle(PlayerJoinEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game is already started");
        }

        if (Players.Count == MaxPlayers)
        {
            throw new GameRuleException("Player limit hit");
        }

        if (Players.Any(a => a.Id == ev.Id))
        {
            throw new GameRuleException("You are already in the game");
        }

        var name = string.IsNullOrWhiteSpace(ev.Name) ? $"<Player {Players.Count + 1}>" : ev.Name;
        Players.Add(new Player(ev.Id, name, new Tile?[HandSize]));
    }

    internal void Handle(PlayerLeaveEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.All(a => a.Id != ev.Id))
        {
            throw new GameRuleException("You are not in the game");
        }

        Players.RemoveAll(player => player.Id == ev.Id);
    }

    internal void Handle(DrawTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is not null)
        {
            throw new GameRuleException("Current player has already drawn a tile");
        }

        if (ev.DrawFrom == DrawFromEnum.Deck)
        {
            if (Deck.Count == 0)
            {
                Reshuffle(ev.ReshuffledDeck);
            }

            CurrentPlayer.TileInHand = Deck[0];
            Deck.RemoveAt(0);
        }
        else
        {
            var discardIndex = ev.DrawFrom switch
            {
                DrawFromEnum.Discard1 => 0,
                DrawFromEnum.Discard2 => 1,
                DrawFromEnum.Discard3 => 2,
                _ => throw new GameRuleException($"Unknown pile '{ev.DrawFrom}'"),
            };

            var pile = Discards[discardIndex];
            if (pile.Count == 0)
            {
                throw new GameRuleException("That discard pile is empty");
            }

            CurrentPlayer.TileInHand = pile[^1];
            pile.RemoveAt(pile.Count - 1);
        }
    }

    private void Reshuffle(List<Tile>? reshuffledDeck)
    {
        var pool = ReshufflePool();
        if (pool.Count == 0)
        {
            throw new GameRuleException("There are no tiles left to draw");
        }

        // GameManager always sets the order before storing the event; a missing one means the event is corrupt.
        if (reshuffledDeck is null)
        {
            throw new InvalidOperationException("Drawing from an empty deck requires the reshuffled deck order");
        }

        if (!reshuffledDeck.Select(s => s.ISO).Order().SequenceEqual(pool.Select(s => s.ISO).Order()))
        {
            throw new GameRuleException("Reshuffled deck does not match the discard piles");
        }

        Deck = [.. reshuffledDeck];
        Discards = Discards.Select(pile => pile.Count > 0 ? new List<Tile> { pile[^1] } : []).ToArray();
    }

    internal void Handle(PlayTileEvent ev)
    {
        EnsureInProgress();

        if (ev.AtIndex < 0 || ev.AtIndex >= HandSize)
        {
            throw new GameRuleException("Invalid index");
        }

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (HasPlayedThisTurn)
        {
            throw new GameRuleException("You have already played a tile this turn; discard to end your turn");
        }

        if (CurrentPlayer.IsSeeding && CurrentPlayer.Tiles[ev.AtIndex] is not null)
        {
            throw new GameRuleException("You already have a tile there");
        }

        (CurrentPlayer.TileInHand, CurrentPlayer.Tiles[ev.AtIndex]) = (CurrentPlayer.Tiles[ev.AtIndex], CurrentPlayer.TileInHand);

        // if the player does not have a tile to discard after playing, their turn is over
        // this case handles while the users are seeding their tiles at the game start
        if (CurrentPlayer.TileInHand is null)
        {
            EndTurn();
        }
        else
        {
            HasPlayedThisTurn = true;
        }
    }

    internal void Handle(DiscardTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (CurrentPlayer.IsSeeding)
        {
            throw new GameRuleException("Place your tile in an empty slot");
        }

        var discardIndex = ev.DiscardTo switch
        {
            DiscardToEnum.Discard1 => 0,
            DiscardToEnum.Discard2 => 1,
            DiscardToEnum.Discard3 => 2,
            _ => throw new GameRuleException($"Unknown pile '{ev.DiscardTo}'"),
        };

        // empty discard piles must be refilled first
        var firstEmptyPile = Discards.FirstIndexOf(a => a.Count == 0);
        if (firstEmptyPile != -1 && firstEmptyPile != discardIndex)
        {
            throw new GameRuleException("Invalid discard pile");
        }

        Discards[discardIndex].Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;

        // discarding a tile ends a player's turn
        EndTurn();
    }

    internal void Handle(ChangeNameEvent ev)
    {
        var index = Players.FindIndex(a => a.Id == ev.Id);
        if (index == -1)
        {
            throw new GameRuleException("You are not in the game");
        }

        var name = string.IsNullOrWhiteSpace(ev.NewName) ? $"<Player {index + 1}>" : ev.NewName;
        Players[index] = Players[index] with { Name = name };
    }

    internal void Handle(StartGameEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.Count == 0 || Players[0].Id != ev.Id)
        {
            throw new GameRuleException("Only the host can start the game");
        }

        if (Players.Count < MinPlayers)
        {
            throw new GameRuleException($"Game can only be played with {MinPlayers}-{MaxPlayers} players");
        }

        IsStarted = true;
    }

    internal void RevealDiscards()
    {
        if (Discards.Any(a => a.Count > 0))
        {
            throw new GameRuleException("Discards have already been revealed");
        }

        if (Deck.Count < Discards.Length)
        {
            throw new GameRuleException("Not enough tiles left to reveal the discard piles");
        }

        foreach (var pile in Discards)
        {
            pile.Add(Deck[0]);
            Deck.RemoveAt(0);
        }
    }

    private void EnsureInProgress()
    {
        if (!IsStarted)
        {
            throw new GameRuleException("Game has not started");
        }

        if (WinningPlayer is not null)
        {
            throw new GameRuleException("Game is over");
        }
    }

    private void EndTurn()
    {
        HasPlayedThisTurn = false;
        CurrentPlayerIndex = (CurrentPlayerIndex + 1) % Players.Count;
    }
}
