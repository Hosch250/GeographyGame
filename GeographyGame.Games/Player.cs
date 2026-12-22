using GeographyGame.Games.Decks;

namespace GeographyGame.Games;

public sealed record Player(Guid Id, string Name, Tile?[] Tiles)
{
    public Tile? TileInHand { get; set; }

    /// <summary>Destination games: the itinerary template (0-2) the player picked, or null if they haven't yet.</summary>
    public int? Template { get; set; }

    /// <summary>Destination games: the slot type of each route position, set when the routes are dealt.</summary>
    public DaySlot[]? Slots { get; set; }

    /// <summary>Route games (trails and journeys): the route starts empty and fills as the game goes, so it is never seeding.</summary>
    public bool FillsAsItGoes { get; init; }

    /// <summary>The bot playing this seat, or null for a person.</summary>
    public Bots.BotKind? Bot { get; init; }

    /// <summary>Goal games: the three goals the player was dealt at the start, to keep one of.</summary>
    public DealtGoal[]? GoalOffer { get; set; }

    /// <summary>Goal games: the goal the player kept, or null until they choose.</summary>
    public DealtGoal? Goal { get; set; }

    public bool IsSeeding { get => !FillsAsItGoes && Tiles.Any(a => a is null); }
}
