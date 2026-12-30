namespace GeographyGame.Client.Play.Goals;

/// <summary>The goal tiles to light up while a goal card is hovered or tapped: its counting codes, or none.</summary>
public sealed record GoalHover(IReadOnlyList<string> Isos, string? Color, Action<IReadOnlyList<string>, string?> Set);

public sealed partial class GoalHoverContext : Context<GoalHover> {
  public static GoalHover Default => new([], null, (_, _) => { });
}

/// <summary>How a goal's progress is drawn.</summary>
public enum ProgressShape { Pips, Bar, Check }

public static class GoalText {
  /// <summary>Each family's colour. Every card also shows the family's name and an icon, so colour is never the only cue.</summary>
  public static readonly IReadOnlyDictionary<GoalFamily, string> FamilyColor = new Dictionary<GoalFamily, string> {
    [GoalFamily.People] = "#ff7a6b",
    [GoalFamily.Trade] = "#e9a23b",
    [GoalFamily.Land] = "#5cbf7a",
    [GoalFamily.Climate] = "#5aa9e6",
    [GoalFamily.Holidays] = "#f687b3",
    [GoalFamily.History] = "#c49464",
    [GoalFamily.Language] = "#a78bfa",
    [GoalFamily.Transport] = "#2dd4bf",
  };

  /// <summary>One to three dots from the tuned rate: over 45% of random winning routes meet it, 25–45%, or under 25%.</summary>
  public static int Difficulty(double rate) => (rate > 45 ? 1 : rate >= 25 ? 2 : 3);

  public static readonly IReadOnlyList<string> DifficultyText = ["", "Easier", "Medium", "Harder"];

  public static ProgressShape ShapeOf(GoalProgress p) {
    if (p.Need <= 0) return ProgressShape.Check;
    return Num.IsInteger(p.Need) && Num.IsInteger(p.Have) && p.Need <= 10 ? ProgressShape.Pips : ProgressShape.Bar;
  }

  public static string Compact(double n) {
    var abs = Math.Abs(n);
    if (abs >= 1e12) return $"{(n / 1e12).Grouped(maxDigits: 1)} trillion";
    if (abs >= 1e9) return $"{(n / 1e9).Grouped(maxDigits: 1)}bn";
    if (abs >= 1e6) return $"{(n / 1e6).Grouped(maxDigits: 1)}M";
    return n.Grouped(maxDigits: 1);
  }

  /// <summary>The progress in words, as screen readers hear it: "2 of 3", "212M of 300M", "met".</summary>
  public static string ProgressText(GoalProgress p) {
    if (ShapeOf(p) == ProgressShape.Check) return p.Met ? "met" : "not met";
    return $"{Compact(p.Have)} of {Compact(p.Need)}";
  }

  /// <summary>The places (or transport tiles) that count, by name.</summary>
  public static IReadOnlyList<string> CountingNames(Game game, GoalProgress? p) => (p?.Counting ?? []).Select(iso => GameGeo.GamePlaceName(game, iso)).ToList();

  /// <summary>"Trade → Exports" as the Guidebook's breadcrumb.</summary>
  public static string LookInText(Goal goal) => goal.LookIn.Replace("→", "›");

  public static GoalHover UseGoalHover() => GoalHoverContext.Use();
}
