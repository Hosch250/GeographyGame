namespace GeographyGame.Client.Details;

public static class FactFormat {
  public static readonly IReadOnlyList<string> Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  public static string FmtNumber(double n) => n.Grouped();

  public static string FmtMoney(double n) {
    if (n >= 1e12) return $"US${(n / 1e12).ToFixed(2)} trillion";
    if (n >= 1e9) return $"US${((n / 1e9).ToFixed(n >= 1e10 ? 1 : 2))} billion";
    return $"US${Num.Round(n / 1e6).Grouped()} million";
  }

  public static string FmtTemp(double v) => $"{(v < 0 ? "−" : "")}{Math.Abs(v).ToFixed(1)} °C";

  public static string FmtMm(double v) => $"{Num.Round(v).Grouped()} mm";

  /// <summary>"2026-12-15" → "15 Dec 2026".</summary>
  public static string FmtDate(string iso) {
    return DateOnly.TryParseExact(iso, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var date) ? $"{date.Day} {Months[date.Month - 1]} {date.Year}" : iso;
  }

  /// <summary>A figure is "dated" when it describes a year more than five years before now.</summary>
  public static bool IsDated(int? year) => year is not null && DateTimeOffset.Now.Year - year.Value > 5;

  public static string FmtDecimal(double n, int digits) => n.Grouped(maxDigits: digits);

  /// <summary>1 → "1st", 22 → "22nd", 13 → "13th".</summary>
  public static string Ordinal(int n) {
    var teen = n % 100 >= 11 && n % 100 <= 13;
    return $"{n}{(teen ? "th" : (n % 10) switch { 1 => "st", 2 => "nd", 3 => "rd", _ => "th" })}";
  }

  /// <summary>Whole square kilometres, or two decimals for the smallest places (Vatican City, 0.44).</summary>
  public static string FmtArea(double v) => $"{(FmtDecimal(v, v < 10 ? 2 : 0))} sq km";

  public static string FmtDensity(double v) => $"{(FmtDecimal(v, v < 10 ? 1 : 0))} people per sq km";

  public static string FmtMetres(double v) => $"{(v < 0 ? "−" : "")}{FmtDecimal(Math.Abs(v), 1)} m";

  public static string FmtDollars(double v) => $"US${FmtDecimal(v, 0)}";

  public static string FmtPercent(double v) => $"{FmtDecimal(v, 1)}%";

  public static string FmtYears(double v) => $"{FmtDecimal(v, 1)} years";
}
