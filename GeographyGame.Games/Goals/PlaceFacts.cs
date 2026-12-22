namespace GeographyGame.Games.Goals;

/// <summary>
/// The Guidebook facts the goal cards read for one place on a continent deck, as the facts files the game shipped with
/// have them. A missing value is null (or empty), and a place with no value for a fact never counts toward a card
/// that needs it.
/// </summary>
/// <param name="Population">People.</param>
/// <param name="CapitalPopulation">People in the capital's urban area.</param>
/// <param name="BiggestCity">People in the biggest city's urban area.</param>
/// <param name="Density">People per km².</param>
/// <param name="UrbanShare">Percent of people in towns and cities.</param>
/// <param name="GdpPerPerson">US dollars a head.</param>
/// <param name="Exports">Exports a year, in US dollars.</param>
/// <param name="ExportGoods">The top export goods, lower case ("crude petroleum").</param>
/// <param name="ImportGoods">The top import goods, lower case.</param>
/// <param name="Currencies">Currency codes (or names, for one with no code).</param>
/// <param name="Highest">Highest point, metres.</param>
/// <param name="Lowest">Lowest point, metres (below zero is below sea level).</param>
/// <param name="Area">km².</param>
/// <param name="PopulationRank">1 for the deck's most populous place.</param>
/// <param name="AreaRank">1 for the deck's largest place.</param>
/// <param name="Landscapes">The atlas themes: "islands", "desert", "mines"…; "temperate" when none is set.</param>
/// <param name="Temperature">Average °C for each month, January first (1991–2020 normals).</param>
/// <param name="Rain">Average mm for each month, January first.</param>
/// <param name="Zone">Climate zone ("oceanic", "arid"…).</param>
/// <param name="Festivals">The place's two biggest festivals, as the Holidays map mode has them, less its national day.</param>
/// <param name="NationalDayMonth">The national day's month, 0 for January.</param>
/// <param name="CapitalUtc">The capital's offset from UTC, in hours.</param>
public sealed record PlaceFacts(
    string Name,
    long? Population,
    long? CapitalPopulation,
    long? BiggestCity,
    double? Density,
    double? UrbanShare,
    double? LifeExpectancy,
    double? GdpPerPerson,
    double? Exports,
    string[] ExportGoods,
    string[] ImportGoods,
    string[] Currencies,
    double? Highest,
    double? Lowest,
    double? Area,
    int? PopulationRank,
    int? AreaRank,
    string[] Landscapes,
    double[]? Temperature,
    double[]? Rain,
    string? Zone,
    string[] Festivals,
    int? NationalDayMonth,
    double? CapitalUtc)
{
    /// <summary>A transport tile (sea, river, road, railway, flight): only its name matters, to the Transport cards.</summary>
    public static PlaceFacts Transport(string name) =>
        new(name, null, null, null, null, null, null, null, null, [], [], [], null, null, null, null, null, [], null, null, null, [], null, null);

    /// <summary>The year's rain, or null with no climate normals.</summary>
    public double? RainYear => Rain?.Sum();

    /// <summary>True when any export good's name contains one of <paramref name="words"/>.</summary>
    public bool ExportsAny(params string[] words) => ExportGoods.Any(g => words.Any(g.Contains));
}

/// <summary>The facts of every place on the continent decks. See GoalFacts.Generated.cs.</summary>
public static partial class GoalFacts
{
    /// <summary>The decks goal cards are played on (continents, for now).</summary>
    public static IEnumerable<TileSet> Decks => Generated.Keys;

    public static bool HasFacts(TileSet tileSet) => Generated.ContainsKey(tileSet);

    /// <summary>The place's facts on <paramref name="tileSet"/>, or null if the deck or the place has none.</summary>
    public static PlaceFacts? For(TileSet tileSet, string code) =>
        Generated.TryGetValue(tileSet, out var deck) && deck.TryGetValue(code, out var facts) ? facts : null;
}
