using System.ComponentModel.DataAnnotations;

namespace GeographyGame.Database.Models;

/// <summary>
/// A browser signed in as a player. The browser holds a random token in an HttpOnly cookie; only the token's SHA-256
/// hash is kept here, so the table can't be used to sign in. Logging out deletes the row, and changing the password
/// deletes the player's other rows.
/// </summary>
public class Session
{
    /// <summary>The token's SHA-256 hash, in lower-case hex.</summary>
    [Key]
    [MaxLength(64)]
    public string TokenHash { get; set; } = string.Empty;

    /// <summary>The player the browser plays as: a guest's user id or an account's.</summary>
    public Guid UserId { get; set; }

    public DateTime CreatedOn { get; set; }

    public DateTime ExpiresOn { get; set; }
}
