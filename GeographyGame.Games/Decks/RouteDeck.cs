namespace GeographyGame.Games.Decks;

public enum RouteDeckKind
{
    Trail = 0,
    Journey = 1,
}

/// <summary>
/// What a route slot holds. Trails have a trailhead, walks and camps, and a finish; journeys have city legs of full
/// days and mornings and afternoons, joined by travel days.
/// </summary>
public enum RouteSlotKind
{
    Start = 0,
    Walk = 1,
    Camp = 2,
    Finish = 3,
    Full = 4,
    Am = 5,
    Pm = 6,
    Travel = 7,
}

/// <summary>A slot in a route deck's trip, in play order.</summary>
/// <param name="Day">The 1-based day it falls on: what weather locks.</param>
/// <param name="Leg">Journeys: the 1-based leg the slot belongs to; for a travel day, the leg it leaves.</param>
/// <param name="Gateway">Journeys: the slot hands over to or from a travel day, so it needs a gateway.</param>
public sealed record RouteSlot(int Day, RouteSlotKind Kind, int? Leg = null, bool Gateway = false);

/// <summary>A place (or weather tile) in a route deck.</summary>
/// <param name="Fits">The slot kinds it can fill; empty for weather.</param>
/// <param name="Section">
/// Trails: the place's stage, or null for one that fits any stage. Journeys: its leg; for a travel tile, the leg it
/// leaves.
/// </param>
/// <param name="Gateway">Journeys: an airport, station or port where a leg hands over to a travel day.</param>
/// <param name="WeatherDay">Weather tiles: the 1-based day the tile locks when it's drawn.</param>
public sealed record RoutePlace(Tile Tile, RouteSlotKind[] Fits, int? Section = null, bool Gateway = false, int? WeatherDay = null)
{
    public bool IsWeather => WeatherDay is not null;
}

/// <summary>
/// A trail or journey: a fill-as-you-go deck (design/trail-mockup.html, design/journey-mockup.html). Routes start empty
/// and fill during the game; a placed tile stays put, so it must link to the tiles already beside it, and the route
/// must still be possible to finish. On a trail a place can't sit before one from an earlier stage; on a journey each
/// leg takes only its own places, and a travel tile joins the gateway before it to the one after it. The generated
/// <c>*Deck</c> classes hold the data; this wraps one so the game can treat every route deck the same way.
/// </summary>
/// <param name="Countries">ISO 3166 alpha-3 codes of the countries the route crosses, for framing the map.</param>
/// <param name="Sections">The trail's stage names or the journey's leg names, in order.</param>
public sealed record RouteDeck(
    TileSet TileSet,
    string Title,
    RouteDeckKind Kind,
    IReadOnlyList<string> Countries,
    IReadOnlyList<string> Sections,
    IReadOnlyList<RouteSlot> Slots,
    IReadOnlyList<RoutePlace> Places)
{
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
            var cap = int.MaxValue;
            if (Kind == RouteDeckKind.Trail)
            {
                for (var j = i + 1; j < Slots.Count; j++)
                {
                    if (route[j] is { } t && PlaceOf(t).Section is int s)
                    {
                        cap = s;
                        break;
                    }
                }
            }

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

            if (next.Count == 0)
            {
                return false;
            }

            states = [.. next];
        }

        return true;
    }
}

/// <summary>The trail and journey decks the game can be played with, by <see cref="TileSet"/>.</summary>
public static partial class RouteDecks
{
    // built on first use: All is initialised in the other half of this class (RouteDecks.cs)
    private static readonly Lazy<Dictionary<TileSet, RouteDeck>> byTileSet = new(() => All.ToDictionary(d => d.TileSet));

    public static RouteDeck? For(TileSet tileSet) => byTileSet.Value.GetValueOrDefault(tileSet);
}
