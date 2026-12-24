namespace GeographyGame.Games.Decks;

/// <summary>
/// A trail or journey: a fill-as-you-go deck (design/trail-mockup.html, design/journey-mockup.html). Routes start empty
/// and fill during the game; a placed tile stays put, so it must link to the tiles already beside it, and the route
/// must still be possible to finish. On a trail a place can't sit before one from an earlier stage; on a journey each
/// leg takes only its own places, and a travel tile joins the gateway before it to the one after it. The generated
/// <c>*Deck</c> classes hold the data; this wraps one so the game can treat every route deck the same way.
/// </summary>
/// <param name="Countries">ISO 3166 alpha-3 codes of the countries the route crosses, for framing the map.</param>
/// <param name="Sections">The trail's stage names or the journey's leg names, in order.</param>
/// <param name="Branches">Trails that split: the branches a route chooses between; empty otherwise.</param>
public sealed record RouteDeck(
    TileSet TileSet,
    string Title,
    RouteDeckKind Kind,
    IReadOnlyList<string> Countries,
    IReadOnlyList<string> Sections,
    IReadOnlyList<RouteSlot> Slots,
    IReadOnlyList<RoutePlace> Places,
    IReadOnlyList<RouteBranch>? Branches = null)
{
    public IReadOnlyList<RouteBranch> BranchList => Branches ?? [];

    private readonly Dictionary<string, RoutePlace> byCode = Places.ToDictionary(p => p.Tile.ISO);

    public int TripDays => Slots[^1].Day;

    public int RouteLength => Slots.Count;

    public RoutePlace PlaceOf(Tile tile) => byCode.TryGetValue(tile.ISO, out var place)
        ? place
        : throw new GameRuleException($"{tile.Name} is not in this deck");

    public bool IsWeather(Tile tile) => byCode.TryGetValue(tile.ISO, out var place) && place.IsWeather;

    /// <summary>Every copy of every place and weather tile, shuffled.</summary>
    public List<Tile> NewDeck() => [.. Places.SelectMany(p => Enumerable.Repeat(p.Tile, p.Tile.CountInDeck)).Shuffle()];

    /// <summary>Whether the place's kind, leg and gateway need fit the slot, before links and stage order.</summary>
    public bool KindFits(RoutePlace place, RouteSlot slot) =>
        place.Fits.Contains(slot.Kind) &&
        (slot.Leg is null || place.Section == slot.Leg) &&
        (!slot.Gateway || place.Gateway);

    private static bool Linked(RoutePlace a, RoutePlace b) => a.Tile.BordersISOs.Contains(b.Tile.ISO);

    private bool StageOk(IReadOnlyList<Tile?> route, int index, RoutePlace place)
    {
        if (Kind != RouteDeckKind.Trail || place.Section is not int stage)
        {
            return true;
        }

        for (var j = index - 1; j >= 0; j--)
        {
            if (route[j] is { } t && PlaceOf(t).Section is int before)
            {
                if (before > stage)
                {
                    return false;
                }

                break;
            }
        }

        for (var j = index + 1; j < route.Count; j++)
        {
            if (route[j] is { } t && PlaceOf(t).Section is int after)
            {
                return after >= stage;
            }
        }

        return true;
    }

    /// <summary>The place fits the empty slot and links to the tiles already on either side of it.</summary>
    private bool RawFits(IReadOnlyList<Tile?> route, RoutePlace place, int index) =>
        route[index] is null &&
        KindFits(place, Slots[index]) &&
        (index == 0 || route[index - 1] is not { } before || Linked(place, PlaceOf(before))) &&
        (index == route.Count - 1 || route[index + 1] is not { } after || Linked(place, PlaceOf(after))) &&
        StageOk(route, index, place);

    /// <summary>
    /// Whether the tile can go in the slot now: it fits, the slot's day isn't locked by weather, and the route can still
    /// be finished with it there, without the places in <paramref name="gone"/> (every copy already placed).
    /// </summary>
    public bool Fits(IReadOnlyList<Tile?> route, Tile tile, int index, int? lockedDay = null, IReadOnlySet<string>? gone = null)
    {
        if (index < 0 || index >= Slots.Count || IsWeather(tile) || Slots[index].Day == lockedDay)
        {
            return false;
        }

        var place = PlaceOf(tile);
        if (!RawFits(route, place, index))
        {
            return false;
        }

        var next = route.ToArray();
        next[index] = tile;
        return Completable(next, gone);
    }

    /// <summary>The slots the tile can go in now.</summary>
    public int[] OpenSlots(IReadOnlyList<Tile?> route, Tile tile, int? lockedDay = null, IReadOnlySet<string>? gone = null) =>
        [.. Enumerable.Range(0, Slots.Count).Where(i => Fits(route, tile, i, lockedDay, gone))];

    /// <summary>A tile that fits the route only on the locked day: no one can take it from a discard pile until the weather clears.</summary>
    public bool Blocked(IReadOnlyList<Tile?> route, Tile tile, int? lockedDay, IReadOnlySet<string>? gone = null) =>
        lockedDay is not null && OpenSlots(route, tile, lockedDay, gone).Length == 0 && OpenSlots(route, tile, null, gone).Length > 0;

    /// <summary>
    /// Whether every empty slot can still be filled, ignoring how many copies are left: one pass over the slots,
    /// keeping the (place, latest stage) pairs that can stand at each slot after a valid start. A filled slot keeps
    /// only its own tile; the next filled stage caps the stage reached so far. Places in <paramref name="gone"/> can't
    /// fill an empty slot.
    /// </summary>
    public bool Completable(IReadOnlyList<Tile?> route, IReadOnlySet<string>? gone = null)
    {
        var playable = Places.Where(p => !p.IsWeather).ToList();
        var states = new List<(RoutePlace? Place, int Stage)> { (null, 0) };
        for (var i = 0; i < Slots.Count; i++)
        {
            List<RoutePlace> options = route[i] is { } filled ? [PlaceOf(filled)] : [.. playable.Where(p => KindFits(p, Slots[i]) && gone?.Contains(p.Tile.ISO) != true)];
            states = Step(states, options, StageCap(route, i));
            if (states.Count == 0)
            {
                return false;
            }
        }

        return true;
    }

    /// <summary>Trails: the stage of the next filled slot after <paramref name="index"/>, which no place before it can pass.</summary>
    private int StageCap(IReadOnlyList<Tile?> route, int index)
    {
        if (Kind != RouteDeckKind.Trail)
        {
            return int.MaxValue;
        }

        for (var j = index + 1; j < Slots.Count; j++)
        {
            if (route[j] is { } t && PlaceOf(t).Section is int s)
            {
                return s;
            }
        }

        return int.MaxValue;
    }

    /// <summary>The (place, latest stage) pairs that can follow <paramref name="states"/> with one of <paramref name="options"/>.</summary>
    private List<(RoutePlace? Place, int Stage)> Step(List<(RoutePlace? Place, int Stage)> states, List<RoutePlace> options, int cap)
    {
        var next = new HashSet<(RoutePlace? Place, int Stage)>();
        foreach (var (prev, stage) in states)
        {
            foreach (var place in options)
            {
                if (prev is not null && !Linked(prev, place))
                {
                    continue;
                }

                var placeStage = Kind == RouteDeckKind.Trail ? place.Section : null;
                if (placeStage < stage)
                {
                    continue;
                }

                var reached = placeStage ?? stage;
                if (reached <= cap)
                {
                    next.Add((place, reached));
                }
            }
        }

        return [.. next];
    }
}
