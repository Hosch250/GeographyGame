namespace GeographyGame.Client.Home.Tours.Level;

/// <summary>A group of decks on a level: the cloud's centre, width and height (it starts at `CloudTop`), and each deck's spot.</summary>
public sealed record CloudLayout(string Title, IReadOnlyList<TourNode> Decks, double Cx, double W, double H, IReadOnlyList<(double X, double Y)> Points);

/// <summary>Where everything on a level sits: the top deck's centre, the clouds, and the stage's height.</summary>
public sealed record LevelPlan(double ParentX, IReadOnlyList<CloudLayout> Clouds, double Height);

public static class LevelLayout {
  public const int TopY = 58;
  public const int CloudTop = 196;

  /// <summary>The step between nodes in a cloud, and between its rows.</summary>
  private const int StepX = 100;
  private const int StepY = 124;

  /// <summary>The first row sits well inside the cloud, badges included.</summary>
  private const int FirstRow = 86;

  /// <summary>Space between clouds, and the stage's margin.</summary>
  private const int Gap = 24;
  private const int Margin = 18;
  private const int MinCloud = StepX + 34;

  /// <summary>`opens` says whether a deck has decks inside, which leaves room under its row for its summary.</summary>
  public static LevelPlan LayoutLevel(IReadOnlyList<(string title, IReadOnlyList<TourNode> decks)> groups, double width, Func<string, bool> opens) {
    var stage = Math.Max(520, width - 2 * Margin);
    var widths = CloudWidths(groups, stage);
    double left = Margin;
    var clouds = new List<CloudLayout>();
    foreach (var (i, group) in groups.Index()) {
      clouds.Add(LayoutCloud(group.title, group.decks, left, widths[i], opens));
      left += widths[i] + Gap;
    }
    var height = clouds.Select(cloud => CloudTop + cloud.H + 20).DefaultIfEmpty(0).Max();
    return new(Margin + stage / 2, clouds, height);
  }

  private static CloudLayout LayoutCloud(string title, IReadOnlyList<TourNode> decks, double left, double width, Func<string, bool> opens) {
    var (points, rows, used) = CloudPoints(decks.Count, width);
    var center = left + width / 2;
    // the cloud ends just under the last row
    var height = FirstRow + (rows - 1) * StepY + (decks.Any(d => opens(d.Id)) ? 98 : 72);
    return new(title, decks, center, Math.Min(width, used + (rows > 1 ? StepX / 2 : 0)), height,
      points.Select(p => (center + p.X, CloudTop + FirstRow + p.Y)).ToList());
  }

  /// <summary>Node offsets from a cloud's centre: rows alternate full and one short, so the short ones sit in the gaps.</summary>
  private static (List<(double X, double Y)> points, int rows, double used) CloudPoints(int count, double width) {
    var perRow = Math.Max(1, Num.Floor((width - 30) / StepX));
    List<(double, double)> points = [];
    var row = 0;
    for (; points.Count < count; row++) {
      var inRow = Math.Min(row % 2 == 1 ? Math.Max(1, perRow - 1) : perRow, count - points.Count);
      for (var column = 0; column < inRow; column++) {
        // a small fixed jitter, so it reads as a cloud rather than a grid
        var i = points.Count;
        var (jitterX, jitterY) = ((i * 53 % 5 - 2) * 4, (i * 37 % 3 - 1) * 9);
        points.Add(((column - (inRow - 1) / 2.0) * StepX + jitterX, row * StepY + jitterY));
      }
    }
    return (points, row, Math.Min(perRow, count) * StepX + 34);
  }

  /// <summary>One cloud takes the stage; with more, the smaller ones get what they need (at most 40% each) and the first the rest.</summary>
  private static IReadOnlyList<double> CloudWidths(IReadOnlyList<(string title, IReadOnlyList<TourNode> decks)> groups, double stage) {
    if (groups.Count < 2) return groups.Select(_ => stage).ToList();
    var share = groups.Skip(1).Select(g => Math.Min(stage * 0.4, Math.Max(MinCloud, Math.Ceiling(Math.Sqrt(g.decks.Count * 1.6)) * StepX + 34))).ToList();
    var gaps = Gap * share.Count;
    var first = Math.Max(MinCloud, stage - share.Sum() - gaps);
    return [first, .. share.Select(s => first == MinCloud ? (stage - first - gaps) / share.Count : s)];
  }
}
