namespace GeographyGame.Games.Decks;

/// <summary>
/// Oceania tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class OceaniaDeck
{
    private static readonly Tile[] tiles = [
        new("Pacific Ocean", "$PO", 3, ["ASM", "COK", "FJI", "FSM", "GUM", "KIR", "MHL", "MNP", "NCL", "NFK", "NIU", "NRU", "NZL", "PCN", "PLW", "PNG", "PYF", "SLB", "TKL", "TON", "TUV", "VUT", "WLF", "WSM"]),
        new("Indian Ocean", "$IO", 3, ["AUS", "CCK", "CXR", "IDN", "TLS"]),
        new("Coral Sea", "$CO", 3, ["AUS", "NCL", "PNG", "SLB", "VUT"]),
        new("Pacific Flights", "$FL", 3, ["AUS", "FJI", "GUM", "NCL", "NFK", "NZL", "PNG", "PYF", "WSM"]),
        new("Island Hopper Flights", "$IH", 3, ["FSM", "GUM", "KIR", "MHL", "MNP", "NRU", "PLW"]),
        new("Tasman Sea", "$TS", 3, ["AUS", "NZL"]),
        new("American Samoa", "ASM", 1, ["$PO", "COK", "NIU", "TKL", "WSM"]),
        new("Australia", "AUS", 2, ["$CO", "$FL", "$IO", "$TS", "CCK", "CXR", "IDN", "NCL", "NFK", "NZL", "PNG", "SLB", "TLS"]),
        new("Christmas Island", "CXR", 1, ["$IO", "AUS", "CCK", "IDN"]),
        new("Cocos (Keeling) Islands", "CCK", 1, ["$IO", "AUS", "CXR"]),
        new("Cook Islands", "COK", 1, ["$PO", "ASM", "KIR", "NIU", "PYF"]),
        new("Fiji", "FJI", 2, ["$FL", "$PO", "NCL", "TON", "TUV", "VUT", "WLF"]),
        new("French Polynesia", "PYF", 2, ["$FL", "$PO", "COK", "KIR", "PCN"]),
        new("Guam", "GUM", 1, ["$FL", "$IH", "$PO", "FSM", "MNP"]),
        new("Indonesia", "IDN", 2, ["$IO", "AUS", "CXR", "PLW", "PNG", "TLS"]),
        new("Kiribati", "KIR", 1, ["$IH", "$PO", "COK", "MHL", "NRU", "PYF", "TKL", "TUV"]),
        new("Marshall Islands", "MHL", 1, ["$IH", "$PO", "FSM", "KIR", "NRU"]),
        new("Micronesia", "FSM", 1, ["$IH", "$PO", "GUM", "MHL", "NRU", "PLW", "PNG"]),
        new("Nauru", "NRU", 1, ["$IH", "$PO", "FSM", "KIR", "MHL"]),
        new("New Caledonia", "NCL", 1, ["$CO", "$FL", "$PO", "AUS", "FJI", "NFK", "VUT"]),
        new("New Zealand", "NZL", 2, ["$FL", "$PO", "$TS", "AUS", "NFK"]),
        new("Niue", "NIU", 1, ["$PO", "ASM", "COK", "TON"]),
        new("Norfolk Island", "NFK", 1, ["$FL", "$PO", "AUS", "NCL", "NZL"]),
        new("Northern Mariana Islands", "MNP", 1, ["$IH", "$PO", "GUM"]),
        new("Palau", "PLW", 1, ["$IH", "$PO", "FSM", "IDN"]),
        new("Papua New Guinea", "PNG", 2, ["$CO", "$FL", "$PO", "AUS", "FSM", "IDN", "SLB"]),
        new("Pitcairn Islands", "PCN", 1, ["$PO", "PYF"]),
        new("Samoa", "WSM", 1, ["$FL", "$PO", "ASM", "TKL", "TON", "WLF"]),
        new("Solomon Islands", "SLB", 1, ["$CO", "$PO", "AUS", "PNG", "VUT"]),
        new("Timor-Leste", "TLS", 1, ["$IO", "AUS", "IDN"]),
        new("Tokelau", "TKL", 1, ["$PO", "ASM", "KIR", "TUV", "WSM"]),
        new("Tonga", "TON", 1, ["$PO", "FJI", "NIU", "WLF", "WSM"]),
        new("Tuvalu", "TUV", 1, ["$PO", "FJI", "KIR", "TKL", "WLF"]),
        new("Vanuatu", "VUT", 1, ["$CO", "$PO", "FJI", "NCL", "SLB"]),
        new("Wallis and Futuna", "WLF", 1, ["$PO", "FJI", "TON", "TUV", "WSM"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
