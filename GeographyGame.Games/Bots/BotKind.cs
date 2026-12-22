namespace GeographyGame.Games.Bots;

/// <summary>A bot that can take a seat. Players see them as "Basic bot" and "Advanced bot"; see <see cref="Bot"/> for how they differ.</summary>
public enum BotKind
{
    /// <summary>Knows its own tiles and the discard piles.</summary>
    Basic = 0,

    /// <summary>Also knows the deck's copy counts and remembers the tiles opponents took.</summary>
    Counting = 1,
}
