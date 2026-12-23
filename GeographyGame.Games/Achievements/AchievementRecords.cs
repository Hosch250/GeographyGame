namespace GeographyGame.Games.Achievements;

/// <summary>
/// An achievement earned in one game. Home turf tiers (Local, Resident, Native) and Off the beaten track are earned
/// once for each deck, so they carry the <paramref name="Deck"/>; every other achievement is earned once.
/// </summary>
/// <param name="Why">What in the game earned it, such as "Germany has 9 borders", or null when the rule says it all.</param>
public sealed record AchievementEarned(string Id, Guid GameId, DateTime On, string? Why, TileSet? Deck = null);

/// <summary>How far along an achievement not earned yet is.</summary>
/// <param name="Deck">Home turf tiers: the deck of the current run.</param>
/// <param name="Done">What's done of an achievement made of parts: the templates won with, or the trails won.</param>
public sealed record AchievementProgress(string Id, int Have, int Need, TileSet? Deck = null, string[]? Done = null);
