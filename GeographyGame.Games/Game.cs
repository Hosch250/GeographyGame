using GeographyGame.Database.Models;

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
}
public record CreateGameEvent(TileSet TileSet, List<Tile> Deck);

public record PlayerJoinEvent(Guid Id, string Name);

public record PlayerLeaveEvent(Guid Id);

public enum DrawFromEnum { Deck, Discard1, Discard2, Discard3 }
public record DrawTileEvent(DrawFromEnum DrawFrom);

public record PlayTileEvent(int AtIndex);

public enum DiscardToEnum { Discard1, Discard2, Discard3 }
public record DiscardTileEvent(DiscardToEnum DiscardTo);

public record ChangeNameEvent(Guid Id, string NewName);

public record StartGameEvent();

public class Game(Guid id)
{
    public const int MinPlayers = 2;
    public const int MaxPlayers = 4;

    public Guid Id => id;
    public bool IsStarted { get; private set; }

    internal List<Tile> Deck { get; private set; } = [];
    public List<Tile>[] Discards { get; private set; } = [[], [], []];

    public int CurrentPlayerIndex { get; private set; } = 0;
    public Player CurrentPlayer { get => Players[CurrentPlayerIndex]; }

    public Tile?[] LastDiscards { get => Discards.Select(s => s.LastOrDefault()).ToArray(); }

    public List<Player> Players { get; } = [];

    public Player? WinningPlayer
    {
        get
        {
            foreach (var player in Players)
            {
                if (player.Tiles.Any(a => a is null))
                {
                    return null;
                }

                string[] transportationTiles = ["$AO", "$PO", "$CS"];
                if (transportationTiles.Contains(player.Tiles.First()!.ISO) || transportationTiles.Contains(player.Tiles.Last()!.ISO))
                {
                    return null;
                }

                for (int i = 1; i < player.Tiles.Length; i++)
                {
                    var previousTile = player.Tiles[i - 1]!;
                    var tile = player.Tiles[i]!;

                    if (!previousTile.BordersISOs.Contains(tile.ISO))
                    {
                        return null;
                    }
                }

                return player;
            }

            return null;
        }
    }

    public GameEventType[] AvailableActions(Guid playerId, GameEventType lastActionType)
    {
        if (CurrentPlayer.Id != playerId || WinningPlayer is not null)
        {
            return [];
        }
        else if (!IsStarted && Players.Count >= MinPlayers && Players[0].Id == playerId)
        {
            return [GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.StartGame];
        }
        else if (!IsStarted)
        {
            return [GameEventType.PlayerLeave, GameEventType.ChangeName];
        }
        if (CurrentPlayer.TileInHand is null)
        {
            return [GameEventType.DrawTile];
        }
        else if (lastActionType == GameEventType.PlayTile)
        {
            return [GameEventType.DiscardTile];
        }
        else
        {
            return [GameEventType.PlayTile, GameEventType.DiscardTile];
        }
    }

    internal void Handle(CreateGameEvent ev)
    {
        if (Deck.Count != 0)
        {
            throw new Exception("Game has already been created");
        }

        Deck.AddRange(ev.Deck);
    }

    internal void Handle(PlayerJoinEvent ev)
    {
        if (IsStarted)
        {
            throw new Exception("Game is already started");
        }

        if (Players.Count == MaxPlayers)
        {
            throw new Exception("Player limit hit");
        }

        if (Players.Any(a => a.Id == ev.Id))
        {
            throw new Exception("You are already in the game");
        }

        var emptyDeck = new Tile[10];
        Array.Fill(emptyDeck, null);

        var name = string.IsNullOrWhiteSpace(ev.Name) ? $"<Player {Players.Count + 1}>" : ev.Name;
        Players.Add(new Player(ev.Id, name, emptyDeck));
    }

    internal void Handle(PlayerLeaveEvent ev)
    {
        if (Discards.Any(a => a.Count > 0))
        {
            throw new Exception("Game has already started");
        }

        if (Players.All(a => a.Id != ev.Id))
        {
            throw new Exception("You are not in the game");
        }

        Players.RemoveAll(player => player.Id == ev.Id);
    }

