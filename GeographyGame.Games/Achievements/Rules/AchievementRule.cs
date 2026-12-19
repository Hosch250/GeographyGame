namespace GeographyGame.Games.Achievements;

/// <summary>One finished game, from the point of view of the player whose achievements are being worked out.</summary>
internal sealed class FinishedGame(GameReview game, Guid userId)
{
    public GameReview Game => game;
    public Guid UserId => userId;
    public PlayerReview Me { get; } = game.Players.First(p => p.Id == userId);
    public bool Won => game.Winner == userId;
    public DateTime On => game.FinishedOn!.Value;
    public TourDeck? Tour { get; } = GrandTour.For(game.TileSet);

    /// <summary>The deck's name, as the reasons show it.</summary>
    public string Deck => Tour?.Name ?? game.TileSet.ToString();
}

/// <summary>One category of achievements: it sees each finished game in the order they ended, then reports progress.</summary>
internal abstract class AchievementRule
{
    public abstract void See(FinishedGame game, AchievementBook book);

    public virtual void Track(AchievementBook book)
    {
    }
}
