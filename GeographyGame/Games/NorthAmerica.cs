namespace GeographyGame.Games;

public sealed record Tile(string Name, string ISO, int CountInDeck, string[] BordersISOs)
{
    public override int GetHashCode() => ISO.GetHashCode();
    public bool Equals(Tile? obj) => obj is not null && ISO == obj.ISO;
}

public record Deck(Tile[] Tiles);

public class NorthAmerica
{
    private readonly Tile[] tiles = [
        new("Atlantic Ocean", "Atlantic Ocean", 1, []),
        new("Pacific Ocean", "Pacific Ocean", 1, []),
        new("Caribbean Sea", "Caribbean Sea", 3, []),
        new("Antigua and Barbuda", "ATG", 1, ["KNA", "MSR"]),
        new("Bahamas", "BHS", 1, ["CUB", "HTI", "TCA", "USA"]),
        new("Barbados", "BRB", 1, ["LCA", "VCT"]),
        new("Belize", "BLZ", 1, ["GTM", "MEX"]),
        new("Canada", "CAN", 1, ["GRL", "SPM", "USA"]),
        new("Costa Rica", "CRI", 1, ["NIC", "PAN"]),
        new("Cuba", "CUB", 2, ["BHS", "CYM", "HTI", "JAM", "MEX", "TCA", "USA"]),
        new("Dominica", "DMA", 1, ["DMA", "GLP", "MTQ"]),
        new("Dominican Republic", "DOM", 1, ["HTI", "PRI"]),
        new("El Salvador", "SLV", 1, ["GTM", "HND"]),
        new("Grenada", "GRD", 1, ["TTO", "VCT"]),
        new("Guatemala", "GTM", 1, ["BLZ", "HND", "MEX", "SLV"]),
        new("Haiti", "HTI", 1, ["BHS", "CUB", "DOM", "JAM"]),
        new("Honduras", "HND", 1, ["GTM", "NIC", "SLV"]),
        new("Jamaica", "JAM", 1, ["CUB", "CYM", "HTI"]),
        new("Mexico", "MEX", 1, ["BLZ", "CUB", "GTM", "USA"]),
        new("Nicaragua", "NIC", 1, ["CRI", "HND"]),
        new("Panama", "PAN", 1, ["CRI"]),
        new("Saint Kitts and Nevis", "KNA", 1, ["AIA", "ATG", "BLM", "BQ-SE", "MSR"]),
        new("Saint Lucia", "LCA", 1, ["BRB", "MTQ", "VCT"]),
        new("Saint Vincent and the Grenadines", "VCT", 1, ["BRB", "GRD", "LCA"]),
        new("Trinidad and Tobago", "TTO", 1, ["GRD"]),
        new("United States of America", "USA", 1, ["BHS", "CAN", "CUB", "MEX"]),
        new("Anguilla", "AIA", 1, ["BQ-SA", "KNA", "MAF", "SXM", "VGB", "VIR"]),
        new("Bermuda", "BMU", 1, []),
        new("British Virgin Islands", "VGB", 1, ["AIA", "PRI", "VIR"]),
        new("Cayman Islands", "CYM", 1, ["CUB", "JAM"]),
        new("Montserrat", "MSR", 1, ["ATG", "GLP", "KNA"]),
        new("Puerto Rico", "PRI", 1, ["DOM", "VGB", "VIR"]),
        new("Turks and Caicos Islands", "TCA", 1, ["BHS", "CUB"]),
        new("United States Virgin Islands", "VIR", 1, ["AIA", "PRI", "VGB"]),
        new("Aruba", "ABW", 1, ["CUW"]),
        new("Bonaire", "BQ-BO", 1, ["CUW"]),
        new("Curaçao", "CUW", 1, ["ABW", "BQ-BO"]),
        new("Greenland", "GRL", 1, ["CAN"]),
        new("Guadaloupe", "GLP", 1, ["DMA", "MSR"]),
        new("Martinique", "MTQ", 1, ["DMA", "LCA"]),
        new("Saba", "BQ-SA", 1, ["AIA", "BQ-SE"]),
        new("St Barthélemy", "BLM", 1, ["KNA", "MAF", "SXM"]),
        new("Saint Martin", "MAF", 1, ["AIA", "BLM", "SXM"]),
        new("Saint Pierre and Miquelon", "SPM", 1, ["CAN"]),
        new("Sint Eustatius", "BQ-SE", 1, ["BQ-SA", "KNA"]),
        new("Sint Maarten", "SXM", 1, ["AIA", "BLM", "MAF"])
    ];

    internal Deck Deck => new([.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck))]);
}
