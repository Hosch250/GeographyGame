namespace GeographyGame.Games.Decks;

/// <summary>
/// Peru destination tile set. Each place is a half day or a full day (<see cref="FullDayCodes"/>); a trip day holds
/// one full-day tile or two half-day tiles (design/half-day-rules.md). Borders link places a traveller can go straight
/// between: places in the same neighbourhood, plus flights, buses and trains. "$" tiles are transport links and
/// cannot start or end a route. Every border is listed on both tiles.
/// </summary>
/// <remarks>
/// Generated from tools/decks/peru.mjs, where the deck is balanced: with 4 players and templates of 3 full days in
/// an 8-day trip, the mean plus one standard deviation of reshuffles before a win is about 5. Change the deck there,
/// rerun tools/decks/simulate.mjs, and regenerate this file with tools/decks/export-cs.mjs.
/// Not yet a <see cref="TileSet"/>: the game needs itinerary templates and half/full slots first.
/// </remarks>
public static class PeruDeck
{
    /// <summary>Full days per itinerary template; tools/decks/simulate.mjs balances the deck for this many.</summary>
    public const int TemplateFullDays = 3;

    /// <summary>Trip length the deck is balanced for.</summary>
    public const int TripDays = 8;

    private static readonly Tile[] tiles = [
        // limaCentre
        new("Lima Jorge Chávez Airport", "LIM", 3, ["ARE", "CHA", "CUS", "HCH", "IQU", "LAR", "LHC", "MIR", "PEM", "PUN", "SIP"]),
        new("Historic Centre & Plaza Mayor", "LHC", 3, ["$LP", "BAR", "HUZ", "LAR", "LIM"]),
        new("Larco Museum", "LAR", 3, ["HPU", "LHC", "LIM"]),
        // limaCoast
        new("Miraflores clifftops", "MIR", 3, ["$LP", "BAR", "HPU", "LIM"]),
        new("Barranco", "BAR", 3, ["$LP", "HPU", "LHC", "MIR"]),
        new("Huaca Pucllana", "HPU", 3, ["$LP", "BAR", "LAR", "MIR"]),
        // ica
        new("Paracas & Ballestas Islands", "PAR", 2, ["$LP", "HUA", "NAZ"]),
        new("Huacachina dunes", "HUA", 3, ["$LP", "NAZ", "PAR"]),
        // nazca
        new("Nazca Lines flight", "NAZ", 2, ["ARE", "HUA", "PAR"]),
        // cusco
        new("Cusco old town", "CUS", 4, ["$AE", "$PR", "LIM", "MOR", "PEM", "PIS", "PUN", "QOR", "SAC", "VIN"]),
        new("Sacsayhuamán", "SAC", 3, ["CUS", "PIS", "QOR"]),
        new("Qorikancha", "QOR", 3, ["CUS", "PIS", "SAC"]),
        // rainbow
        new("Rainbow Mountain (Vinicunca)", "VIN", 2, ["CUS"]),
        // valley
        new("Pisac", "PIS", 3, ["CUS", "MOR", "OLL", "QOR", "SAC"]),
        new("Moray & Maras salt pans", "MOR", 3, ["CUS", "OLL", "PIS"]),
        // ollantaytambo
        new("Ollantaytambo", "OLL", 3, ["$PR", "ITR", "MOR", "PIS"]),
        // machu
        new("Machu Picchu", "MAP", 3, ["$PR", "ITR"]),
        new("Short Inca Trail", "ITR", 2, ["$PR", "MAP", "OLL"]),
        // arequipa
        new("Arequipa", "ARE", 3, ["COL", "LIM", "NAZ", "PUN", "SCM"]),
        new("Santa Catalina Monastery", "SCM", 3, ["ARE", "COL"]),
        // colca
        new("Colca Canyon & condors", "COL", 2, ["ARE", "SCM"]),
        // titicaca
        new("Puno", "PUN", 4, ["$AE", "ARE", "CUS", "LIM", "TAQ", "TIT"]),
        new("Lake Titicaca & Uros floating islands", "TIT", 2, ["PUN", "TAQ"]),
        new("Taquile Island", "TAQ", 2, ["PUN", "TIT"]),
        // trujillo
        new("Chan Chan", "CHC", 2, ["HCH"]),
        new("Huanchaco", "HCH", 3, ["CHC", "LIM", "SIP"]),
        // chiclayo
        new("Lord of Sipán Museum", "SIP", 3, ["CHA", "HCH", "LIM"]),
        // chachapoyas
        new("Chachapoyas", "CHA", 3, ["GOC", "KUE", "LIM", "SIP"]),
        new("Kuélap fortress", "KUE", 2, ["CHA", "GOC"]),
        new("Gocta Falls", "GOC", 2, ["CHA", "KUE"]),
        // huaraz
        new("Huaraz", "HUZ", 3, ["HSC", "LHC"]),
        new("Huascarán & Laguna 69", "HSC", 2, ["HUZ"]),
        // iquitos
        new("Iquitos", "IQU", 3, ["AML", "LIM"]),
        new("Amazon river lodge", "AML", 2, ["IQU"]),
        // tambopata
        new("Puerto Maldonado", "PEM", 3, ["CUS", "LIM", "TAM"]),
        new("Tambopata Reserve", "TAM", 2, ["PEM"]),
        // transport
        new("PeruRail to Aguas Calientes", "$PR", 3, ["CUS", "ITR", "MAP", "OLL"]),
        new("Andean Explorer train (Cusco–Puno)", "$AE", 2, ["CUS", "PUN"]),
        new("Lima–Paracas coastal drive", "$LP", 3, ["BAR", "HPU", "HUA", "LHC", "MIR", "PAR"])
    ];

    /// <summary>Codes of the full-day places; every other place is a half day.</summary>
    public static IReadOnlySet<string> FullDayCodes { get; } = new HashSet<string>(["PAR", "NAZ", "VIN", "MAP", "ITR", "COL", "TIT", "TAQ", "CHC", "KUE", "GOC", "HSC", "AML", "TAM", "$AE"]);

    public static bool IsFullDay(Tile tile) => FullDayCodes.Contains(tile.ISO);

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
