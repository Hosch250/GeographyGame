namespace GeographyGame.Client.World;

/// <summary>1991–2020 monthly normals, January first: °C and mm. `Z` is a key of <see cref="ClimateFills.Zones"/>.</summary>
public sealed record PlaceClimate {
  public required IReadOnlyList<double> T { get; init; }
  public required IReadOnlyList<double> R { get; init; }
  public required string Z { get; init; }

  public double YearRain => R.Sum();
}

public sealed record ClimateZone(string Name, string Color, string Why);

/// <summary>
/// The climate fills: a month's temperature and rain, and the climate zone. The holidays are in Holidays/.
/// The numbers come from wwwroot/atlas/decks.json, which tools/atlas-map/build-data.mjs builds from the country facts.
/// </summary>
public static class ClimateFills {
  public const string NoData = "#4a5568";

  public static readonly IReadOnlyList<string> Months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  /// <summary>Köppen main groups, split a little further, wettest and hottest first.</summary>
  public static readonly IReadOnlyDictionary<string, ClimateZone> Zones = new Dictionary<string, ClimateZone> {
    ["rainforest"] = new("Tropical rainforest", "#1f7a4d", "Hot all year and wet every month"),
    ["savanna"] = new("Tropical wet and dry", "#9bbd4a", "Hot all year with a long dry season"),
    ["desert"] = new("Desert", "#e6c47a", "Less than half the rain plants would need"),
    ["semiarid"] = new("Semi-arid", "#c9a05a", "Dry grassland and scrub"),
    ["med"] = new("Mediterranean", "#d9824a", "Dry summers, mild wet winters"),
    ["subtropical"] = new("Humid subtropical", "#5fa38a", "Hot summers, mild winters, rain all year"),
    ["oceanic"] = new("Oceanic", "#6f97c7", "Mild and damp, no harsh season"),
    ["continental"] = new("Continental", "#8b7cc4", "Warm summers, winters below freezing"),
    ["subarctic"] = new("Subarctic", "#5b6aa8", "Short summers, long hard winters"),
    ["polar"] = new("Polar", "#f1f4f7", "No month warmer than 10 °C"),
  };

  /// <summary>Cold blues through pale near 10 °C to hot reds.</summary>
  public static readonly IReadOnlyList<ColorStop> TempStops = [
    (-30, "#2a2f7a"),
    (-15, "#3f63b8"),
    (0, "#7fb2e0"),
    (10, "#dcecd0"),
    (18, "#f3d98a"),
    (25, "#ee9a4d"),
    (30, "#d1502f"),
    (36, "#8a1c22"),
  ];

  /// <summary>Rain in one month, for a log scale: sand to deep blue.</summary>
  public static readonly IReadOnlyList<ColorStop> MonthRainStops = [
    (4, "#efe0b4"),
    (20, "#d9c27c"),
    (50, "#9cc27a"),
    (100, "#4fa38a"),
    (170, "#2f7aa8"),
    (300, "#253f8a"),
  ];

  private static readonly IReadOnlyList<ColorStop> MonthRainLog = MonthRainStops.Select(stop => (Math.Log(stop.At), stop.Color)).ToList();

  /// <summary>The modes that show one month at a time, picked with the month slider.</summary>
  public static bool IsMonthlyMode(FillMode mode) => mode is FillMode.Temperature or FillMode.Rain or FillMode.Holiday;

  /// <summary>Fill modes drawn as flat colours from the climate, holiday and height data, which always show their key.</summary>
  public static bool IsFlatMode(FillMode mode) => IsMonthlyMode(mode) || mode is FillMode.Zone or FillMode.Altitude;

  public static string TempColor(double celsius) => ColorScales.At(TempStops, celsius);

  public static string MonthRainColor(double mm) => ColorScales.At(MonthRainLog, Math.Log(Math.Max(mm, 1)));
}
