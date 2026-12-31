namespace GeographyGame.Client.Accounts;

/// <summary>The words on the dialog for one of its modes.</summary>
public sealed record AuthText(string Title, string Lead, string Submit);

/// <summary>What the dialog's three modes say, check and send.</summary>
public static class AuthForms {
  public static AuthText TextOf(AuthMode mode) => mode switch {
    AuthMode.Login => new("Log in", "Play as your account in this browser. Games played here as a guest stay with the guest.", "Log in"),
    AuthMode.Register => new("Create an account", "Keep your stats and stamps, and play on any device. Games you've played in this browser come with you.", "Create account"),
    _ => new("Change password", "Other browsers you're logged in on stay logged in.", "Change password"),
  };

  public static string? UsernameProblem(string username) =>
    username.Length < CredentialRules.UsernameMin || username.Length > CredentialRules.UsernameMax
      ? $"{CredentialRules.UsernameMin} to {CredentialRules.UsernameMax} characters"
      : Regex.IsMatch(username, "^[A-Za-z0-9_.-]+$") ? null : "Letters, numbers, dots, dashes and underscores only";

  /// <summary>Signs up, logs in or changes the password, and says how it went for a toast.</summary>
  public static Task<string> Send(AuthMode mode, string name, string current, string password, Me me, Action<Me> switchTo) => mode switch {
    AuthMode.Login => LogIn(name, password, switchTo),
    AuthMode.Register => SignUp(name, password, me, switchTo),
    _ => ChangePassword(current, password),
  };

  private static async Task<string> LogIn(string name, string password, Action<Me> switchTo) {
    var signed = await AccountApi.Login(name, password);
    // what's loaded is the guest's
    Query.Clear();
    switchTo(signed);
    return $"Welcome back, {Text.Or(signed.Name, signed.Username ?? name)}";
  }

  private static async Task<string> SignUp(string name, string password, Me me, Action<Me> switchTo) {
    var signed = await AccountApi.Register(name, password);
    // with no name on the account (its save never got there), the server falls back to the username: keep the name played under
    var kept = me.Name.Trim();
    if (kept != "" && kept != signed.Name) _ = AccountApi.TrySaveName(kept);
    // what's loaded says the player hasn't signed up
    Query.Clear();
    switchTo(signed with { Name = Text.Or(kept, signed.Name), Color = me.Color ?? signed.Color });
    return $"You're signed up as {signed.Username}";
  }

  private static async Task<string> ChangePassword(string current, string password) {
    await AccountApi.ChangePassword(current, password);
    return "Password changed";
  }
}
