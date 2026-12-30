namespace GeographyGame.Client.Details;

public static class FactDecks {
  /// <summary>Deck file names by the backend's TileSet number (see Game.tileSet).</summary>
  public static readonly IReadOnlyList<string> TilesetDecks = ["north-america", "south-america", "europe", "africa", "asia", "oceania"];

  public static readonly IReadOnlyDictionary<string, string> DeckLabels = new Dictionary<string, string> {
    ["north-america"] = "North America",
    ["south-america"] = "South America",
    ["europe"] = "Europe",
    ["africa"] = "Africa",
    ["asia"] = "Asia",
    ["oceania"] = "Oceania",
  };

  /// <summary>The facts file for a game's tile set, e.g. 2 → "europe".</summary>
  public static string? DeckForTileSet(int tileSet) => TilesetDecks.At(tileSet);

  /// <summary>The destination facts file for a game's tile set, e.g. 6 → "peru"; undefined for a continent deck.</summary>
  public static string? DestinationDeckForTileSet(int tileSet) => Destinations.All.FirstOrDefault(d => d.TileSet == tileSet)?.Id;

  /// <summary>The TileSet number for a deck file name, or -1.</summary>
  public static int TileSetForDeck(string deck) => TilesetDecks.IndexOf(deck);
}
