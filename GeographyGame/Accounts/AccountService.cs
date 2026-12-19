using GeographyGame.Database;
using GeographyGame.Database.Models;

namespace GeographyGame;

/// <summary>The account row and the account page's view of it.</summary>
internal static class AccountService
{
    /// <summary>Games listed as recent.</summary>
    private const int RecentGames = 30;

    /// <summary>The player's account row, saved with their cookie name and the default colour if they have none yet.</summary>
    public static async Task<Account> EnsureAccountAsync(ISqlContext db, Guid userId, string cookieName)
    {
        var row = await db.Accounts.FindAsync(userId);
        if (row is not null)
        {
            return row;
        }

        row = new Account
        {
            Id = userId,
            Name = cookieName.Length > 40 ? cookieName[..40] : cookieName,
            Color = AccountEndpoints.Colors[0],
            CreatedOn = DateTime.UtcNow,
        };
        db.Accounts.Add(row);
        await db.SaveChangesAsync();
        return row;
    }

    public static async Task<AccountView> BuildViewAsync(ISqlContext db, GameReviewCache reviews, Account row)
    {
        var passport = await Passport.LoadAsync(db, reviews, row.Id);

        // a player who played before opening their account has been playing since their first game
        var since = passport.FirstEvent is { } first && first < row.CreatedOn ? first : row.CreatedOn;

        return new AccountView(
            row.Name,
            row.Color,
            DateTime.SpecifyKind(since, DateTimeKind.Utc),
            row.Username,
            passport.Finished.Count,
            passport.Finished.Count(g => g.Result == GameResult.Won),
            [.. passport.Stamps],
            [.. passport.Games.Take(RecentGames).Select(g => new AccountGame(g.Id.ToTinyUuid(), g.TileSet, g.Result, g.Players, g.Turns, g.LastActiveOn, g.Mode))],
            AchievementEndpoints.View(await AchievementEndpoints.LoadAsync(db, passport, row.Id)));
    }
}
