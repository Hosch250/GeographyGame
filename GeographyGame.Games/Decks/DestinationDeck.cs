namespace GeographyGame.Games.Decks;

/// <summary>
/// A playable destination deck (design/half-day-rules.md): the trip length, the three itinerary templates and which
/// places are full days or fit only a morning or an afternoon. The generated <c>*Deck</c> classes hold the data;
/// this wraps one of them so the game can treat every destination the same way.
/// </summary>
/// <param name="Country">ISO 3166 alpha-3 code of the country the destination is in, for framing the map.</param>
public sealed record DestinationDeck(
    TileSet TileSet,
    string Title,
    string Country,
    int TripDays,
    IReadOnlyList<int[]> Templates,
    IReadOnlyList<Tile> DistinctTiles,
    IReadOnlySet<string> FullDayCodes,
    IReadOnlySet<string> AmOnlyCodes,
    IReadOnlySet<string> PmOnlyCodes)
{
    /// <summary>Full days in every template; the templates differ only in where they fall.</summary>
    public int FullDays => Templates[0].Length;

    /// <summary>Slots in a route: one per full day, two (AM and PM) per split day. The same for every template.</summary>
    public int RouteLength => FullDays + 2 * (TripDays - FullDays);

    public bool IsFullDay(Tile tile) => FullDayCodes.Contains(tile.ISO);

    /// <summary>Full tiles go in full days; half tiles go in AM or PM slots they are not barred from.</summary>
    public bool FitsSlot(Tile tile, DaySlot slot) => slot switch
    {
        DaySlot.Full => IsFullDay(tile),
        DaySlot.Am => !IsFullDay(tile) && !PmOnlyCodes.Contains(tile.ISO),
        DaySlot.Pm => !IsFullDay(tile) && !AmOnlyCodes.Contains(tile.ISO),
        _ => false,
    };

    /// <summary>The route's slots in play order for a template: day 1 AM, day 1 PM, day 2 full, ...</summary>
    public DaySlot[] SlotsFor(int template)
    {
        if (template < 0 || template >= Templates.Count)
        {
            throw new GameRuleException($"Pick template A to {(char)('A' + Templates.Count - 1)}");
        }

        var full = Templates[template];
        return [.. Enumerable.Range(0, TripDays).SelectMany(day => full.Contains(day) ? [DaySlot.Full] : new[] { DaySlot.Am, DaySlot.Pm })];
    }

    /// <summary>Every copy of every place, shuffled.</summary>
    public List<Tile> NewDeck() => [.. DistinctTiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}

/// <summary>The destination decks the game can be played with, by <see cref="TileSet"/>.</summary>
public static class DestinationDecks
{
    public static IReadOnlyList<DestinationDeck> All { get; } =
    [
        new(TileSet.Peru, "Peru", "PER", PeruDeck.TripDays, PeruDeck.Templates, PeruDeck.DistinctTiles, PeruDeck.FullDayCodes, PeruDeck.AmOnlyCodes, PeruDeck.PmOnlyCodes),
        new(TileSet.Spain, "Spain", "ESP", SpainDeck.TripDays, SpainDeck.Templates, SpainDeck.DistinctTiles, SpainDeck.FullDayCodes, SpainDeck.AmOnlyCodes, SpainDeck.PmOnlyCodes),
        new(TileSet.Indonesia, "Indonesia", "IDN", IndonesiaDeck.TripDays, IndonesiaDeck.Templates, IndonesiaDeck.DistinctTiles, IndonesiaDeck.FullDayCodes, IndonesiaDeck.AmOnlyCodes, IndonesiaDeck.PmOnlyCodes),
        new(TileSet.LosAngeles, "Los Angeles", "USA", LosAngelesDeck.TripDays, LosAngelesDeck.Templates, LosAngelesDeck.DistinctTiles, LosAngelesDeck.FullDayCodes, LosAngelesDeck.AmOnlyCodes, LosAngelesDeck.PmOnlyCodes),
        new(TileSet.Cusco, "Cusco", "PER", CuscoDeck.TripDays, CuscoDeck.Templates, CuscoDeck.DistinctTiles, CuscoDeck.FullDayCodes, CuscoDeck.AmOnlyCodes, CuscoDeck.PmOnlyCodes),
        new(TileSet.Tokyo, "Tokyo", "JPN", TokyoDeck.TripDays, TokyoDeck.Templates, TokyoDeck.DistinctTiles, TokyoDeck.FullDayCodes, TokyoDeck.AmOnlyCodes, TokyoDeck.PmOnlyCodes),
        new(TileSet.Berlin, "Berlin", "DEU", BerlinDeck.TripDays, BerlinDeck.Templates, BerlinDeck.DistinctTiles, BerlinDeck.FullDayCodes, BerlinDeck.AmOnlyCodes, BerlinDeck.PmOnlyCodes),
        new(TileSet.Nairobi, "Nairobi", "KEN", NairobiDeck.TripDays, NairobiDeck.Templates, NairobiDeck.DistinctTiles, NairobiDeck.FullDayCodes, NairobiDeck.AmOnlyCodes, NairobiDeck.PmOnlyCodes),
        new(TileSet.NewZealand, "New Zealand", "NZL", NewZealandDeck.TripDays, NewZealandDeck.Templates, NewZealandDeck.DistinctTiles, NewZealandDeck.FullDayCodes, NewZealandDeck.AmOnlyCodes, NewZealandDeck.PmOnlyCodes),
        new(TileSet.Morocco, "Morocco", "MAR", MoroccoDeck.TripDays, MoroccoDeck.Templates, MoroccoDeck.DistinctTiles, MoroccoDeck.FullDayCodes, MoroccoDeck.AmOnlyCodes, MoroccoDeck.PmOnlyCodes),
        new(TileSet.NorthIndia, "North India", "IND", NorthIndiaDeck.TripDays, NorthIndiaDeck.Templates, NorthIndiaDeck.DistinctTiles, NorthIndiaDeck.FullDayCodes, NorthIndiaDeck.AmOnlyCodes, NorthIndiaDeck.PmOnlyCodes),
        new(TileSet.Iceland, "Iceland", "ISL", IcelandDeck.TripDays, IcelandDeck.Templates, IcelandDeck.DistinctTiles, IcelandDeck.FullDayCodes, IcelandDeck.AmOnlyCodes, IcelandDeck.PmOnlyCodes),
        new(TileSet.Vietnam, "Vietnam", "VNM", VietnamDeck.TripDays, VietnamDeck.Templates, VietnamDeck.DistinctTiles, VietnamDeck.FullDayCodes, VietnamDeck.AmOnlyCodes, VietnamDeck.PmOnlyCodes),
        new(TileSet.Istanbul, "Istanbul", "TUR", IstanbulDeck.TripDays, IstanbulDeck.Templates, IstanbulDeck.DistinctTiles, IstanbulDeck.FullDayCodes, IstanbulDeck.AmOnlyCodes, IstanbulDeck.PmOnlyCodes),
        new(TileSet.Cairo, "Cairo", "EGY", CairoDeck.TripDays, CairoDeck.Templates, CairoDeck.DistinctTiles, CairoDeck.FullDayCodes, CairoDeck.AmOnlyCodes, CairoDeck.PmOnlyCodes),
        new(TileSet.Rome, "Rome", "ITA", RomeDeck.TripDays, RomeDeck.Templates, RomeDeck.DistinctTiles, RomeDeck.FullDayCodes, RomeDeck.AmOnlyCodes, RomeDeck.PmOnlyCodes),
        new(TileSet.Sydney, "Sydney", "AUS", SydneyDeck.TripDays, SydneyDeck.Templates, SydneyDeck.DistinctTiles, SydneyDeck.FullDayCodes, SydneyDeck.AmOnlyCodes, SydneyDeck.PmOnlyCodes),
        new(TileSet.MexicoCity, "Mexico City", "MEX", MexicoCityDeck.TripDays, MexicoCityDeck.Templates, MexicoCityDeck.DistinctTiles, MexicoCityDeck.FullDayCodes, MexicoCityDeck.AmOnlyCodes, MexicoCityDeck.PmOnlyCodes),
        new(TileSet.CapeTown, "Cape Town", "ZAF", CapeTownDeck.TripDays, CapeTownDeck.Templates, CapeTownDeck.DistinctTiles, CapeTownDeck.FullDayCodes, CapeTownDeck.AmOnlyCodes, CapeTownDeck.PmOnlyCodes),
    ];

    private static readonly Dictionary<TileSet, DestinationDeck> byTileSet = All.ToDictionary(d => d.TileSet);

    /// <summary>The destination deck for a tile set, or null for a continent deck.</summary>
    public static DestinationDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);
}
