namespace GeographyGame.Client.Support;

/// <summary>
/// The game's texts are English, so its numbers are too, whatever the browser's language. Only dates follow the player.
/// They come from the browser, as .NET has no format for a day and month without the day of the week in every language.
/// </summary>
public static class Locale {
  public static void Start() => Culture.Set(CultureInfo.InvariantCulture);

  public static string DayMonthYear(DateTimeOffset date) => Format(date, ("day", "numeric"), ("month", "short"), ("year", "numeric"));

  public static string DayFullMonthYear(DateTimeOffset date) => Format(date, ("day", "numeric"), ("month", "long"), ("year", "numeric"));

  public static string MonthYear(DateTimeOffset date) => Format(date, ("month", "long"), ("year", "numeric"));

  public static string DayAndTime(DateTimeOffset date) => Format(date, ("dateStyle", "medium"), ("timeStyle", "short"));

  private static string Format(DateTimeOffset date, params (string, object?)[] options) =>
    Js.String(Js.New("Date", (double)date.ToUnixTimeMilliseconds()).Call("toLocaleString", Js.Undefined, Js.Object(options)));
}
