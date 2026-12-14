namespace GeographyGame.Games.Decks;

/// <summary>
/// North America tile set. Borders are land borders plus short sea crossings between close neighbours;
/// "$" tiles are transport links: seas and oceans connect every country on their coast, and roads, railways, flights,
/// rivers and cruises connect the countries along them. Every border is listed on both tiles.
/// </summary>
public static class NorthAmericaDeck
{
    private static readonly Tile[] tiles = [
        new("Atlantic Ocean", "$AO", 2, ["AIA", "ATG", "BHS", "BLM", "BMU", "BRB", "CAN", "CUB", "DMA", "DOM", "GLP", "GRD", "GRL", "HTI", "KNA", "LCA", "MAF", "MSR", "MTQ", "PRI", "SPM", "SXM", "TCA", "TTO", "USA", "VCT", "VGB", "VIR"]),
        new("Pacific Ocean", "$PO", 2, ["CAN", "CRI", "GTM", "HND", "MEX", "NIC", "PAN", "SLV", "USA"]),
        new("Caribbean Sea", "$CS", 2, ["ABW", "AIA", "ATG", "BLM", "BLZ", "BQ-BO", "CRI", "CUB", "CUW", "CYM", "DMA", "DOM", "GLP", "GRD", "GTM", "HND", "HTI", "JAM", "KNA", "LCA", "MAF", "MEX", "MSR", "MTQ", "NIC", "PAN", "PRI", "SXM", "TTO", "VCT", "VGB", "VIR"]),
        new("Gulf of Mexico", "$GM", 1, ["CUB", "MEX", "USA"]),
        new("Pan-American Highway", "$PH", 1, ["CAN", "CRI", "GTM", "HND", "MEX", "NIC", "PAN", "SLV", "USA"]),
        new("Transcontinental Railroad", "$RR", 1, ["CAN", "MEX", "USA"]),
        new("Island Hopper Flights", "$IH", 1, ["AIA", "ATG", "BRB", "DMA", "GLP", "KNA", "LCA", "MTQ", "PRI", "SXM", "TTO", "USA", "VGB", "VIR"]),
        new("St. Lawrence Seaway", "$SL", 1, ["CAN", "USA"]),
        new("Caribbean Cruise", "$CR", 1, ["ABW", "ATG", "BHS", "BLZ", "BRB", "CUW", "CYM", "DOM", "HND", "HTI", "JAM", "LCA", "MEX", "PRI", "SXM", "USA", "VIR"]),
        new("Anguilla", "AIA", 1, ["$AO", "$CS", "$IH", "KNA", "MAF", "SXM", "VGB", "VIR"]),
        new("Antigua and Barbuda", "ATG", 1, ["$AO", "$CR", "$CS", "$IH", "GLP", "KNA", "MSR"]),
        new("Aruba", "ABW", 1, ["$CR", "$CS", "CUW"]),
        new("Bahamas", "BHS", 1, ["$AO", "$CR", "CUB", "HTI", "TCA", "USA"]),
        new("Barbados", "BRB", 1, ["$AO", "$CR", "$IH", "LCA", "VCT"]),
        new("Belize", "BLZ", 1, ["$CR", "$CS", "GTM", "MEX"]),
        new("Bermuda", "BMU", 1, ["$AO"]),
        new("Bonaire", "BQ-BO", 1, ["$CS", "CUW"]),
        new("British Virgin Islands", "VGB", 1, ["$AO", "$CS", "$IH", "AIA", "PRI", "VIR"]),
        new("Canada", "CAN", 2, ["$AO", "$PH", "$PO", "$RR", "$SL", "GRL", "SPM", "USA"]),
        new("Cayman Islands", "CYM", 1, ["$CR", "$CS", "CUB", "JAM"]),
        new("Costa Rica", "CRI", 1, ["$CS", "$PH", "$PO", "NIC", "PAN"]),
        new("Cuba", "CUB", 2, ["$AO", "$CS", "$GM", "BHS", "CYM", "HTI", "JAM", "MEX", "TCA", "USA"]),
        new("Curaçao", "CUW", 1, ["$CR", "$CS", "ABW", "BQ-BO"]),
        new("Dominica", "DMA", 1, ["$AO", "$CS", "$IH", "GLP", "MTQ"]),
        new("Dominican Republic", "DOM", 1, ["$AO", "$CR", "$CS", "HTI", "PRI", "TCA"]),
        new("El Salvador", "SLV", 1, ["$PH", "$PO", "GTM", "HND"]),
        new("Greenland", "GRL", 1, ["$AO", "CAN"]),
        new("Grenada", "GRD", 1, ["$AO", "$CS", "TTO", "VCT"]),
        new("Guadeloupe", "GLP", 1, ["$AO", "$CS", "$IH", "ATG", "DMA", "MSR"]),
        new("Guatemala", "GTM", 1, ["$CS", "$PH", "$PO", "BLZ", "HND", "MEX", "SLV"]),
        new("Haiti", "HTI", 1, ["$AO", "$CR", "$CS", "BHS", "CUB", "DOM", "JAM", "TCA"]),
        new("Honduras", "HND", 1, ["$CR", "$CS", "$PH", "$PO", "GTM", "NIC", "SLV"]),
        new("Jamaica", "JAM", 1, ["$CR", "$CS", "CUB", "CYM", "HTI"]),
        new("Martinique", "MTQ", 1, ["$AO", "$CS", "$IH", "DMA", "LCA"]),
        new("Mexico", "MEX", 2, ["$CR", "$CS", "$GM", "$PH", "$PO", "$RR", "BLZ", "CUB", "GTM", "USA"]),
        new("Montserrat", "MSR", 1, ["$AO", "$CS", "ATG", "GLP", "KNA"]),
        new("Nicaragua", "NIC", 1, ["$CS", "$PH", "$PO", "CRI", "HND"]),
        new("Panama", "PAN", 1, ["$CS", "$PH", "$PO", "CRI"]),
        new("Puerto Rico", "PRI", 1, ["$AO", "$CR", "$CS", "$IH", "DOM", "VGB", "VIR"]),
        new("Saint Barthélemy", "BLM", 1, ["$AO", "$CS", "KNA", "MAF", "SXM"]),
        new("Saint Kitts and Nevis", "KNA", 1, ["$AO", "$CS", "$IH", "AIA", "ATG", "BLM", "MSR"]),
        new("Saint Lucia", "LCA", 1, ["$AO", "$CR", "$CS", "$IH", "BRB", "MTQ", "VCT"]),
        new("Saint Martin", "MAF", 1, ["$AO", "$CS", "AIA", "BLM", "SXM"]),
        new("Saint Pierre and Miquelon", "SPM", 1, ["$AO", "CAN"]),
        new("Saint Vincent and the Grenadines", "VCT", 1, ["$AO", "$CS", "BRB", "GRD", "LCA"]),
        new("Sint Maarten", "SXM", 1, ["$AO", "$CR", "$CS", "$IH", "AIA", "BLM", "MAF"]),
        new("Trinidad and Tobago", "TTO", 1, ["$AO", "$CS", "$IH", "GRD"]),
        new("Turks and Caicos Islands", "TCA", 1, ["$AO", "BHS", "CUB", "DOM", "HTI"]),
        new("United States of America", "USA", 2, ["$AO", "$CR", "$GM", "$IH", "$PH", "$PO", "$RR", "$SL", "BHS", "CAN", "CUB", "MEX"]),
        new("United States Virgin Islands", "VIR", 1, ["$AO", "$CR", "$CS", "$IH", "AIA", "PRI", "VGB"])
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
