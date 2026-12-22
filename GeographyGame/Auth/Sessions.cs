using GeographyGame.Database;
using GeographyGame.Database.Models;
using Microsoft.EntityFrameworkCore;
using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;

namespace GeographyGame;

/// <summary>
/// Signing browsers in and out. A browser holds a random session token in an HttpOnly cookie that the page's scripts
/// can't read; the server keeps only its hash (<see cref="Session"/>). The user id is an identifier, never a credential.
/// </summary>
public static class Sessions
{
    public const string Scheme = "Session";

    public const string CookieName = "session";

    /// <summary>How long a browser stays signed in, as a guest or to an account.</summary>
    public static readonly TimeSpan Lifetime = TimeSpan.FromDays(365);

    public static string Hash(string token) => Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(token)));

    /// <summary>Signs the browser in as <paramref name="userId"/>: a new session and its cookie.</summary>
    public static async Task StartAsync(HttpContext context, ISqlContext db, Guid userId)
    {
        var token = Base64Url.EncodeToString(RandomNumberGenerator.GetBytes(32));
        var now = DateTime.UtcNow;
        db.Sessions.Add(new Session { TokenHash = Hash(token), UserId = userId, CreatedOn = now, ExpiresOn = now + Lifetime });
        await db.SaveChangesAsync();
        context.Response.Cookies.Append(CookieName, token, CookieOptions(now + Lifetime));
    }

    /// <summary>
    /// Signs the browser in as <paramref name="userId"/> with a new token, ending the session it had: after signing up
    /// or logging in, so a token someone else planted or saw beforehand is worth nothing.
    /// </summary>
    public static async Task SwitchAsync(HttpContext context, ISqlContext db, Guid userId)
    {
        await RemoveAsync(db, CurrentHash(context));
        await StartAsync(context, db, userId);
    }

    /// <summary>Signs the browser out: its session ends and its cookie goes.</summary>
    public static async Task EndAsync(HttpContext context, ISqlContext db)
    {
        await RemoveAsync(db, CurrentHash(context));
        context.Response.Cookies.Delete(CookieName, CookieOptions(DateTimeOffset.UnixEpoch));
    }

    /// <summary>Ends every session of <paramref name="userId"/> but this browser's: after the password changes.</summary>
    public static async Task EndOthersAsync(HttpContext context, ISqlContext db, Guid userId)
    {
        var keep = CurrentHash(context);
        var others = await db.Sessions.Where(s => s.UserId == userId && s.TokenHash != keep).ToListAsync();
        db.Sessions.RemoveRange(others);
        await db.SaveChangesAsync();
    }

    /// <summary>The user id of the session <paramref name="token"/> belongs to, or null if it has ended or expired.</summary>
    public static async Task<Guid?> UserIdAsync(ISqlContext db, string token)
    {
        var session = await db.Sessions.FindAsync(Hash(token));
        return session is not null && session.ExpiresOn > DateTime.UtcNow ? session.UserId : null;
    }

    private static string? CurrentHash(HttpContext context) =>
        context.Request.Cookies[CookieName] is { Length: > 0 } token ? Hash(token) : null;

    private static async Task RemoveAsync(ISqlContext db, string? hash)
    {
        if (hash is not null && await db.Sessions.FindAsync(hash) is { } session)
        {
            db.Sessions.Remove(session);
            await db.SaveChangesAsync();
        }
    }

    /// <summary>
    /// HttpOnly so scripts can't read it, Secure so it only travels over HTTPS, and SameSite=Strict so other sites'
    /// pages can't make requests that carry it. The site's pages and its API share one origin.
    /// </summary>
    private static CookieOptions CookieOptions(DateTimeOffset expires) => new()
    {
        HttpOnly = true,
        Secure = true,
        SameSite = SameSiteMode.Strict,
        Path = "/",
        Expires = expires,
        IsEssential = true,
    };
}
