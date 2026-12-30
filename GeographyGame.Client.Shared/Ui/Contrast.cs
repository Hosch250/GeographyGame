namespace GeographyGame.Client.Ui;

/// <summary>WCAG 2 contrast for "#rgb" and "#rrggbb" colours, and a way to darken one until text on it can be read.</summary>
public static partial class Contrast {
  /// <summary>White and the cream paper: the light text that sits on bands, tabs and buttons.</summary>
  private static readonly string[] Light = ["#ffffff", "#fbf6ea"];

  [GeneratedRegex("^#([0-9a-f]{3}|[0-9a-f]{6})$", RegexOptions.IgnoreCase)]
  private static partial Regex Hex { get; }

  /// <summary>The contrast ratio of two colours, 1 to 21; 1 when either can't be read.</summary>
  public static double Between(string a, string b) {
    if (Channels(a) is not { } first || Channels(b) is not { } second) return 1;
    var (x, y) = (Luminance(first), Luminance(second));
    return (Math.Max(x, y) + 0.05) / (Math.Min(x, y) + 0.05);
  }

  /// <summary>The colour, darkened just enough for light text on it to be read. Anything but a hex colour comes back as it is.</summary>
  public static string? TextSafe(string? color) {
    if (color is null || Channels(color) is not { } c || Passes(color)) return color;
    for (var k = 0.97; k > 0; k -= 0.03) {
      var darker = $"#{Num.Round(c.r * k):x2}{Num.Round(c.g * k):x2}{Num.Round(c.b * k):x2}";
      if (Passes(darker)) return darker;
    }
    return "#000000";
  }

  private static bool Passes(string color) => Light.All(light => Between(color, light) >= 4.5);

  private static (int r, int g, int b)? Channels(string color) {
    var match = Hex.Match(color.Trim());
    if (!match.Success) return null;
    var digits = match.Groups[1].Value;
    if (digits.Length == 3) digits = string.Concat(digits.Select(d => $"{d}{d}"));
    int Channel(int at) => int.Parse(digits.AsSpan(at, 2), NumberStyles.HexNumber, CultureInfo.InvariantCulture);
    return (Channel(0), Channel(2), Channel(4));
  }

  private static double Luminance((int r, int g, int b) c) {
    static double Linear(int channel) {
      var s = channel / 255.0;
      return s <= 0.03928 ? s / 12.92 : Math.Pow((s + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * Linear(c.r) + 0.7152 * Linear(c.g) + 0.0722 * Linear(c.b);
  }
}
