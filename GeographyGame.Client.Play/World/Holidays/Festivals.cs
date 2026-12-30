namespace GeographyGame.Client.World.Holidays;

/// <summary>
/// A festival: its date in a year and a place, or null when it doesn't fall in that year. `Names` gives a place's own
/// name for it ("Tết" for Vietnam's Lunar New Year).
/// </summary>
public sealed record Festival(string Name, string Color, Func<int, string, Day?> At, Dictionary<string, string>? Names = null) {
  public string NameIn(string place) => Names?.GetValueOrDefault(place) ?? Name;
}

/// <summary>
/// The festivals the Holidays map mode colours: each place's two biggest, worked out for any year. Colours come in
/// families, so faiths and regions read as blocks: Christian blues and purples, Islamic greens, Hindu oranges, Buddhist
/// yellows, East Asian reds.
/// </summary>
public static class Festivals {
  /// <summary>In place of one of <see cref="PicksOf"/>'s two: the place's national day is as big as a festival.</summary>
  public const string National = "national";

  public static readonly IReadOnlyDictionary<string, Festival> All = new Dictionary<string, Festival> {
    ["christmas"] = new("Christmas", "#3b82f6", Fixed(11, 25)),
    ["christmasJan"] = new("Orthodox Christmas", "#93c5fd", (_, place) => (0, place == "ARM" ? 6 : 7), new() { ["ARM"] = "Armenian Christmas" }),
    ["easter"] = new("Easter", "#a855f7", (y, _) => HolidayDates.FromEaster(y, 0), new() { ["ESP"] = "Holy Week (Semana Santa)", ["PHL"] = "Holy Week" }),
    ["orthEaster"] = new("Orthodox Easter", "#e9d5ff", (y, _) => HolidayDates.FromEaster(y, 0, orthodox: true)),
    ["eidFitr"] = new("Eid al-Fitr", "#22c55e", (y, _) => Calendars.FromIslamic(y, 10, 1), new() { ["IDN"] = "Eid al-Fitr (Lebaran)", ["MYS"] = "Hari Raya Aidilfitri", ["TUR"] = "Ramazan Bayramı (Eid al-Fitr)" }),
    ["eidAdha"] = new("Eid al-Adha", "#0d9488", (y, _) => Calendars.FromIslamic(y, 12, 10), new() { ["TUR"] = "Kurban Bayramı (Eid al-Adha)" }),
    ["ashura"] = new("Ashura", "#65a30d", (y, _) => Calendars.FromIslamic(y, 1, 10)),
    ["diwali"] = new("Diwali", "#f97316", (y, _) => HolidayDates.Diwali(y), new() { ["NPL"] = "Tihar (Diwali)" }),
    ["holi"] = new("Holi", "#ec4899", (y, _) => HolidayDates.Holi(y)),
    ["dashain"] = new("Dashain", "#fbbf24", (y, _) => HolidayDates.Dashain(y)),
    ["vesak"] = new("Vesak", "#fde047", (y, _) => HolidayDates.Vesak(y), new() { ["THA"] = "Visakha Bucha (Vesak)", ["LAO"] = "Boun Visakha Bousa (Vesak)" }),
    ["solarNY"] = new("Songkran and the solar new year", "#facc15", (_, place) => (3, place is "THA" or "MMR" ? 13 : 14), new() { ["THA"] = "Songkran", ["LAO"] = "Pi Mai Lao", ["KHM"] = "Khmer New Year", ["MMR"] = "Thingyan", ["LKA"] = "Sinhala and Tamil New Year" }),
    ["pchumBen"] = new("Pchum Ben", "#ca8a04", (y, _) => HolidayDates.PchumBen(y)),
    ["thadingyut"] = new("Thadingyut", "#eab308", (y, _) => HolidayDates.Thadingyut(y)),
    ["lunarNY"] = new("Lunar New Year", "#ef4444", (y, _) => HolidayDates.LunarNewYear(y), new() { ["CHN"] = "Spring Festival (Chinese New Year)", ["TWN"] = "Lunar New Year", ["HKG"] = "Lunar New Year", ["MAC"] = "Lunar New Year", ["VNM"] = "Tết", ["KOR"] = "Seollal", ["MNG"] = "Tsagaan Sar", ["BTN"] = "Losar", ["SGP"] = "Chinese New Year", ["MYS"] = "Chinese New Year" }),
    ["midAutumn"] = new("Mid-Autumn Festival", "#fb7185", (y, _) => HolidayDates.MidAutumn(y), new() { ["KOR"] = "Chuseok" }),
    ["nowruz"] = new("Nowruz", "#a3e635", (y, _) => Calendars.FromPersian(y, 1, 1), new() { ["KAZ"] = "Nauryz", ["UZB"] = "Navruz", ["TJK"] = "Navruz", ["AZE"] = "Novruz" }),
    ["passover"] = new("Passover", "#38bdf8", (y, _) => Calendars.FromHebrew(y, 1, 15)),
    ["roshHashanah"] = new("Rosh Hashanah", "#0ea5e9", (y, _) => Calendars.FromHebrew(y, 7, 1)),
    ["meskel"] = new("Meskel", "#f59e0b", (y, _) => Calendars.FromEthiopian(y, 1, 17)),
    ["timkat"] = new("Timkat", "#c4b5fd", (y, _) => Calendars.FromEthiopian(y, 5, 11)),
    ["enkutatash"] = new("Ethiopian New Year (Enkutatash)", "#bef264", (y, _) => Calendars.FromEthiopian(y, 1, 1)),
    ["carnival"] = new("Carnival", "#f0abfc", (y, _) => HolidayDates.FromEaster(y, -47)),
    ["dayOfDead"] = new("Day of the Dead", "#c026d3", Fixed(10, 2)),
    ["thanksgiving"] = new("Thanksgiving", "#b45309", (y, place) => place == "CAN" ? HolidayDates.NthWeekday(y, 9, 1, 2) : HolidayDates.NthWeekday(y, 10, 4, 4)),
    ["newYear"] = new("New Year", "#94a3b8", Fixed(0, 1), new() { ["JPN"] = "Shōgatsu (New Year)" }),
    ["victory"] = new("Victory Day", "#9f1239", Fixed(4, 9)),
    ["midsummer"] = new("Midsummer", "#67e8f9", (y, _) => HolidayDates.WeekdayFrom(y, 5, 19, 5)),
    ["kingsDay"] = new("King's Day", "#fb923c", (y, _) => (3, new DateTime(y, 4, 27).DayOfWeek == DayOfWeek.Sunday ? 26 : 27)),
    ["stPatrick"] = new("St Patrick's Day", "#5eead4", Fixed(2, 17)),
    ["bastille"] = new("Bastille Day", "#60a5fa", Fixed(6, 14)),
    ["obon"] = new("Obon", "#fda4af", Fixed(7, 13)),
    ["dayOfSun"] = new("Day of the Sun", "#be123c", Fixed(3, 15)),
    ["naadam"] = new("Naadam", "#2dd4bf", Fixed(6, 11)),
  };

