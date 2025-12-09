using GeographyGame.Database.Models;
using GeographyGame.Games.Database;
using GeographyGame.Games.Decks;
using System.Text.Json;

namespace GeographyGame.Games;

public sealed record Tile(string Name, string ISO, int CountInDeck, string[] BordersISOs)
{
    public override int GetHashCode() => ISO.GetHashCode();
    public bool Equals(Tile? obj) => obj is not null && ISO == obj.ISO;
}

public sealed record Player(Guid Id, string Name, Tile?[] Tiles)
{
    public Tile? TileInHand { get; set; }

    public bool IsSeeding { get => Tiles.Any(a => a is null); }
}

public enum Deck
{
    NorthAmerica = 0,
}
public record CreateGameEvent(Deck Deck);

public record PlayerJoinEvent(Guid Id, string Name);

public enum DrawFromEnum { Deck, Discard }
public record DrawTileEvent(DrawFromEnum DrawFrom);

public record PlayTileEvent(int AtIndex);

public record DiscardTileEvent(int AtIndex);

public class Game
{
    public Guid Id { get; private set; }

    internal List<Tile> Deck { get; } = [];
    internal List<Tile> Discards { get; } = [];


    private int currentPlayerIndex = 0;
    public Player CurrentPlayer { get => Players[currentPlayerIndex]; }

    public Tile? LastDiscard { get => Discards.LastOrDefault(); }

    public int MinPlayers { get; } = 2;
    public int MaxPlayers { get; } = 4;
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

    internal void Handle(CreateGameEvent ev)
    {
        if (Deck.Count != 0)
        {
            throw new Exception("Game has already been created");
        }

        var deck = ev.Deck switch
        {
            Games.Deck.NorthAmerica => NorthAmericaDeck.Tiles,
            _ => throw new NotImplementedException()
        };

        Deck.AddRange(deck);
    }

    internal void Handle(PlayerJoinEvent ev)
    {
        var emptyDeck = new Tile[10];
        Array.Fill(emptyDeck, null);

        Players.Add(new Player(ev.Id, ev.Name, emptyDeck));
    }

    internal void Handle(DrawTileEvent ev)
    {
        if (CurrentPlayer.TileInHand is not null)
        {
            throw new Exception("Current player has already drawn a tile");
        }

        if (Deck.Count == 0 && Discards.Count == 0)
        {
            throw new Exception("Corrupted game state!");
        }

        if (ev.DrawFrom == DrawFromEnum.Deck)
        {
            if (Deck.Count == 0)
            {
                // question: should the discard pile be shuffled?
                Deck.AddRange(Discards);
                Discards.Clear();
            }

            CurrentPlayer.TileInHand = Deck[0];
            Deck.RemoveAt(0);
        }
        else
        {
            if (Deck.Count == 0)
            {
                throw new Exception("No tiles in discard");
            }

            CurrentPlayer.TileInHand = Discards[^1];
            Discards.RemoveAt(Discards.Count - 1);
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

        Discards.Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;

        // discarding a tile ends a player's turn
        EndTurn();
    }

    private void EndTurn()
    {
        currentPlayerIndex = (currentPlayerIndex + 1) % Players.Count;
    }
}
