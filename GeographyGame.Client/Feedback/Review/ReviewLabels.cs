namespace GeographyGame.Client.Feedback.Review;

public static class ReviewLabels {
  public static readonly IReadOnlyDictionary<FeedbackKind, string> KindLabels = new Dictionary<FeedbackKind, string> {
    [FeedbackKind.Bug] = "🐞 Bug",
    [FeedbackKind.WrongFact] = "📍 Wrong fact",
    [FeedbackKind.Idea] = "💡 Idea",
    [FeedbackKind.Other] = "💬 Other",
  };

  public static string When(DateTimeOffset date) => Locale.DayAndTime(date);
}
