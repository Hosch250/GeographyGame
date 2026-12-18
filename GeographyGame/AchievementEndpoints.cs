using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Achievements;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace GeographyGame;

/// <summary>An achievement earned, as the client sees it: <paramref name="GameId"/> is the game's short id.</summary>
public record AchievementEarnedView(string Id, string GameId, DateTime On, string? Why, TileSet? Deck);

/// <summary>
/// A player's achievements for the account page: everything earned in the order it was earned, progress on the rest,
/// and where the trip achievements can be earned.
/// </summary>
public record AchievementsView(AchievementEarnedView[] Earned, AchievementProgress[] Progress, AchievementHints Hints);

/// <summary>What one game earned the player, for the card when it ends, and the achievement they're closest to next.</summary>
public record GameAchievementsView(AchievementEarnedView[] Earned, AchievementProgress? Nearly);

public static class AchievementEndpoints
{
    public static void MapAchievements(this WebApplication app)
    {
        app.MapGet("/api/games/{gameId}/achievements", async (string gameId, ClaimsPrincipal user, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews) =>
        {
            if (!gameId.TryFromTinyUuid(out var id))
            {
                throw new GameNotFoundException(gameId);
            }

            var userId = Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var book = await LoadAsync(db, await Passport.LoadAsync(db, reviews, userId), userId);
            return Results.Ok(new GameAchievementsView(
                [.. book.Earned.Where(e => e.GameId == id).Select(View)],
                book.Progress.Where(p => p.Have > 0 && p.Have < p.Need).OrderByDescending(p => (double)p.Have / p.Need).FirstOrDefault()));
        }).RequireAuthorization();
    }

    public static async Task<AchievementBook> LoadAsync(ISqlContext db, Passport passport, Guid userId)
    {
        // only players with a username count as rivals: a guest's id is never shown, so they can't be told apart
        var others = passport.Reviews.SelectMany(r => r.Players).Select(p => p.Id).Where(p => p != userId).Distinct().ToList();
        var signedUp = others.Count == 0
            ? []
            : (await db.Accounts.Where(a => others.Contains(a.Id) && a.Username != null).Select(a => a.Id).ToListAsync()).ToHashSet();
        return AchievementBook.For(userId, passport.Reviews, signedUp.Contains);
    }

    public static AchievementsView View(AchievementBook book) =>
        new([.. book.Earned.Select(View)], [.. book.Progress], AchievementBook.Hints);

    private static AchievementEarnedView View(AchievementEarned e) =>
        new(e.Id, e.GameId.ToTinyUuid(), e.On, e.Why, e.Deck);
}
