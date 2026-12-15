namespace GeographyGame.Games.Decks;

/// <summary>
/// Europe tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class EuropeDeck
{
    private static readonly Tile[] tiles = [
        new("Atlantic Ocean", "$AO", 1, ["ESP", "FRA", "GBR", "IRL", "ISL", "NOR", "PRT"]),
        new("North Sea", "$NS", 1, ["BEL", "DEU", "DNK", "FRA", "GBR", "NLD", "NOR"]),
        new("Baltic Sea", "$BS", 1, ["DEU", "DNK", "EST", "FIN", "LTU", "LVA", "POL", "RUS", "SWE"]),
        new("Mediterranean Sea", "$MS", 2, ["ALB", "BIH", "CYP", "ESP", "FRA", "GRC", "HRV", "ITA", "MCO", "MLT", "MNE", "SVN", "TUR"]),
        new("Black Sea", "$BK", 1, ["BGR", "ROU", "RUS", "TUR", "UKR"]),
        new("Trans-Europ Express", "$TE", 1, ["BEL", "CHE", "DEU", "FRA", "ITA", "LUX", "NLD"]),
        new("Orient Express", "$OE", 1, ["AUT", "BGR", "DEU", "FRA", "HUN", "ROU", "TUR"]),
        new("Low-cost Flights", "$FL", 1, ["CYP", "ESP", "GBR", "GRC", "HUN", "IRL", "ITA", "MLT", "POL", "PRT"]),
        new("Danube River", "$DR", 1, ["AUT", "BGR", "DEU", "HRV", "HUN", "MDA", "ROU", "SRB", "SVK", "UKR"]),
        new("Albania", "ALB", 1, ["$MS", "GRC", "MKD", "MNE", "XKX"]),
        new("Andorra", "AND", 1, ["ESP", "FRA"]),
        new("Austria", "AUT", 1, ["$DR", "$OE", "CHE", "CZE", "DEU", "HUN", "ITA", "LIE", "SVK", "SVN"]),
        new("Belarus", "BLR", 1, ["LTU", "LVA", "POL", "RUS", "UKR"]),
        new("Belgium", "BEL", 1, ["$NS", "$TE", "DEU", "FRA", "LUX", "NLD"]),
        new("Bosnia and Herzegovina", "BIH", 1, ["$MS", "HRV", "MNE", "SRB"]),
        new("Bulgaria", "BGR", 1, ["$BK", "$DR", "$OE", "GRC", "MKD", "ROU", "SRB", "TUR"]),
        new("Croatia", "HRV", 1, ["$DR", "$MS", "BIH", "HUN", "MNE", "SRB", "SVN"]),
        new("Cyprus", "CYP", 1, ["$FL", "$MS", "TUR"]),
        new("Czechia", "CZE", 1, ["AUT", "DEU", "POL", "SVK"]),
        new("Denmark", "DNK", 1, ["$BS", "$NS", "DEU", "SWE"]),
        new("Estonia", "EST", 1, ["$BS", "FIN", "LVA", "RUS"]),
        new("Finland", "FIN", 1, ["$BS", "EST", "NOR", "RUS", "SWE"]),
        new("France", "FRA", 2, ["$AO", "$MS", "$NS", "$OE", "$TE", "AND", "BEL", "CHE", "DEU", "ESP", "GBR", "ITA", "LUX", "MCO"]),
        new("Germany", "DEU", 2, ["$BS", "$DR", "$NS", "$OE", "$TE", "AUT", "BEL", "CHE", "CZE", "DNK", "FRA", "LUX", "NLD", "POL"]),
        new("Greece", "GRC", 2, ["$FL", "$MS", "ALB", "BGR", "MKD", "TUR"]),
        new("Hungary", "HUN", 1, ["$DR", "$FL", "$OE", "AUT", "HRV", "ROU", "SRB", "SVK", "SVN", "UKR"]),
        new("Iceland", "ISL", 1, ["$AO"]),
        new("Ireland", "IRL", 1, ["$AO", "$FL", "GBR"]),
        new("Italy", "ITA", 2, ["$FL", "$MS", "$TE", "AUT", "CHE", "FRA", "MLT", "SMR", "SVN", "VAT"]),
        new("Kosovo", "XKX", 1, ["ALB", "MKD", "MNE", "SRB"]),
        new("Latvia", "LVA", 1, ["$BS", "BLR", "EST", "LTU", "RUS"]),
        new("Liechtenstein", "LIE", 1, ["AUT", "CHE"]),
        new("Lithuania", "LTU", 1, ["$BS", "BLR", "LVA", "POL", "RUS"]),
        new("Luxembourg", "LUX", 1, ["$TE", "BEL", "DEU", "FRA"]),
        new("Malta", "MLT", 1, ["$FL", "$MS", "ITA"]),
        new("Moldova", "MDA", 1, ["$DR", "ROU", "UKR"]),
        new("Monaco", "MCO", 1, ["$MS", "FRA"]),
        new("Montenegro", "MNE", 1, ["$MS", "ALB", "BIH", "HRV", "SRB", "XKX"]),
        new("Netherlands", "NLD", 2, ["$NS", "$TE", "BEL", "DEU"]),
        new("North Macedonia", "MKD", 1, ["ALB", "BGR", "GRC", "SRB", "XKX"]),
        new("Norway", "NOR", 1, ["$AO", "$NS", "FIN", "RUS", "SWE"]),
        new("Poland", "POL", 1, ["$BS", "$FL", "BLR", "CZE", "DEU", "LTU", "RUS", "SVK", "UKR"]),
        new("Portugal", "PRT", 1, ["$AO", "$FL", "ESP"]),
        new("Romania", "ROU", 1, ["$BK", "$DR", "$OE", "BGR", "HUN", "MDA", "SRB", "UKR"]),
        new("Russia", "RUS", 1, ["$BK", "$BS", "BLR", "EST", "FIN", "LTU", "LVA", "NOR", "POL", "UKR"]),
        new("San Marino", "SMR", 1, ["ITA"]),
        new("Serbia", "SRB", 1, ["$DR", "BGR", "BIH", "HRV", "HUN", "MKD", "MNE", "ROU", "XKX"]),
        new("Slovakia", "SVK", 1, ["$DR", "AUT", "CZE", "HUN", "POL", "UKR"]),
        new("Slovenia", "SVN", 1, ["$MS", "AUT", "HRV", "HUN", "ITA"]),
        new("Spain", "ESP", 2, ["$AO", "$FL", "$MS", "AND", "FRA", "PRT"]),
        new("Sweden", "SWE", 1, ["$BS", "DNK", "FIN", "NOR"]),
        new("Switzerland", "CHE", 1, ["$TE", "AUT", "DEU", "FRA", "ITA", "LIE"]),
        new("Turkey", "TUR", 1, ["$BK", "$MS", "$OE", "BGR", "CYP", "GRC"]),
        new("Ukraine", "UKR", 1, ["$BK", "$DR", "BLR", "HUN", "MDA", "POL", "ROU", "RUS", "SVK"]),
        new("United Kingdom", "GBR", 2, ["$AO", "$FL", "$NS", "FRA", "IRL"]),
        new("Vatican City", "VAT", 1, ["ITA"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
