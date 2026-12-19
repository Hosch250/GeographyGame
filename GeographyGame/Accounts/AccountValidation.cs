using GeographyGame.Database.Models;
using System.Text.RegularExpressions;

namespace GeographyGame;

/// <summary>What's wrong with a username or password a player picked, in words for the sign-up form; null when nothing is.</summary>
/// <remarks>
/// Passwords follow NIST SP 800-63B: length and refusing guessable ones, not rules about symbols or capitals. The
/// client checks the same rules as the player types (client/src/account/credentialRules.ts), except the common list.
/// </remarks>
internal static partial class AccountValidation
{
    [GeneratedRegex("^[A-Za-z0-9_.-]+$")]
    private static partial Regex UsernamePattern();

    public static string? UsernameProblem(string username) =>
        username.Length < Account.UsernameMinLength || username.Length > Account.UsernameMaxLength
            ? $"Usernames are {Account.UsernameMinLength} to {Account.UsernameMaxLength} characters."
            : !UsernamePattern().IsMatch(username)
                ? "Usernames can use letters, numbers, dots, dashes and underscores."
                : null;

    public const int PasswordMinDistinct = 5;

    /// <summary>Digits and symbols at the ends of a password: the "123!" people add to a word.</summary>
    [GeneratedRegex("^[^a-z]+|[^a-z]+$")]
    private static partial Regex EndsPattern();

    /// <summary>A password set by <paramref name="username"/>, who may be signing up or changing it.</summary>
    public static string? PasswordProblem(string password, string? username) =>
        password.Length < Account.PasswordMinLength ? $"Passwords need at least {Account.PasswordMinLength} characters."
        : password.Length > Account.PasswordMaxLength ? $"Passwords can be at most {Account.PasswordMaxLength} characters."
        : password.Distinct().Count() < PasswordMinDistinct ? $"Use at least {PasswordMinDistinct} different characters."
        : IsRun(password) ? "Avoid simple runs like 123456 or abcdef."
        : username is { Length: >= Account.UsernameMinLength } && password.Contains(username, StringComparison.OrdinalIgnoreCase)
            ? "Your password can't contain your username."
        : CommonPasswords.Words.Contains(BaseWord(password)) ? "That password is too common. A few unrelated words together work well."
        : null;

    /// <summary>Every character one up or one down from the last, the digits going round as on a keyboard: "1234567890", "abcdefghij", "0987654321".</summary>
    private static bool IsRun(string password)
    {
        var step = Step(password[0], password[1]);
        return step is 1 or -1 && Enumerable.Range(1, password.Length - 1).All(i => Step(password[i - 1], password[i]) == step);
    }

    private static int Step(char from, char to) => (from, to) switch
    {
        ('9', '0') => 1,
        ('0', '9') => -1,
        _ => char.ToLowerInvariant(to) - char.ToLowerInvariant(from),
    };

    /// <summary>The word under the decoration: lower case, digits and symbols off the ends, look-alikes undone.</summary>
    private static string BaseWord(string password)
    {
        var word = EndsPattern().Replace(password.ToLowerInvariant(), "");
        var plain = word.Replace('0', 'o').Replace('1', 'i').Replace('3', 'e').Replace('4', 'a').Replace('5', 's')
            .Replace('7', 't').Replace('@', 'a').Replace('$', 's').Replace('!', 'i');
        return new string([.. plain.Where(char.IsLetter)]);
    }
}
