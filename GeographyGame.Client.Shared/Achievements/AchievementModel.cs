namespace GeographyGame.Client.Achievements;

/// <summary>One achievement with the player's state: when it was earned, or how far along it is.</summary>
public sealed record AchievementItem {
  public required AchievementDef Def { get; init; }
  /// <summary>When it was first earned.</summary>
  public AchievementEarned? Earned { get; init; }
  public AchievementProgress? Progress { get; init; }
  /// <summary>Achievements earned once for each deck: each deck it was earned for, newest first.</summary>
  public required IReadOnlyList<AchievementEarned> Decks { get; init; }
}

public static class AchievementModel {
  public static string DeckLabel(int tileSet) => Destinations.GameRegionFor(tileSet).Name;

  public static IReadOnlyList<AchievementItem> AchievementItems(PlayerAchievements achievements) {
    return AchievementCatalog.All.Select(def => {
      var mine = achievements.Earned.Where(e => e.Id == def.Id).ToList();
      return new AchievementItem {
        Def = def,
        Earned = mine.FirstOrDefault(),
        Progress = achievements.Progress.FirstOrDefault(p => p.Id == def.Id),
        Decks = def.Need is not (null or 0) || def.PerDeck == true ? Enumerable.Reverse(mine).ToList() : [],
      };
    }).ToList();
  }

  /// <summary>How many achievements are earned; one earned on several decks counts once.</summary>
  public static int EarnedCount(PlayerAchievements achievements) => achievements.Earned.Select(e => e.Id).Distinct().Count();

  /// <summary>What to go for next: the ones not earned yet, those closest to done first. Leaves out the secrets.</summary>
  public static IReadOnlyList<AchievementItem> Closest(IReadOnlyList<AchievementItem> items, int count) =>
    items.Where(i => i.Earned is null && i.Def.Secret != true)
      .OrderByDescending(i => i.Progress is { Need: > 0 } p ? (double)p.Have / p.Need : 0)
      .Take(count)
      .ToList();

  /// <summary>The highest Home turf tier earned on a deck, for its passport stamp.</summary>
  public static AchievementDef? TierOn(PlayerAchievements achievements, int tileSet) {
    return AchievementCatalog.Tiers.Reverse().FirstOrDefault(t => achievements.Earned.Any(e => e.Id == t.Id && e.Deck == tileSet));
  }

  public static string FormatDay(DateTimeOffset date) => Locale.DayMonthYear(date);

  /// <summary>An earned achievement's title: one earned for each deck names it, as in "Local · Cape Town".</summary>
  public static string EarnedTitle(AchievementDef def, AchievementEarned e) => (def.Need is not (null or 0) || def.PerDeck == true) && e.Deck is not null ? $"{def.Name} · {DeckLabel(e.Deck.Value)}" : def.Name;

  /// <summary>One line on how far along an achievement is, as in "Native: Peru, 5 of 10 in a row".</summary>
  public static string ProgressText(AchievementDef def, AchievementProgress p) {
    if (def.Need is not (null or 0) && p.Deck is not null) return $"{def.Name}: {DeckLabel(p.Deck.Value)}, {p.Have} of {p.Need} in a row";
    return $"{def.Name}: {p.Have} of {p.Need}";
  }
}
