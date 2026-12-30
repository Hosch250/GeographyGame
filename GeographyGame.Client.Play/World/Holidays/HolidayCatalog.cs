namespace GeographyGame.Client.World.Holidays;

/// <summary>A national day as the Factbook gives it: month 0–11, and the day unless it moves.</summary>
public sealed record NationalDay {
  public required string N { get; init; }
  public required int M { get; init; }
  public int? D { get; init; }
}

/// <summary>One of a place's holidays this year: its key, name and colour, its month (0–11), and its day unless it moves.</summary>
public sealed record PlaceHoliday(string K, string Name, string Color, int M, int? D) {
  public string Date => D is { } day ? $"{day} {ClimateFills.Months[M]}" : $"a {ClimateFills.Months[M]} date that moves";
}

/// <summary>Each place's holidays: its two biggest festivals and its national day.</summary>
public static class HolidayCatalog {
  /// <summary>The fill of a place with none this month.</summary>
  public const string HolidayOff = "#3b4c66";

  /// <summary>The national day, from the Factbook (see tools/atlas-map/build-data.mjs): light, so the festivals stand out.</summary>
  private const string NationalColor = "#e5e7eb";

  /// <summary>Places whose Factbook national day few would know, and the holiday shown in its place.</summary>
  private static readonly Dictionary<string, string> InsteadOfNational = new() { ["ETH"] = "enkutatash" };

  /// <summary>Places nobody lives in, or only a base: no holidays.</summary>
  private static readonly HashSet<string> NoHolidays = [.. "ATC ATF BRI BRT CLP CSI HMD IOT PGA SCR SGS UMI USG".Split(' ')];

  /// <summary>A place's two biggest holidays and its national day in a year, in date order.</summary>
  public static IReadOnlyList<PlaceHoliday> PlaceHolidays(string code, int year, IReadOnlyList<NationalDay>? national) {
    if (NoHolidays.Contains(code)) return [];
    var (first, second) = Festivals.PicksOf(code);
    var instead = InsteadOfNational.GetValueOrDefault(code);
    var holidays = new[] { first, second, instead }.Select(key => HolidayOf(key, code, year)).OfType<PlaceHoliday>().ToList();
    // France's national day is Bastille Day, already picked
    if (instead is null && national?.At(0) is { } day && !holidays.Any(h => h.M == day.M && h.D == day.D)) {
      holidays.Add(new(Festivals.National, NationalName(day.N), NationalColor, day.M, day.D));
    }
    return holidays.OrderBy(h => h.M).ThenBy(h => h.D ?? 0).ToList();
  }

  /// <summary>The holiday the map shows in place of a place's national day this year, as the Guidebook mentions it, or null.</summary>
  public static PlaceHoliday? NationalDaySwap(string code, int year) => HolidayOf(InsteadOfNational.GetValueOrDefault(code), code, year);

  /// <summary>A place's holidays that fall in a month.</summary>
  public static IReadOnlyList<PlaceHoliday> HolidaysIn(IReadOnlyList<PlaceHoliday>? holidays, int month) => holidays?.Where(h => h.M == month).ToList() ?? [];

  /// <summary>How many of these places have each holiday in a month, most first: the key's rows.</summary>
  public static IReadOnlyList<(string Key, string Name, string Color, int Count)> HolidayCounts(IEnumerable<AtlasPlace> places, int month) =>
    places.SelectMany(place => HolidaysIn(place.Holidays, month)).CountBy(h => h.K).OrderByDescending(count => count.Value)
      .Select(count => Festivals.All.GetValueOrDefault(count.Key) is { } festival ? (count.Key, festival.Name, festival.Color, count.Value) : (count.Key, "National day", NationalColor, count.Value))
      .ToList();

  private static PlaceHoliday? HolidayOf(string? key, string code, int year) =>
    key is not null && Festivals.All.GetValueOrDefault(key) is { } festival && festival.At(year, code) is var (month, day)
      ? new(key, festival.NameIn(code), festival.Color, month, day)
      : null;

  /// <summary>The Factbook's own names, made the ones English speakers use.</summary>
  private static string NationalName(string name) => name == "Fête de la Fédération" ? "Bastille Day" : Regex.Replace(name, @"\s*\([^)]*\)?", "").Trim();
}
