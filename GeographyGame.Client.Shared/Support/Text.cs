namespace GeographyGame.Client.Support;

public static class Text {
  /// <summary><paramref name="text"/>, or <paramref name="other"/> when it's null or empty.</summary>
  public static string Or(string? text, string other) => string.IsNullOrEmpty(text) ? other : text;

  /// <summary>The first letters of a text, or all of it when it's shorter.</summary>
  public static string First(string text, int length) => text[..Math.Min(length, text.Length)];

  /// <summary>An id from UseId that's safe in a CSS selector and in url(#…).</summary>
  public static string PlainId(string id) => Regex.Replace(id, "[^a-zA-Z0-9]", "");
}
