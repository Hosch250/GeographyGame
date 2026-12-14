namespace GeographyGame.Games.Decks;

/// <summary>
/// Asia tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class AsiaDeck
{
    private static readonly Tile[] tiles = [
        new("Indian Ocean", "$IO", 2, ["BGD", "IDN", "IND", "IRN", "LKA", "MDV", "MMR", "MYS", "OMN", "PAK", "THA", "YEM"]),
        new("Pacific Ocean", "$PO", 2, ["CHN", "IDN", "JPN", "KOR", "PHL", "PRK", "RUS", "TWN"]),
        new("South China Sea", "$SC", 2, ["BRN", "CHN", "IDN", "KHM", "MYS", "PHL", "SGP", "THA", "TWN", "VNM"]),
        new("Persian Gulf", "$PG", 1, ["ARE", "BHR", "IRN", "IRQ", "KWT", "OMN", "QAT", "SAU"]),
        new("Red Sea", "$RS", 1, ["ISR", "JOR", "SAU", "YEM"]),
        new("Mediterranean Sea", "$MS", 1, ["ISR", "LBN", "PSE", "SYR", "TUR"]),
        new("Caspian Sea", "$CA", 1, ["AZE", "IRN", "KAZ", "RUS", "TKM"]),
        new("Black Sea", "$BK", 1, ["GEO", "RUS", "TUR"]),
        new("Trans-Siberian Railway", "$TR", 1, ["CHN", "MNG", "PRK", "RUS"]),
        new("Silk Road Highway", "$SR", 1, ["AFG", "CHN", "IRN", "KAZ", "KGZ", "TJK", "TKM", "TUR", "UZB"]),
        new("Gulf Hub Flights", "$FL", 1, ["ARE", "CHN", "IND", "JPN", "QAT", "SAU", "SGP", "THA", "TUR"]),
        new("Mekong River", "$MK", 1, ["CHN", "KHM", "LAO", "MMR", "THA", "VNM"]),
        new("Afghanistan", "AFG", 1, ["$SR", "CHN", "IRN", "PAK", "TJK", "TKM", "UZB"]),
        new("Armenia", "ARM", 1, ["AZE", "GEO", "IRN", "TUR"]),
        new("Azerbaijan", "AZE", 1, ["$CA", "ARM", "GEO", "IRN", "RUS", "TUR"]),
        new("Bahrain", "BHR", 1, ["$PG", "QAT", "SAU"]),
        new("Bangladesh", "BGD", 1, ["$IO", "IND", "MMR"]),
        new("Bhutan", "BTN", 1, ["CHN", "IND"]),
        new("Brunei", "BRN", 1, ["$SC", "MYS"]),
        new("Cambodia", "KHM", 1, ["$MK", "$SC", "LAO", "THA", "VNM"]),
        new("China", "CHN", 1, ["$FL", "$MK", "$PO", "$SC", "$SR", "$TR", "AFG", "BTN", "IND", "KAZ", "KGZ", "LAO", "MMR", "MNG", "NPL", "PAK", "PRK", "RUS", "TJK", "TWN", "VNM"]),
        new("Georgia", "GEO", 1, ["$BK", "ARM", "AZE", "RUS", "TUR"]),
        new("India", "IND", 1, ["$FL", "$IO", "BGD", "BTN", "CHN", "LKA", "MDV", "MMR", "NPL", "PAK"]),
        new("Indonesia", "IDN", 1, ["$IO", "$PO", "$SC", "MYS", "PHL", "SGP", "TLS"]),
        new("Iran", "IRN", 1, ["$CA", "$IO", "$PG", "$SR", "AFG", "ARM", "AZE", "IRQ", "PAK", "TKM", "TUR"]),
        new("Iraq", "IRQ", 1, ["$PG", "IRN", "JOR", "KWT", "SAU", "SYR", "TUR"]),
        new("Israel", "ISR", 1, ["$MS", "$RS", "JOR", "LBN", "PSE", "SYR"]),
        new("Japan", "JPN", 1, ["$FL", "$PO", "KOR", "RUS"]),
        new("Jordan", "JOR", 1, ["$RS", "IRQ", "ISR", "PSE", "SAU", "SYR"]),
        new("Kazakhstan", "KAZ", 1, ["$CA", "$SR", "CHN", "KGZ", "RUS", "TKM", "UZB"]),
        new("Kuwait", "KWT", 1, ["$PG", "IRQ", "SAU"]),
        new("Kyrgyzstan", "KGZ", 1, ["$SR", "CHN", "KAZ", "TJK", "UZB"]),
        new("Laos", "LAO", 1, ["$MK", "CHN", "KHM", "MMR", "THA", "VNM"]),
        new("Lebanon", "LBN", 1, ["$MS", "ISR", "SYR"]),
        new("Malaysia", "MYS", 1, ["$IO", "$SC", "BRN", "IDN", "PHL", "SGP", "THA"]),
        new("Maldives", "MDV", 1, ["$IO", "IND"]),
        new("Mongolia", "MNG", 1, ["$TR", "CHN", "RUS"]),
        new("Myanmar", "MMR", 1, ["$IO", "$MK", "BGD", "CHN", "IND", "LAO", "THA"]),
        new("Nepal", "NPL", 1, ["CHN", "IND"]),
        new("North Korea", "PRK", 1, ["$PO", "$TR", "CHN", "KOR", "RUS"]),
        new("Oman", "OMN", 1, ["$IO", "$PG", "ARE", "SAU", "YEM"]),
        new("Pakistan", "PAK", 1, ["$IO", "AFG", "CHN", "IND", "IRN"]),
        new("Palestine", "PSE", 1, ["$MS", "ISR", "JOR"]),
        new("Philippines", "PHL", 1, ["$PO", "$SC", "IDN", "MYS", "TWN"]),
        new("Qatar", "QAT", 1, ["$FL", "$PG", "BHR", "SAU"]),
        new("Russia", "RUS", 1, ["$BK", "$CA", "$PO", "$TR", "AZE", "CHN", "GEO", "JPN", "KAZ", "MNG", "PRK"]),
        new("Saudi Arabia", "SAU", 1, ["$FL", "$PG", "$RS", "ARE", "BHR", "IRQ", "JOR", "KWT", "OMN", "QAT", "YEM"]),
        new("Singapore", "SGP", 1, ["$FL", "$SC", "IDN", "MYS"]),
        new("South Korea", "KOR", 1, ["$PO", "JPN", "PRK"]),
        new("Sri Lanka", "LKA", 1, ["$IO", "IND"]),
        new("Syria", "SYR", 1, ["$MS", "IRQ", "ISR", "JOR", "LBN", "TUR"]),
        new("Taiwan", "TWN", 1, ["$PO", "$SC", "CHN", "PHL"]),
        new("Tajikistan", "TJK", 1, ["$SR", "AFG", "CHN", "KGZ", "UZB"]),
        new("Thailand", "THA", 1, ["$FL", "$IO", "$MK", "$SC", "KHM", "LAO", "MMR", "MYS"]),
        new("Timor-Leste", "TLS", 1, ["IDN"]),
        new("Turkey", "TUR", 1, ["$BK", "$FL", "$MS", "$SR", "ARM", "AZE", "GEO", "IRN", "IRQ", "SYR"]),
        new("Turkmenistan", "TKM", 1, ["$CA", "$SR", "AFG", "IRN", "KAZ", "UZB"]),
        new("United Arab Emirates", "ARE", 1, ["$FL", "$PG", "OMN", "SAU"]),
        new("Uzbekistan", "UZB", 1, ["$SR", "AFG", "KAZ", "KGZ", "TJK", "TKM"]),
        new("Vietnam", "VNM", 1, ["$MK", "$SC", "CHN", "KHM", "LAO"]),
        new("Yemen", "YEM", 1, ["$IO", "$RS", "OMN", "SAU"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
