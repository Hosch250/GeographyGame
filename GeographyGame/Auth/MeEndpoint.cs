using GeographyGame.Database;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json.Serialization;

namespace GeographyGame;

/// <summary>Who this browser plays as. Name, colour and username are left out until the player has them.</summary>
public record MeView(
    Guid UserId,
    string Name,
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)] string? Color,
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)] string? Username);

public static class MeEndpoint
{
    /// <summary>
    /// Who this browser plays as: the player its session belongs to, or, on a first visit (or once signed out), a new
    /// guest with a new user id and session.
    /// </summary>
    public static void MapMe(this WebApplication app)
    {
        app.MapGet("/api/me", async (HttpContext context, [FromServices] ISqlContext db) =>
        {
            if (context.User.Identity?.IsAuthenticated == true)
            {
                var userId = context.User.UserId();
                var account = await db.Accounts.FindAsync(userId);
                return Results.Ok(new MeView(userId, account?.Name ?? string.Empty, account?.Color is { Length: > 0 } color ? color : null, account?.Username));
            }

            var guest = Guid.NewGuid();
            await Sessions.StartAsync(context, db, guest);
            return Results.Ok(new MeView(guest, string.Empty, null, null));
        }).AllowAnonymous().RequireRateLimiting(RateLimits.NewPlayer);
    }
}
