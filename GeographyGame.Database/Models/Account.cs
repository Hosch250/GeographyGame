using System.ComponentModel.DataAnnotations;

namespace GeographyGame.Database.Models;

/// <summary>
/// A player's saved profile. The id is the user id a browser already plays under, so anonymous play needs no row:
/// one is made the first time the player opens their account or changes their profile. Registering adds a username
/// and password to it, which another browser can log in with to play as the same user id.
/// </summary>
public class Account
{
    public const int UsernameMinLength = 3;
    public const int UsernameMaxLength = 20;
    public const int PasswordMinLength = 10;
    public const int PasswordMaxLength = 128;

    /// <summary>The player's user id: an identifier only; browsers sign in with a <see cref="Session"/>.</summary>
    public Guid Id { get; set; }

    [MaxLength(40)]
    public string Name { get; set; } = string.Empty;

    /// <summary>The avatar colour, one of AccountEndpoints.Colors.</summary>
    [MaxLength(9)]
    public string Color { get; set; } = string.Empty;

    public DateTime CreatedOn { get; set; }

    /// <summary>The login name as the player typed it; null until they register.</summary>
    [MaxLength(UsernameMaxLength)]
    public string? Username { get; set; }

    /// <summary>Username in upper case, unique: "Rowan" and "rowan" are the same account.</summary>
    [MaxLength(UsernameMaxLength)]
    public string? NormalizedUsername { get; set; }

    /// <summary>The ASP.NET Core Identity password hash (PBKDF2 with a salt); null until they register.</summary>
    [MaxLength(200)]
    public string? PasswordHash { get; set; }

    /// <summary>
    /// The code in the player's friend link (/invite/&lt;code&gt;): whoever opens it can send them a friend request.
    /// Random, made the first time they look at their friends, and replaced when they ask for a new link.
    /// </summary>
    [MaxLength(FriendCodeLength)]
    public string? FriendCode { get; set; }

    public const int FriendCodeLength = 16;
}
