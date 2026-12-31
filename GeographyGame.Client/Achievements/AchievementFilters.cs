namespace GeographyGame.Client.Achievements;

/// <summary>A choice of achievements to list.</summary>
public sealed record AchievementFilter(string Name, string Color, Func<AchievementItem, bool> Shows);

public static class AchievementFilters {
  private const string Plain = "#6b7a90";

  public static readonly IReadOnlyList<AchievementFilter> All = [
    new("All", Plain, _ => true),
    new("Earned", Plain, i => i.Earned is not null),
    new("Not yet", Plain, i => i.Earned is null),
    .. AchievementCatalog.Categories.Select(c => new AchievementFilter(c.Name, c.Color, i => i.Def.Cat == c.Id)),
  ];

  public static readonly IReadOnlyList<FilterChip> Chips = All.Select(f => new FilterChip(f.Name, f.Color)).ToList();
}
