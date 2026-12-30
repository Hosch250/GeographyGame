namespace GeographyGame.Client.World.Holidays;

/// <summary>
/// Dates of the moving holidays in a given year, all worked out here: nothing to update year by year.
/// A date is (month 0–11, day).
/// </summary>
public static class HolidayDates {
  /// <summary>Chinese festivals go by the moon's phases in China's time.</summary>
  private const double China = 8;

  /// <summary>India and Sri Lanka are 5½ hours ahead of UTC.</summary>
  private const double India = 5.5;

  public static Day FromEaster(int y, int days, bool orthodox = false) => DayOf((orthodox ? OrthodoxEaster(y) : Easter(y)).AddDays(days));

  /// <summary>Western Easter Sunday (the anonymous Gregorian algorithm).</summary>
  public static DateTime Easter(int y) {
    int a = y % 19, b = y / 100, c = y % 100, d = b / 4, e = b % 4;
    int f = (b + 8) / 25, g = (b - f + 1) / 3, h = (19 * a + b - d - g + 15) % 30;
    int i = c / 4, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 22 * l) / 451;
    var n = h + l - 7 * m + 114;
    return Utc(y, n / 31 - 1, n % 31 + 1);
  }

  /// <summary>Orthodox Easter Sunday: the Julian computus, moved to the Gregorian calendar (13 days, 1900–2099).</summary>
  public static DateTime OrthodoxEaster(int y) {
    int a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
    var n = d + e + 114;
    return Utc(y, n / 31 - 1, n % 31 + 1).AddDays(13);
  }

  /// <summary>The nth weekday (0 = Sunday) of a month; n = -1 for the last.</summary>
  public static Day NthWeekday(int y, int m, int wd, int n) {
    if (n > 0) return (m, 1 + (wd - WeekdayOf(y, m, 1) + 7) % 7 + 7 * (n - 1));
    var last = DateTime.DaysInMonth(y, m + 1);
    return (m, last - (WeekdayOf(y, m, last) - wd + 7) % 7);
  }

  /// <summary>The first given weekday on or after a day.</summary>
  public static Day WeekdayFrom(int y, int m, int d, int wd) => (m, d + (wd - WeekdayOf(y, m, d) + 7) % 7);

  /// <summary>Lunar New Year: the new moon that falls between 21 January and 20 February.</summary>
  public static Day LunarNewYear(int y) => LocalDay(Moon.Phase(NewMoonFrom(y, 0, 21, China)), China);

  /// <summary>The Mid-Autumn Festival: the 15th day of the eighth month, the one the September equinox falls in.</summary>
  public static Day MidAutumn(int y) => LocalDay(Moon.Phase(Moon.NewFrom(SeptemberEquinox(y)) - 1).AddDays(14), China);

  // A Hindu or Buddhist lunar month is named for the sun's sidereal sign when it begins (new moon to new moon), so each
  // festival is the new or full moon in a window of the solar year.

  /// <summary>Diwali (Lakshmi Puja): the evening when the new moon's tithi holds, so the day of the new moon or the one before.</summary>
  public static Day Diwali(int y) => LocalDay(Moon.Phase(DiwaliMoon(y)), India - 18);

  /// <summary>Holi: the day after the full moon of Phalguna, whose month starts with the new moon after about 13 February.</summary>
  public static Day Holi(int y) => LocalDay(Moon.Phase(NewMoonFrom(y, 1, 13, India) + 0.5).AddDays(1), India - 18);

  /// <summary>Vijaya Dashami, the main day of Dashain: the tenth day of Ashvin, the month before Kartika. Nepal is 5¾ hours ahead.</summary>
  public static Day Dashain(int y) => LocalDay(Moon.Phase(DiwaliMoon(y) - 1).AddDays(10), 5.75);

  /// <summary>Pchum Ben: the new moon ending Bhadrapada, the month before Ashvin, in Cambodia (UTC+7).</summary>
  public static Day PchumBen(int y) => LocalDay(Moon.Phase(DiwaliMoon(y) - 1), 7);

  /// <summary>Thadingyut: the full moon of Ashvin, in Myanmar (UTC+6½).</summary>
  public static Day Thadingyut(int y) => LocalDay(Moon.Phase(DiwaliMoon(y) - 0.5), 6.5);

  /// <summary>Vesak: the full moon of Vaisakha, the first after about 26 April.</summary>
  public static Day Vesak(int y) => LocalDay(Moon.Phase(NewMoonFrom(y, 3, 11, India) + 0.5), India);

  /// <summary>The new moon of Diwali, which starts the month of Kartika: the first after about 17 October.</summary>
  private static int DiwaliMoon(int y) => NewMoonFrom(y, 9, 17, India);

  /// <summary>The September equinox (Meeus ch. 27, the mean term: within an hour or so).</summary>
  private static DateTime SeptemberEquinox(int y) => Moon.FromJulian(2451810.21715 + 365.2421747 * (y - 2000));

  /// <summary>The number of the first new moon on or after a day, in the time of a place `hours` ahead of UTC.</summary>
  private static int NewMoonFrom(int y, int m, int d, double hours) => Moon.NewFrom(Utc(y, m, d).AddHours(-hours));

  /// <summary>The calendar day an instant falls on, `hours` ahead of UTC.</summary>
  private static Day LocalDay(DateTime t, double hours) => DayOf(t.AddHours(hours));

  private static Day DayOf(DateTime t) => (t.Month - 1, t.Day);

  private static int WeekdayOf(int y, int m, int d) => (int)Utc(y, m, d).DayOfWeek;

  private static DateTime Utc(int y, int m, int d) => new(y, m + 1, d, 0, 0, 0, DateTimeKind.Utc);
}
