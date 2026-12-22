namespace GeographyGame.Games;

public enum ActivityType
{
    Created = 1,
    Joined = 2,
    Left = 3,
    Renamed = 4,
    Started = 5,
    DrewFromDeck = 6,
    TookFromDiscard = 7,
    PlacedTile = 8,
    Discarded = 9,
    DeckReshuffled = 10,
    DiscardsRevealed = 11,
    Won = 12,
    ChoseTemplate = 13,
    /// <summary>Route games: a weather tile was drawn and locked a day (<see cref="GameActivity.Stop"/> holds the day).</summary>
    WeatherStruck = 14,
    /// <summary>Route games: a player whose route could no longer be finished put a placed tile back on a discard pile.</summary>
    ReturnedTile = 15,
    /// <summary>The host took a person out of the waiting room.</summary>
    Removed = 16,
    /// <summary>Goal games: a player kept one of their three goals (<see cref="GameActivity.Goal"/>, hidden from the others until the end).</summary>
    ChoseGoal = 17,
}

/// <summary>
/// One entry of a game's activity, recorded while events are applied. It holds everything that happened,
/// including details only the acting player may see; <see cref="ForViewer"/> removes those for everyone else.
/// It never holds the deck order or contents.
/// </summary>
/// <param name="Seq">Position in the game's activity, from 1.</param>
/// <param name="PlayerId">The player who acted, or null for game events (reshuffle, reveal).</param>
/// <param name="PlayerName">The player's name at the time.</param>
/// <param name="Pile">Discard pile index (0-2) for takes and discards.</param>
/// <param name="Tile">The tile drawn, taken, placed or discarded.</param>
/// <param name="SwappedOut">The tile a placement moved from the route into the hand.</param>
/// <param name="Stop">Route index for placements and put-backs; for weather, the day it locked.</param>
/// <param name="PreviousName">For renames, the old name.</param>
/// <param name="Region">For creation, the tile set.</param>
/// <param name="Template">For a template choice, the template picked (0-2).</param>
/// <param name="Goal">For a goal choice, the card kept.</param>
public sealed record GameActivity(
    int Seq,
    DateTime? At,
    ActivityType Type,
    Guid? PlayerId,
    string? PlayerName,
    int? Pile = null,
    Tile? Tile = null,
    Tile? SwappedOut = null,
    int? Stop = null,
    string? PreviousName = null,
    TileSet? Region = null,
    int? Template = null,
    string? Goal = null)
{
    /// <summary>
    /// What <paramref name="viewer"/> may see: an opponent's deck draw hides the tile, and an opponent's
    /// placement hides the tile, the stop and what it replaced. Everything else is public in the game anyway:
    /// discard piles are face up, and the winning route is revealed when the game ends.
    /// </summary>
    public GameActivity ForViewer(Guid viewer)
    {
        if (PlayerId == viewer)
        {
            return this;
        }

        return Type switch
        {
            ActivityType.DrewFromDeck => this with { Tile = null },
            ActivityType.PlacedTile => this with { Tile = null, SwappedOut = null, Stop = null },
            ActivityType.ReturnedTile => this with { Stop = null },
            ActivityType.ChoseGoal => this with { Goal = null },
            _ => this,
        };
    }
}
