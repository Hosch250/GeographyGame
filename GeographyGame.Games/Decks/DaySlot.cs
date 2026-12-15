namespace GeographyGame.Games.Decks;

/// <summary>A slot in a destination route: a full day, or the morning or afternoon of a split day (design/half-day-rules.md).</summary>
public enum DaySlot
{
    Full = 0,
    Am = 1,
    Pm = 2,
}
