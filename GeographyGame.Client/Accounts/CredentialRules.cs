namespace GeographyGame.Client.Accounts;

/// <summary>
/// The server's username and password rules (Accounts/AccountValidation.cs), checked as the player types so the form can
/// say what's wrong before sending. The server also refuses common passwords; that list stays there, and its answer
/// shows on submit.
/// </summary>
public static class CredentialRules {
  public const int UsernameMin = 3;
  public const int UsernameMax = 20;
  public const int PasswordMin = 10;
  private const int PasswordMax = 128;
  private const int MinDistinct = 5;

  /// <summary>What's wrong with a new password, in the server's words, or null when the form can send it.</summary>
  public static string? PasswordProblem(string password, string? username) {
    if (password.Length < PasswordMin) return $"Passwords need at least {PasswordMin} characters.";
    if (password.Length > PasswordMax) return $"Passwords can be at most {PasswordMax} characters.";
    if (password.Distinct().Count() < MinDistinct) return $"Use at least {MinDistinct} different characters.";
    if (IsRun(password)) return "Avoid simple runs like 123456 or abcdef.";
    if (username is { Length: >= UsernameMin } && password.Contains(username, StringComparison.OrdinalIgnoreCase)) return "Your password can't contain your username.";
    return null;
  }

  /// <summary>"1234567890", "abcdefghij", "0987654321": every character one up or one down from the last.</summary>
  private static bool IsRun(string password) {
    var first = Step(password[0], password[1]);
    return first is 1 or -1 && Enumerable.Range(2, password.Length - 2).All(i => Step(password[i - 1], password[i]) == first);
  }

  /// <summary>One character to the next: +1 or -1 for a run, the digits going round as on a keyboard.</summary>
  private static int Step(char from, char to) => (from, to) switch {
    ('9', '0') => 1,
    ('0', '9') => -1,
    _ => char.ToLowerInvariant(to) - char.ToLowerInvariant(from),
  };
}
