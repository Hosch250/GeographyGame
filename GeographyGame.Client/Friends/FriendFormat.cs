namespace GeographyGame.Client.Friends;

public static class FriendFormat {
  /// <summary>"12 March 2026", for when two players became friends.</summary>
  public static string DayText(DateTimeOffset date) => Locale.DayFullMonthYear(date);
}
