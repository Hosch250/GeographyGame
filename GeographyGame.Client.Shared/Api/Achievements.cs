namespace GeographyGame.Client.Api;

/// <summary>
/// An achievement earned in a game (AchievementEndpoints.cs). Home turf tiers are earned once for each deck and carry
/// it as `Deck`; `Why` says what in the game earned it, or is null when the rule says it all.
/// </summary>
public sealed record AchievementEarned(string Id, string GameId, DateTimeOffset On, string? Why, int? Deck);

/// <summary>How far along an achievement not earned yet is. `Deck` is a tier's current run; `Done` the parts done.</summary>
public sealed record AchievementProgress(string Id, int Have, int Need, int? Deck, IReadOnlyList<string>? Done);

/// <summary>A deck where one day can start and end with an achievement's places.</summary>
public sealed record DawnToDusk(int TileSet, string Morning, string Evening);

/// <summary>Where the trip achievements can be earned, from the deck data.</summary>
public sealed record AchievementHints(IReadOnlyList<int> EarlyBird, IReadOnlyList<int> NightOwl, IReadOnlyList<DawnToDusk> DawnToDusk);

public sealed record PlayerAchievements(IReadOnlyList<AchievementEarned> Earned, IReadOnlyList<AchievementProgress> Progress, AchievementHints Hints);

/// <summary>What one game earned the player, and the achievement they're closest to next.</summary>
public sealed record GameAchievements(IReadOnlyList<AchievementEarned> Earned, AchievementProgress? Nearly) {
  public static Task<GameAchievements> Get(string gameId) => Http.Request<GameAchievements>(HttpMethod.Get, $"api/games/{gameId}/achievements");
}
