namespace GeographyGame.Games.Decks;

/// <summary>
/// South America tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class SouthAmericaDeck
{
    private static readonly Tile[] tiles = [
        new("Atlantic Ocean", "$AO", 3, ["$MG", "ARG", "BRA", "FLK", "GUF", "GUY", "SUR", "TTO", "URY", "VEN"]),
        new("Pacific Ocean", "$PO", 1, ["$MG", "CHL", "COL", "ECU", "PER"]),
        new("Strait of Magellan", "$MG", 2, ["$AO", "$PO"]),
        new("Caribbean Sea", "$CS", 2, ["COL", "TTO", "VEN"]),
        new("Pan-American Highway", "$PH", 1, ["ARG", "CHL", "COL", "ECU", "PER"]),
        new("Interoceanic Highway", "$OH", 1, ["BOL", "BRA", "PER"]),
        new("Trans-Andean Railway", "$TA", 2, ["ARG", "BOL", "CHL"]),
        new("Amazon River", "$AM", 1, ["BRA", "COL", "PER"]),
        new("Argentina", "ARG", 3, ["$AO", "$PH", "$TA", "BOL", "BRA", "CHL", "FLK", "PRY", "URY"]),
        new("Bolivia", "BOL", 3, ["$OH", "$TA", "ARG", "BRA", "CHL", "PER", "PRY"]),
        new("Brazil", "BRA", 3, ["$AM", "$AO", "$OH", "ARG", "BOL", "COL", "GUF", "GUY", "PER", "PRY", "SUR", "URY", "VEN"]),
        new("Chile", "CHL", 3, ["$PH", "$PO", "$TA", "ARG", "BOL", "PER"]),
        new("Colombia", "COL", 2, ["$AM", "$CS", "$PH", "$PO", "BRA", "ECU", "PER", "VEN"]),
        new("Ecuador", "ECU", 2, ["$PH", "$PO", "COL", "PER"]),
        new("Falkland Islands", "FLK", 3, ["$AO", "ARG"]),
        new("French Guiana", "GUF", 3, ["$AO", "BRA", "SUR"]),
        new("Guyana", "GUY", 3, ["$AO", "BRA", "SUR", "VEN"]),
        new("Paraguay", "PRY", 2, ["ARG", "BOL", "BRA"]),
        new("Peru", "PER", 3, ["$AM", "$OH", "$PH", "$PO", "BOL", "BRA", "CHL", "COL", "ECU"]),
        new("Suriname", "SUR", 3, ["$AO", "BRA", "GUF", "GUY"]),
        new("Trinidad and Tobago", "TTO", 2, ["$AO", "$CS", "VEN"]),
        new("Uruguay", "URY", 2, ["$AO", "ARG", "BRA"]),
        new("Venezuela", "VEN", 2, ["$AO", "$CS", "BRA", "COL", "GUY", "TTO"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
