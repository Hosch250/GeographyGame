using System.Text.Json;

namespace GeographyGame.Games.NorthAmerica;

public sealed record Tile(string Name, string ISO, int CountInDeck, string[] BordersISOs)
{
    public override int GetHashCode() => ISO.GetHashCode();
    public bool Equals(Tile? obj) => obj is not null && ISO == obj.ISO;
}

public sealed record Player(string Name, Tile?[] Tiles)
{
    public Tile? TileInHand { get; set; }

    public bool IsSeeding { get => Tiles.Any(a => a is null); }
}

public record GameEvent(GameEventType Type, JsonDocument? Data = null);
public enum GameEventType
{
    Unknown = 0,
    PlayerJoin = 1,
    DrawTile = 2,
    PlayTile = 3,
    DiscardTile = 4,
}

public record PlayerJoinEvent(string Name);

public enum DrawFromEnum { Deck, Discard }
public record DrawTileEvent(DrawFromEnum DrawFrom);

public record PlayTileEvent(int AtIndex);


public class NorthAmerica
{

    private static readonly Tile[] tiles = [
        new("Atlantic Ocean", "$AO", 2, ["AIA", "ATG", "BHS", "BLM", "BMU", "BQ-SA", "BQ-SE", "BRB", "CAN", "CUB", "DOM", "DMA", "GLP", "GRD", "GRL", "HTI", "LCA", "MAF", "MEX", "MTQ", "PRI", "KNA", "MSR", "SPM", "SXM", "TCA", "TTO", "USA", "VCT", "VGB"]),
        new("Pacific Ocean", "$PO", 1, ["CAN", "CRI", "GTM", "MEX", "NIC", "PAN", "SLV", "USA"]),
        new("Caribbean Sea", "$CS", 2, ["ABW", "AIA", "ATG", "BHS", "BLM", "BLZ", "BQ-BO", "BQ-SA", "BQ-SE", "BRB", "CRI", "CUB", "CUW", "CYM", "DOM", "DMA", "GLP", "GTM", "GRD", "HND", "HTI", "JAM", "LCA", "MAF", "MTQ", "NIC", "PAN", "PRI", "KNA", "MEX", "MSR", "SXM", "TCA", "TTO", "VCT", "VGB", "VIR"]),
        new("Antigua and Barbuda", "ATG", 1, ["$AO", "$CS", "KNA", "MSR"]),
        new("Bahamas", "BHS", 1, ["$AO", "$CS", "CUB", "HTI", "TCA", "USA"]),
        new("Barbados", "BRB", 1, ["$AO", "$CS", "LCA", "VCT"]),
        new("Belize", "BLZ", 1, ["$CS", "GTM", "MEX"]),
        new("Canada", "CAN", 1, ["$AO", "$PO", "GRL", "SPM", "USA"]),
        new("Costa Rica", "CRI", 1, ["$CS", "$PO", "NIC", "PAN"]),
        new("Cuba", "CUB", 2, ["$AO", "$CS", "BHS", "CYM", "HTI", "JAM", "MEX", "TCA", "USA"]),
        new("Dominica", "DMA", 1, ["$AO", "$CS", "GLP", "MTQ"]),
        new("Dominican Republic", "DOM", 1, ["$AO", "$CS", "HTI", "PRI"]),
        new("El Salvador", "SLV", 1, ["$PO", "GTM", "HND"]),
        new("Grenada", "GRD", 1, ["$AO", "$CS", "TTO", "VCT"]),
        new("Guatemala", "GTM", 1, ["$CS", "$PO", "BLZ", "HND", "MEX", "SLV"]),
        new("Haiti", "HTI", 1, ["$AO", "$CS", "BHS", "CUB", "DOM", "JAM"]),
        new("Honduras", "HND", 1, ["$CS", "GTM", "NIC", "SLV"]),
        new("Jamaica", "JAM", 1, ["$CS", "CUB", "CYM", "HTI"]),
        new("Mexico", "MEX", 1, ["$AO", "$CS", "$PO", "BLZ", "CUB", "GTM", "USA"]),
        new("Nicaragua", "NIC", 1, ["$CS", "$PO", "CRI", "HND"]),
        new("Panama", "PAN", 1, ["$CS", "$PO", "CRI"]),
        new("Saint Kitts and Nevis", "KNA", 2, ["$AO", "$CS", "AIA", "ATG", "BLM", "BQ-SE", "MSR"]),
        new("Saint Lucia", "LCA", 1, ["$AO", "$CS", "BRB", "MTQ", "VCT"]),
        new("Saint Vincent and the Grenadines", "VCT", 1, ["$AO", "$CS", "BRB", "GRD", "LCA"]),
        new("Trinidad and Tobago", "TTO", 1, ["$AO", "$CS", "GRD"]),
        new("United States of America", "USA", 1, ["$AO", "$PO", "BHS", "CAN", "CUB", "MEX"]),
        new("Anguilla", "AIA", 2, ["$AO", "$CS", "BQ-SA", "KNA", "MAF", "SXM", "VGB", "VIR"]),
        new("Bermuda", "BMU", 1, ["$AO"]),
        new("British Virgin Islands", "VGB", 1, ["$AO", "$CS", "AIA", "PRI", "VIR"]),
        new("Cayman Islands", "CYM", 1, ["$CS", "CUB", "JAM"]),
        new("Montserrat", "MSR", 1, ["$AO", "$CS", "ATG", "GLP", "KNA"]),
        new("Puerto Rico", "PRI", 1, ["$AO", "$CS", "DOM", "VGB", "VIR"]),
        new("Turks and Caicos Islands", "TCA", 1, ["$AO", "$CS", "BHS", "CUB"]),
        new("United States Virgin Islands", "VIR", 1, ["$CS", "AIA", "PRI", "VGB"]),
        new("Aruba", "ABW", 1, ["$CS", "CUW"]),
        new("Bonaire", "BQ-BO", 1, ["$CS", "CUW"]),
        new("Curaçao", "CUW", 1, ["$CS", "ABW", "BQ-BO"]),
        new("Greenland", "GRL", 1, ["$AO", "CAN"]),
        new("Guadaloupe", "GLP", 1, ["$AO", "$CS", "DMA", "MSR"]),
        new("Martinique", "MTQ", 1, ["$AO", "$CS", "DMA", "LCA"]),
        new("Saba", "BQ-SA", 1, ["$AO", "$CS", "AIA", "BQ-SE"]),
        new("St Barthélemy", "BLM", 1, ["$AO", "$CS", "KNA", "MAF", "SXM"]),
        new("Saint Martin", "MAF", 1, ["$AO", "$CS", "AIA", "BLM", "SXM"]),
        new("Saint Pierre and Miquelon", "SPM", 1, ["$AO", "CAN"]),
        new("Sint Eustatius", "BQ-SE", 1, ["$AO", "$CS", "BQ-SA", "KNA"]),
        new("Sint Maarten", "SXM", 1, ["$AO", "$CS", "AIA", "BLM", "MAF"])
    ];

