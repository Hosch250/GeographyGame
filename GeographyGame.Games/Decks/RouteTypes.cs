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
