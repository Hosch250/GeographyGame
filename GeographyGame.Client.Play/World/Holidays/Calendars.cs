namespace GeographyGame.Client.World.Holidays;

/// <summary>Days of other calendars as days of a Gregorian year. A date is (month 0–11, day).</summary>
public static class Calendars {
  private static readonly HebrewCalendar Hebrew = new();
  private static readonly PersianCalendar Persian = new();
  private static readonly UmAlQuraCalendar Islamic = new();

  /// <summary>The first day in year <paramref name="year"/> that is this day of the Islamic (Umm al-Qura) year, if any.</summary>
  public static Day? FromIslamic(int year, int month, int day) => First(Islamic, year, _ => month, day);

  public static Day? FromPersian(int year, int month, int day) => First(Persian, year, _ => month, day);

  /// <summary>Months count from Nisan, which is month 1 here: its number in the Hebrew year moves with the leap month.</summary>
  public static Day? FromHebrew(int year, int monthFromNisan, int day) =>
    First(Hebrew, year, hebrewYear => {
      var nisan = Hebrew.IsLeapYear(hebrewYear) ? 8 : 7;
      return monthFromNisan <= 6 ? nisan + monthFromNisan - 1 : monthFromNisan - 6;
    }, day);

  /// <summary>Twelve months of 30 days and a short one, from 11 September, or 12 before a Gregorian leap year (1900–2099).</summary>
  public static Day? FromEthiopian(int year, int month, int day) {
    foreach (var start in new[] { year - 1, year }) {
      var newYear = new DateTime(start, 9, DateTime.IsLeapYear(start + 1) ? 12 : 11);
      var date = newYear.AddDays((month - 1) * 30 + day - 1);
      if (date.Year == year) return (date.Month - 1, date.Day);
    }
    return null;
  }

  private static Day? First(Calendar calendar, int year, Func<int, int> monthIn, int day) {
    for (var date = new DateTime(year, 1, 1); date.Year == year; date = date.AddDays(1)) {
      if (date < calendar.MinSupportedDateTime || date > calendar.MaxSupportedDateTime) return null;
      if (calendar.GetDayOfMonth(date) == day && calendar.GetMonth(date) == monthIn(calendar.GetYear(date))) return (date.Month - 1, date.Day);
    }
    return null;
  }
}