    internal void Handle(DrawTileEvent ev)
    {
        if (CurrentPlayer.TileInHand is not null)
        {
            throw new Exception("Current player has already drawn a tile");
        }

        if (ev.DrawFrom == DrawFromEnum.Deck)
        {
            if (Deck.Count == 0)
            {
                Deck.AddRange(Discards[0][0..^1]);
                Deck.AddRange(Discards[1][0..^1]);
                Deck.AddRange(Discards[2][0..^1]);
                Deck = Deck.Shuffle().ToList();

                Discards = [[Discards[0][^1]], [Discards[1][^1]], [Discards[2][^1]]];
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
                _ => throw new NotImplementedException(),
            };

            CurrentPlayer.TileInHand = Discards[discardIndex][^1];
            Discards[discardIndex].RemoveAt(Discards[discardIndex].Count - 1);
        }
    }

    internal void Handle(PlayTileEvent ev)
    {
        if (ev.AtIndex < 0 || ev.AtIndex > 9)
        {
            throw new Exception("Invalid index");
        }

        if (CurrentPlayer.TileInHand is null)
        {
            throw new Exception("Current player has not drawn a tile");
        }

        if (CurrentPlayer.IsSeeding)
        {
            if (CurrentPlayer.Tiles[ev.AtIndex] is not null)
            {
                throw new Exception("You already have a tile there");
            }
        }

        (CurrentPlayer.TileInHand, CurrentPlayer.Tiles[ev.AtIndex]) = (CurrentPlayer.Tiles[ev.AtIndex], CurrentPlayer.TileInHand);

        // if the player does not have a tile to discard after playing, their turn is over
        // this case handles while the users are seeding their tiles at the game start
        if (CurrentPlayer.TileInHand is null)
        {
            EndTurn();
        }
    }

    internal void Handle(DiscardTileEvent ev)
    {
        if (CurrentPlayer.TileInHand is null)
        {
            throw new Exception("Current player has not drawn a tile");
        }

        if (Discards.Any(a => a.Count == 0) && Discards.FirstIndexOf(a => a.Count == 0) != (int)ev.DiscardTo)
        {
            throw new Exception("Invalid discard pile");
        }

        var discardIndex = ev.DiscardTo switch
        {
            DiscardToEnum.Discard1 => 0,
            DiscardToEnum.Discard2 => 1,
            DiscardToEnum.Discard3 => 2,
            _ => throw new NotImplementedException(),
        };

        Discards[discardIndex].Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;

        // discarding a tile ends a player's turn
        EndTurn();
    }

    internal void Handle(ChangeNameEvent ev)
    {
        if (Players.All(a => a.Id != ev.Id))
        {
            throw new Exception("You are not in the game");
        }

        var index = Players.FindIndex(a => a.Id == ev.Id);
        var name = string.IsNullOrWhiteSpace(ev.NewName) ? $"<Player {index + 1}>" : ev.NewName;
        var player = Players[index];

        Players.RemoveAll(a => a.Id == ev.Id);
        Players.Insert(index, player with { Name = name });
    }

    internal void Handle(StartGameEvent ev)
    {
        IsStarted = true;
    }

    internal void RevealDiscards()
    {
        if (Discards.Any(a => a.Count > 0))
        {
            throw new Exception("Game has already started");
        }

        if (Players.Count < MinPlayers || Players.Count > MaxPlayers)
        {
            throw new Exception($"Game can only be played with {MinPlayers}-{MaxPlayers} players");
        }

        SeedDiscard(0);
        SeedDiscard(1);
        SeedDiscard(2);

        void SeedDiscard(int index)
        {
            Discards[index].Add(Deck[0]);
            Deck.RemoveAt(0);
        }
    }

    private void EndTurn()
    {
        CurrentPlayerIndex = (CurrentPlayerIndex + 1) % Players.Count;
    }
}
