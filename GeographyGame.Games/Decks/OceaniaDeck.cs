namespace GeographyGame.Games.Decks;

/// <summary>
/// Oceania tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class OceaniaDeck
{
    private static readonly Tile[] tiles = [
        new("Pacific Ocean", "$PO", 2, ["ASM", "COK", "FJI", "FSM", "GUM", "KIR", "MHL", "NCL", "NIU", "NRU", "NZL", "PLW", "PNG", "PYF", "SLB", "TKL", "TON", "TUV", "VUT", "WLF", "WSM"]),
        new("Indian Ocean", "$IO", 2, ["AUS", "IDN", "TLS"]),
        new("Coral Sea", "$CO", 2, ["AUS", "NCL", "PNG", "SLB", "VUT"]),
        new("Tasman Sea", "$TS", 2, ["AUS", "NZL"]),
        new("Pacific Flights", "$FL", 2, ["AUS", "FJI", "GUM", "NCL", "NZL", "PNG", "PYF", "WSM"]),
        new("Island Hopper Flights", "$IH", 2, ["FSM", "GUM", "KIR", "MHL", "NRU", "PLW"]),
        new("Island Cruise", "$CR", 2, ["AUS", "COK", "FJI", "NCL", "NZL", "PYF", "TON", "VUT"]),
        new("American Samoa", "ASM", 1, ["$PO", "COK", "NIU", "TKL", "WSM"]),
        new("Australia", "AUS", 3, ["$CO", "$CR", "$FL", "$IO", "$TS", "IDN", "NCL", "NZL", "PNG", "SLB", "TLS"]),
        new("Cook Islands", "COK", 1, ["$CR", "$PO", "ASM", "KIR", "NIU", "PYF"]),
        new("Fiji", "FJI", 3, ["$CR", "$FL", "$PO", "NCL", "TON", "TUV", "VUT", "WLF"]),
        new("French Polynesia", "PYF", 3, ["$CR", "$FL", "$PO", "COK", "KIR"]),
        new("Guam", "GUM", 1, ["$FL", "$IH", "$PO", "FSM"]),
        new("Indonesia", "IDN", 3, ["$IO", "AUS", "PLW", "PNG", "TLS"]),
        new("Kiribati", "KIR", 1, ["$IH", "$PO", "COK", "MHL", "NRU", "PYF", "TKL", "TUV"]),
        new("Marshall Islands", "MHL", 1, ["$IH", "$PO", "FSM", "KIR", "NRU"]),
        new("Micronesia", "FSM", 1, ["$IH", "$PO", "GUM", "MHL", "NRU", "PLW", "PNG"]),
        new("Nauru", "NRU", 1, ["$IH", "$PO", "FSM", "KIR", "MHL"]),
        new("New Caledonia", "NCL", 1, ["$CO", "$CR", "$FL", "$PO", "AUS", "FJI", "VUT"]),
        new("New Zealand", "NZL", 3, ["$CR", "$FL", "$PO", "$TS", "AUS"]),
        new("Niue", "NIU", 1, ["$PO", "ASM", "COK", "TON"]),
        new("Palau", "PLW", 1, ["$IH", "$PO", "FSM", "IDN"]),
        new("Papua New Guinea", "PNG", 3, ["$CO", "$FL", "$PO", "AUS", "FSM", "IDN", "SLB"]),
        new("Samoa", "WSM", 1, ["$FL", "$PO", "ASM", "TKL", "TON", "WLF"]),
        new("Solomon Islands", "SLB", 1, ["$CO", "$PO", "AUS", "PNG", "VUT"]),
        new("Timor-Leste", "TLS", 1, ["$IO", "AUS", "IDN"]),
        new("Tokelau", "TKL", 1, ["$PO", "ASM", "KIR", "TUV", "WSM"]),
        new("Tonga", "TON", 1, ["$CR", "$PO", "FJI", "NIU", "WLF", "WSM"]),
        new("Tuvalu", "TUV", 1, ["$PO", "FJI", "KIR", "TKL", "WLF"]),
        new("Vanuatu", "VUT", 1, ["$CO", "$CR", "$PO", "FJI", "NCL", "SLB"]),
        new("Wallis and Futuna", "WLF", 1, ["$PO", "FJI", "TON", "TUV", "WSM"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
