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