    internal List<Tile> Deck { get; } = [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];

    internal List<Tile> Discards { get; } = [];


    private int currentPlayerIndex = 0;
    public Player CurrentPlayer { get => Players[currentPlayerIndex]; }

    public Tile? LastDiscard { get => Discards.LastOrDefault(); }

    public string Name { get; } = "North America";
    public int MinPlayers { get; } = 2;
    public int MaxPlayers { get; } = 4;
    public List<Player> Players { get; } = [];

    public void HandleEvent(GameEvent gameEvent)
    {
        // todo: log event

        // todo: validate event comes from current user
        switch (gameEvent.Type)
        {
            case GameEventType.PlayerJoin:
                var playerJoinData = gameEvent.Data!.Deserialize<PlayerJoinEvent>();

                var emptyDeck = new Tile[10];
                Array.Fill(emptyDeck, null);

                Players.Add(new Player(playerJoinData!.Name, emptyDeck));
                break;
            case GameEventType.DrawTile:
                var drawTileData = gameEvent.Data!.Deserialize<DrawTileEvent>();
                DrawTile(drawTileData!);
                break;
            case GameEventType.PlayTile:
                var playTileData = gameEvent.Data!.Deserialize<PlayTileEvent>();
                PlayTile(playTileData!);

                // if the player does not have a tile to discard after playing, their turn is over
                if (CurrentPlayer.TileInHand is null)
                {
                    EndTurn();
                }

                break;
            case GameEventType.DiscardTile:
                DiscardTile();

                // discarding a tile ends a player's turn
                EndTurn();

                break;
            default:
                throw new NotImplementedException();
        }
    }

    private void DrawTile(DrawTileEvent data)
    {
        if (CurrentPlayer.TileInHand is not null)
        {
            throw new Exception("Current player has already drawn a tile");
        }

        if (Deck.Count == 0 && Discards.Count == 0)
        {
            throw new Exception("Corrupted game state!");
        }

        if (data.DrawFrom == DrawFromEnum.Deck)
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

    private void PlayTile(PlayTileEvent data)
    {
        if (data.AtIndex < 0 || data.AtIndex > 9)
        {
            throw new Exception("Invalid index");
        }

        if (CurrentPlayer.TileInHand is null)
        {
            throw new Exception("Current player has not drawn a tile");
        }

        if (CurrentPlayer.IsSeeding)
        {
            if (CurrentPlayer.Tiles[data.AtIndex] is not null)
            {
                throw new Exception("You already have a tile there");
            }
        }

        (CurrentPlayer.TileInHand, CurrentPlayer.Tiles[data.AtIndex]) = (CurrentPlayer.Tiles[data.AtIndex], CurrentPlayer.TileInHand);
    }

    private void DiscardTile()
    {
        if (CurrentPlayer.TileInHand is null)
        {
            throw new Exception("Current player has not drawn a tile");
        }

        Discards.Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;
    }

    private void EndTurn()
    {
        currentPlayerIndex = (currentPlayerIndex + 1) % Players.Count;
    }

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
}
