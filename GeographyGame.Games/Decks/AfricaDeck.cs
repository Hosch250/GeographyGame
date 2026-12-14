namespace GeographyGame.Games.Decks;

/// <summary>
/// Africa tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class AfricaDeck
{
    private static readonly Tile[] tiles = [
        new("Atlantic Ocean", "$AO", 2, ["AGO", "BEN", "CIV", "CMR", "COD", "COG", "CPV", "ESH", "GAB", "GHA", "GIN", "GMB", "GNB", "GNQ", "LBR", "MAR", "MRT", "NAM", "NGA", "SEN", "SLE", "STP", "TGO", "ZAF"]),
        new("Indian Ocean", "$IO", 2, ["COM", "KEN", "MDG", "MOZ", "MUS", "SOM", "SYC", "TZA", "ZAF"]),
        new("Mediterranean Sea", "$MS", 1, ["DZA", "EGY", "LBY", "MAR", "TUN"]),
        new("Red Sea", "$RS", 1, ["DJI", "EGY", "ERI", "SDN"]),
        new("Cape to Cairo Road", "$CC", 1, ["BWA", "EGY", "ETH", "KEN", "SDN", "TZA", "ZAF", "ZMB", "ZWE"]),
        new("Trans-Sahara Highway", "$TH", 1, ["DZA", "MLI", "NER", "NGA", "TCD", "TUN"]),
        new("Benguela Railway", "$BR", 1, ["AGO", "COD", "ZMB"]),
        new("Pan-African Flights", "$FL", 1, ["EGY", "ETH", "GHA", "KEN", "MAR", "NGA", "SEN", "ZAF"]),
        new("Nile River", "$NL", 1, ["EGY", "ETH", "SDN", "SSD", "UGA"]),
        new("Algeria", "DZA", 1, ["$MS", "$TH", "ESH", "LBY", "MAR", "MLI", "MRT", "NER", "TUN"]),
        new("Angola", "AGO", 1, ["$AO", "$BR", "COD", "COG", "NAM", "ZMB"]),
        new("Benin", "BEN", 1, ["$AO", "BFA", "NER", "NGA", "TGO"]),
        new("Botswana", "BWA", 1, ["$CC", "NAM", "ZAF", "ZMB", "ZWE"]),
        new("Burkina Faso", "BFA", 1, ["BEN", "CIV", "GHA", "MLI", "NER", "TGO"]),
        new("Burundi", "BDI", 1, ["COD", "RWA", "TZA"]),
        new("Cabo Verde", "CPV", 1, ["$AO", "SEN"]),
        new("Cameroon", "CMR", 1, ["$AO", "CAF", "COG", "GAB", "GNQ", "NGA", "TCD"]),
        new("Central African Republic", "CAF", 1, ["CMR", "COD", "COG", "SDN", "SSD", "TCD"]),
        new("Chad", "TCD", 1, ["$TH", "CAF", "CMR", "LBY", "NER", "NGA", "SDN"]),
        new("Comoros", "COM", 1, ["$IO", "MDG", "MOZ"]),
        new("Congo", "COG", 1, ["$AO", "AGO", "CAF", "CMR", "COD", "GAB"]),
        new("Côte d'Ivoire", "CIV", 1, ["$AO", "BFA", "GHA", "GIN", "LBR", "MLI"]),
        new("Djibouti", "DJI", 1, ["$RS", "ERI", "ETH", "SOM"]),
        new("DR Congo", "COD", 1, ["$AO", "$BR", "AGO", "BDI", "CAF", "COG", "RWA", "SSD", "TZA", "UGA", "ZMB"]),
        new("Egypt", "EGY", 1, ["$CC", "$FL", "$MS", "$NL", "$RS", "LBY", "SDN"]),
        new("Equatorial Guinea", "GNQ", 1, ["$AO", "CMR", "GAB", "STP"]),
        new("Eritrea", "ERI", 1, ["$RS", "DJI", "ETH", "SDN"]),
        new("Eswatini", "SWZ", 1, ["MOZ", "ZAF"]),
        new("Ethiopia", "ETH", 1, ["$CC", "$FL", "$NL", "DJI", "ERI", "KEN", "SDN", "SOM", "SSD"]),
        new("Gabon", "GAB", 1, ["$AO", "CMR", "COG", "GNQ", "STP"]),
        new("Gambia", "GMB", 1, ["$AO", "SEN"]),
        new("Ghana", "GHA", 1, ["$AO", "$FL", "BFA", "CIV", "TGO"]),
        new("Guinea", "GIN", 1, ["$AO", "CIV", "GNB", "LBR", "MLI", "SEN", "SLE"]),
        new("Guinea-Bissau", "GNB", 1, ["$AO", "GIN", "SEN"]),
        new("Kenya", "KEN", 1, ["$CC", "$FL", "$IO", "ETH", "SOM", "SSD", "TZA", "UGA"]),
        new("Lesotho", "LSO", 1, ["ZAF"]),
        new("Liberia", "LBR", 1, ["$AO", "CIV", "GIN", "SLE"]),
        new("Libya", "LBY", 1, ["$MS", "DZA", "EGY", "NER", "SDN", "TCD", "TUN"]),
        new("Madagascar", "MDG", 1, ["$IO", "COM", "MOZ", "MUS", "SYC"]),
        new("Malawi", "MWI", 1, ["MOZ", "TZA", "ZMB"]),
        new("Mali", "MLI", 1, ["$TH", "BFA", "CIV", "DZA", "GIN", "MRT", "NER", "SEN"]),
        new("Mauritania", "MRT", 1, ["$AO", "DZA", "ESH", "MLI", "SEN"]),
        new("Mauritius", "MUS", 1, ["$IO", "MDG"]),
        new("Morocco", "MAR", 1, ["$AO", "$FL", "$MS", "DZA", "ESH"]),
        new("Mozambique", "MOZ", 1, ["$IO", "COM", "MDG", "MWI", "SWZ", "TZA", "ZAF", "ZMB", "ZWE"]),
        new("Namibia", "NAM", 1, ["$AO", "AGO", "BWA", "ZAF", "ZMB"]),
        new("Niger", "NER", 1, ["$TH", "BEN", "BFA", "DZA", "LBY", "MLI", "NGA", "TCD"]),
        new("Nigeria", "NGA", 1, ["$AO", "$FL", "$TH", "BEN", "CMR", "NER", "TCD"]),
        new("Rwanda", "RWA", 1, ["BDI", "COD", "TZA", "UGA"]),
        new("São Tomé and Príncipe", "STP", 1, ["$AO", "GAB", "GNQ"]),
        new("Senegal", "SEN", 1, ["$AO", "$FL", "CPV", "GIN", "GMB", "GNB", "MLI", "MRT"]),
        new("Seychelles", "SYC", 1, ["$IO", "MDG"]),
        new("Sierra Leone", "SLE", 1, ["$AO", "GIN", "LBR"]),
        new("Somalia", "SOM", 1, ["$IO", "DJI", "ETH", "KEN"]),
        new("South Africa", "ZAF", 1, ["$AO", "$CC", "$FL", "$IO", "BWA", "LSO", "MOZ", "NAM", "SWZ", "ZWE"]),
        new("South Sudan", "SSD", 1, ["$NL", "CAF", "COD", "ETH", "KEN", "SDN", "UGA"]),
        new("Sudan", "SDN", 1, ["$CC", "$NL", "$RS", "CAF", "EGY", "ERI", "ETH", "LBY", "SSD", "TCD"]),
        new("Tanzania", "TZA", 1, ["$CC", "$IO", "BDI", "COD", "KEN", "MOZ", "MWI", "RWA", "UGA", "ZMB"]),
        new("Togo", "TGO", 1, ["$AO", "BEN", "BFA", "GHA"]),
        new("Tunisia", "TUN", 1, ["$MS", "$TH", "DZA", "LBY"]),
        new("Uganda", "UGA", 1, ["$NL", "COD", "KEN", "RWA", "SSD", "TZA"]),
        new("Western Sahara", "ESH", 1, ["$AO", "DZA", "MAR", "MRT"]),
        new("Zambia", "ZMB", 1, ["$BR", "$CC", "AGO", "BWA", "COD", "MOZ", "MWI", "NAM", "TZA", "ZWE"]),
        new("Zimbabwe", "ZWE", 1, ["$CC", "BWA", "MOZ", "ZAF", "ZMB"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
