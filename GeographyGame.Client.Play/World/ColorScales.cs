namespace GeographyGame.Client.World;

/// <summary>Colours along a scale of numbers, on the map and in the keys' bars.</summary>
public static class ColorScales {
  public static string At(IReadOnlyList<ColorStop> stops, double value) {
    if (value <= stops[0].At) return stops[0].Color;
    var next = stops.FindIndex(stop => value <= stop.At);
    if (next < 0) return stops[^1].Color;
    var (from, to) = (stops[next - 1], stops[next]);
    var share = (value - from.At) / (to.At - from.At);
    var mixed = Hex(from.Color).Zip(Hex(to.Color), (a, b) => Num.Round(a + (b - a) * share));
    return $"rgb({string.Join(",", mixed)})";
  }

  /// <summary>CSS gradient for a legend bar; with <paramref name="log"/>, stops are placed by their log position.</summary>
  public static string Gradient(IReadOnlyList<ColorStop> stops, bool log = false) =>
    $"linear-gradient(90deg, {string.Join(", ", stops.Select(stop => $"{stop.Color} {Share(stops, stop.At, log).ToFixed(1)}%"))})";

  /// <summary>Where a value sits along a legend bar, 0–100.</summary>
  public static double BarPosition(IReadOnlyList<ColorStop> stops, double value, bool log = false) => Math.Clamp(Share(stops, value, log), 0, 100);

  private static double Share(IReadOnlyList<ColorStop> stops, double value, bool log) {
    double Position(double v) => log ? Math.Log(Math.Max(v, 1)) : v;
    var (first, last) = (Position(stops[0].At), Position(stops[^1].At));
    return (Position(value) - first) / (last - first) * 100;
  }

  private static int[] Hex(string color) => [Convert.ToInt32(color[1..3], 16), Convert.ToInt32(color[3..5], 16), Convert.ToInt32(color[5..7], 16)];
}
