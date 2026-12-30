namespace GeographyGame.Client.Guide;

/// <summary>Whether this browser has opened the guide, so the home page stops nudging new players towards it.</summary>
public static class GuideSeen {
  private const string Key = "guide-seen";

  public static bool IsSeen() => Saved.Get(Key) == "1";

  public static void Mark() => Saved.Set(Key, "1");
}
