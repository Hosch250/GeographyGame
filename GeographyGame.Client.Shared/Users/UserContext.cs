namespace GeographyGame.Client.Users;

public sealed record UserContextValue {
  /// <summary>Null until the user has been loaded from `/api/me`.</summary>
  public Me? Me { get; init; }
  public required Action<string> SetName { get; init; }
  public required Action<string> SetColor { get; init; }
  /// <summary>Play as this account from now on (after signing up or logging in).</summary>
  public required Action<Me> SwitchTo { get; init; }
  /// <summary>Log out, or forget a guest: this browser starts over as a new guest.</summary>
  public required Func<Task> Forget { get; init; }
}

public sealed partial class UserContext : Context<UserContextValue> {
  public static UserContextValue Default => new() { SetName = Missing, SetColor = Missing, SwitchTo = Missing, Forget = () => throw NoProvider };

  private static InvalidOperationException NoProvider => new("UserProvider is missing");

  private static void Missing<T>(T value) => throw NoProvider;
}

public static class UserHook {
  public static UserContextValue UseUser() => UserContext.Use();
}
