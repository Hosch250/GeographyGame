namespace GeographyGame.Client.Support;

/// <summary>Numbers as the maps and texts need them. Text for the page's markup never depends on the player's language.</summary>
public static class Num {
  /// <summary>Halves go up, also below zero, unlike <see cref="Math.Round(double)"/>.</summary>
  public static int Round(double value) => (int)Math.Floor(value + 0.5);

  public static int Floor(double value) => (int)Math.Floor(value);

  public static int Ceil(double value) => (int)Math.Ceiling(value);

  public static double Hypot(double x, double y) => Math.Sqrt(x * x + y * y);

  public static bool IsInteger(double value) => value == Math.Floor(value);

  public static string ToFixed(this double value, int digits) => value.ToString("F" + digits, CultureInfo.InvariantCulture);

  /// <summary>With commas between thousands: "1,234.5".</summary>
  public static string Grouped(this double value, int maxDigits = 0) =>
    value.ToString("#,##0" + (maxDigits > 0 ? "." + new string('#', maxDigits) : ""), CultureInfo.InvariantCulture);

  public static string Grouped(this int value) => ((double)value).Grouped();
}
