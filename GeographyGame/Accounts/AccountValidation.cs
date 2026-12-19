using GeographyGame.Database.Models;
using System.Text.RegularExpressions;

namespace GeographyGame;

/// <summary>What's wrong with a username or password a player picked, in words for the sign-up form; null when nothing is.</summary>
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

    public static string? PasswordProblem(string password) =>
        password.Length < Account.PasswordMinLength
            ? $"Passwords need at least {Account.PasswordMinLength} characters."
            : password.Length > Account.PasswordMaxLength
                ? $"Passwords can be at most {Account.PasswordMaxLength} characters."
                : null;
}
