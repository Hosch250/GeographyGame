using GeographyGame.Database;
using GeographyGame.Database.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Serialization;

namespace GeographyGame;

/// <summary>What the feedback form sends. Optional fields say where it was sent from.</summary>
public record FeedbackRequest(
    [property: JsonConverter(typeof(JsonStringEnumConverter<FeedbackKind>))] FeedbackKind Kind,
    string Message,
    string? Name,
    string? Page,
    string? Deck,
    string? Place,
    string? PlaceName);

/// <summary>A piece of feedback as the review page shows it.</summary>
public record FeedbackItem(
    int Id,
    DateTime CreatedOn,
    Guid UserId,
    string Name,
    [property: JsonConverter(typeof(JsonStringEnumConverter<FeedbackKind>))] FeedbackKind Kind,
    string Message,
    string? Page,
    string? Deck,
    string? Place,
    string? PlaceName,
    DateTime? ResolvedOn);

/// <summary>
/// Players send feedback from the site; the owner reads it at /feedback. Reviewing needs the key in configuration
/// (<c>Feedback:ReviewKey</c>, kept in user secrets or an environment variable), sent in the <c>X-Review-Key</c> header.
/// Without a configured key the review endpoints don't exist.
/// </summary>
public static class FeedbackEndpoints
{
    public const string ReviewKeyHeader = "X-Review-Key";

    /// <summary>Notes one player may send in an hour, to keep a stuck button or a script from flooding the table.</summary>
    private const int MaxPerHour = 10;

    public static void MapFeedback(this WebApplication app)
    {
        app.MapPost("/api/feedback", async ([FromBody] FeedbackRequest request, ClaimsPrincipal user, [FromServices] ISqlContext db) =>
        {
            var message = request.Message?.Trim() ?? string.Empty;
            if (message.Length == 0)
            {
                return Problem("Write a message first.");
            }
            if (message.Length > Feedback.MaxMessageLength)
            {
                return Problem($"Keep it under {Feedback.MaxMessageLength} characters.");
            }
            if (!Enum.IsDefined(request.Kind))
            {
                return Problem("Unknown kind of feedback.");
            }

            var userId = Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var now = DateTime.UtcNow;
            var recent = await db.Feedback.CountAsync(f => f.UserId == userId && f.CreatedOn > now.AddHours(-1));
            if (recent >= MaxPerHour)
            {
                return Results.Problem("That's a lot of feedback for one hour. Please try again later.", statusCode: StatusCodes.Status429TooManyRequests);
            }

            var feedback = new Feedback
            {
                CreatedOn = now,
                UserId = userId,
                Name = Clip(request.Name, 100) ?? string.Empty,
                Kind = request.Kind,
                Message = message,
                Page = Clip(request.Page, 300),
                Deck = Clip(request.Deck, 40),
                Place = Clip(request.Place, 20),
                PlaceName = Clip(request.PlaceName, 100),
            };
            db.Feedback.Add(feedback);
            await db.SaveChangesAsync();

            return Results.Ok(new { feedback.Id });
        }).RequireAuthorization();

        var review = app.MapGroup("/api/feedback/review").AddEndpointFilter(async (context, next) =>
        {
            var configured = context.HttpContext.RequestServices.GetRequiredService<IConfiguration>()["Feedback:ReviewKey"];
            if (string.IsNullOrWhiteSpace(configured))
            {
                return Results.NotFound();
            }

            var sent = context.HttpContext.Request.Headers[ReviewKeyHeader].ToString();
            return KeysMatch(sent, configured)
                ? await next(context)
                : Results.Problem("That review key isn't right.", statusCode: StatusCodes.Status401Unauthorized);
        });

        review.MapGet("/", async ([FromQuery] string? status, [FromServices] ISqlContext db) =>
        {
            var query = db.Feedback.AsNoTracking();
            query = status switch
            {
                "open" => query.Where(f => f.ResolvedOn == null),
                "resolved" => query.Where(f => f.ResolvedOn != null),
                _ => query,
            };

            var items = await query
                .OrderByDescending(f => f.CreatedOn)
                .Take(500)
                .Select(f => new FeedbackItem(f.Id, f.CreatedOn, f.UserId, f.Name, f.Kind, f.Message, f.Page, f.Deck, f.Place, f.PlaceName, f.ResolvedOn))
                .ToListAsync();
            var open = await db.Feedback.CountAsync(f => f.ResolvedOn == null);
            var total = await db.Feedback.CountAsync();

            return Results.Ok(new { items, open, resolved = total - open });
        });

        review.MapPost("/{id:int}/resolve", (int id, [FromServices] ISqlContext db) => SetResolved(db, id, DateTime.UtcNow));
        review.MapPost("/{id:int}/reopen", (int id, [FromServices] ISqlContext db) => SetResolved(db, id, null));

        review.MapPost("/{id:int}/delete", async (int id, [FromServices] ISqlContext db) =>
        {
            var feedback = await db.Feedback.FindAsync(id);
            if (feedback is null)
            {
                return Results.NotFound();
            }

            db.Feedback.Remove(feedback);
            await db.SaveChangesAsync();
            return Results.Ok(new { id });
        });
    }

    private static async Task<IResult> SetResolved(ISqlContext db, int id, DateTime? resolvedOn)
    {
        var feedback = await db.Feedback.FindAsync(id);
        if (feedback is null)
        {
            return Results.NotFound();
        }

        feedback.ResolvedOn = resolvedOn;
        await db.SaveChangesAsync();
        return Results.Ok(new { id, resolvedOn });
    }

    private static IResult Problem(string detail) => Results.Problem(detail, statusCode: StatusCodes.Status400BadRequest);

    private static string? Clip(string? value, int max)
    {
        var trimmed = value?.Trim();
        return string.IsNullOrEmpty(trimmed) ? null : trimmed.Length > max ? trimmed[..max] : trimmed;
    }

    /// <summary>Compares in constant time, so the key can't be guessed one character at a time from response times.</summary>
    private static bool KeysMatch(string sent, string configured) =>
        CryptographicOperations.FixedTimeEquals(
            SHA256.HashData(Encoding.UTF8.GetBytes(sent)),
            SHA256.HashData(Encoding.UTF8.GetBytes(configured)));
}