  /// <summary>Places with the same two. A place not listed has Christmas and Easter.</summary>
  private static readonly IReadOnlyList<(string Places, string First, string Second)> Picks = [
    ("AFG ARE BHR BGD BRN COM DJI DZA EGY ESH GMB GIN IDN IRQ JOR KWT LBY MAR MDV MLI MRT NER OMN PAK PSE QAT SAU SDN SEN SOM SYR TCD TUN TUR YEM BFA SLE", "eidFitr", "eidAdha"),
    ("GRC CYP ROU BGR MKD MDA UKR", "christmas", "orthEaster"),
    ("SRB MNE GEO BLR ARM", "christmasJan", "orthEaster"),
    ("AZE KAZ KGZ TJK TKM UZB", "nowruz", "national"),
    ("HKG MAC TWN KOR", "lunarNY", "midAutumn"),
    ("GUY SUR FJI", "christmas", "diwali"),
    ("SWE FIN", "christmas", "midsummer"),
    ("NGA TZA LBN BIH", "eidFitr", "christmas"),
    ("ALB XKX", "eidFitr", "national"),
    ("CHN VNM SGP BTN", "lunarNY", "national"),
    ("MYS", "eidFitr", "lunarNY"),
    ("PRK", "dayOfSun", "national"),
    ("JPN", "newYear", "obon"),
    ("MNG", "lunarNY", "naadam"),
    ("IND", "diwali", "holi"),
    ("NPL", "dashain", "diwali"),
    ("MUS", "diwali", "christmas"),
    ("LKA", "vesak", "solarNY"),
    ("THA", "solarNY", "vesak"),
    ("LAO", "solarNY", "vesak"),
    ("KHM", "solarNY", "pchumBen"),
    ("MMR", "solarNY", "thadingyut"),
    ("IRN", "nowruz", "ashura"),
    ("ISR", "passover", "roshHashanah"),
    ("ETH", "meskel", "timkat"),
    ("ERI", "national", "meskel"),
    ("USA", "thanksgiving", "christmas"),
    ("CAN", "christmas", "thanksgiving"),
    ("MEX", "christmas", "dayOfDead"),
    ("BRA", "carnival", "christmas"),
    ("TTO", "carnival", "christmas"),
    ("NLD", "kingsDay", "christmas"),
    ("IRL", "stPatrick", "christmas"),
    ("FRA", "bastille", "christmas"),
    ("NOR", "christmas", "national"),
    ("RUS", "newYear", "victory"),
    ("CUB", "national", "christmas"),
    ("AUS", "christmas", "national"),
  ];

  private static readonly Dictionary<string, (string, string)> PicksByPlace =
    Picks.SelectMany(pick => pick.Places.Split(' ').Select(place => (place, pick))).ToDictionary(x => x.place, x => (x.pick.First, x.pick.Second));

  /// <summary>A place's two biggest.</summary>
  public static (string First, string Second) PicksOf(string place) => PicksByPlace.TryGetValue(place, out var picks) ? picks : ("christmas", "easter");

  private static Func<int, string, Day?> Fixed(int month, int day) => (_, _) => (month, day);
}
