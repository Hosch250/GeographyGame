using GeographyGame.Database;
using GeographyGame.Database.Models;
using GeographyGame.Games;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GeographyGame;

/// <summary>
/// The account page's data and sign-in. Every player already has an account in all but name: their user id. A row
/// is saved only when they open the page or change their profile, and stats come from the games they joined, so
/// playing without ever signing up works as it always has. Signing up puts a username and password on the user id
/// the browser already has, so its games come along; logging in elsewhere signs that browser in as the same user id.
/// Signing up and logging in give the browser a new session (<see cref="Sessions"/>); logging out ends it.
/// </summary>
public static class AccountEndpoints
{
    /// <summary>The avatar colours a player can pick; the first is the default.</summary>
    public static readonly string[] Colors = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];

    private const string WrongLogin = "Wrong username or password.";

    private static readonly PasswordHasher<Account> Hasher = new();

    /// <summary>
    /// Verified against when the username doesn't exist, so a wrong username takes as long as a wrong password and
    /// the timing doesn't tell which usernames are real.
    /// </summary>
    private static readonly string DummyHash = Hasher.HashPassword(new Account(), Guid.NewGuid().ToString());

    public static void MapAccount(this WebApplication app)
    {
        var account = app.MapGroup("/api/account").RequireAuthorization();

        account.MapGet("/", GetAccountAsync);

        account.MapPost("/profile", UpdateProfileAsync);

        // the guest this browser plays as becomes the account, games and all
        account.MapPost("/register", RegisterAsync).RequireRateLimiting(RateLimits.SignIn);

        // the browser then plays as the account's user id; games it played as a guest stay with that guest
        account.MapPost("/login", LoginAsync).AllowAnonymous().RequireRateLimiting(RateLimits.SignIn);

        // signs other browsers out
        account.MapPost("/password", ChangePasswordAsync).RequireRateLimiting(RateLimits.SignIn);

        // the browser starts over as a new guest at its next /api/me
        account.MapPost("/logout", async (HttpContext context, [FromServices] ISqlContext db) =>
        {
            await Sessions.EndAsync(context, db);
            return Results.Ok(new { });
        }).AllowAnonymous();
    }

    private static async Task<IResult> GetAccountAsync(HttpContext context, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews)
    {
        var userId = context.User.UserId();
        var row = await AccountService.EnsureAccountAsync(db, userId);
        return Results.Ok(await AccountService.BuildViewAsync(db, reviews, row));
    }

    private static async Task<IResult> UpdateProfileAsync([FromBody] AccountProfileRequest request, HttpContext context, [FromServices] ISqlContext db)
    {
        if (request.Color is not null && !Colors.Contains(request.Color))
        {
            throw new GameRuleException("Pick one of the offered colours");
        }

        var row = await AccountService.EnsureAccountAsync(db, context.User.UserId());
        // no name sent: a colour-only save, so the name stays as it is
        if (request.Name is not null)
        {
            if (string.IsNullOrWhiteSpace(request.Name))
            {
                throw new GameRuleException("Your name can't be empty");
            }

            var name = request.Name.Trim();
            row.Name = name.Length > 40 ? name[..40] : name;
        }
        if (request.Color is not null)
        {
            row.Color = request.Color;
        }
        await db.SaveChangesAsync();

        return Results.Ok(new { row.Name, row.Color });
    }

    private static async Task<IResult> RegisterAsync([FromBody] AccountCredentials request, HttpContext context, [FromServices] ISqlContext db)
    {
        var username = (request.Username ?? string.Empty).Trim();
        var password = request.Password ?? string.Empty;
        if ((AccountValidation.UsernameProblem(username) ?? AccountValidation.PasswordProblem(password, username)) is { } problem)
        {
            return Problem(problem, StatusCodes.Status400BadRequest);
        }

        var row = await AccountService.EnsureAccountAsync(db, context.User.UserId());
        if (row.Username is not null)
        {
            return Problem($"You're already signed up as {row.Username}.", StatusCodes.Status409Conflict);
        }

        var normalized = username.ToUpperInvariant();
        if (await db.Accounts.AnyAsync(a => a.NormalizedUsername == normalized))
        {
            return Problem("That username is taken. Try another.", StatusCodes.Status409Conflict);
        }

        if (!await SignUpAsync(db, row, username, normalized, password))
        {
            return Problem("That username is taken. Try another.", StatusCodes.Status409Conflict);
        }

        await Sessions.SwitchAsync(context, db, row.Id);
        return Results.Ok(new SignedInAccount(row.Id, row.Name, row.Color, username));
    }

    /// <summary>Puts the username and password on the account; false if someone took the name in the meantime.</summary>
    private static async Task<bool> SignUpAsync(ISqlContext db, Account row, string username, string normalized, string password)
    {
        row.Username = username;
        row.NormalizedUsername = normalized;
        row.PasswordHash = Hasher.HashPassword(row, password);
        if (string.IsNullOrWhiteSpace(row.Name))
        {
            row.Name = username;
        }

        try
        {
            await db.SaveChangesAsync();
            return true;
        }
        catch (DbUpdateException)
        {
            // someone took the name between the check and the save: the unique index caught it
            return false;
        }
    }

    private static async Task<IResult> LoginAsync([FromBody] AccountCredentials request, HttpContext context, [FromServices] ISqlContext db)
    {
        var normalized = (request.Username ?? string.Empty).Trim().ToUpperInvariant();
        var password = request.Password ?? string.Empty;
        var row = normalized.Length == 0 ? null : await db.Accounts.FirstOrDefaultAsync(a => a.NormalizedUsername == normalized);
        if (row?.PasswordHash is null)
        {
            Hasher.VerifyHashedPassword(new Account(), DummyHash, password);
            return Problem(WrongLogin, StatusCodes.Status401Unauthorized);
        }

        var verified = Hasher.VerifyHashedPassword(row, row.PasswordHash, password);
        if (verified == PasswordVerificationResult.Failed)
        {
            return Problem(WrongLogin, StatusCodes.Status401Unauthorized);
        }
        if (verified == PasswordVerificationResult.SuccessRehashNeeded)
        {
            row.PasswordHash = Hasher.HashPassword(row, password);
            await db.SaveChangesAsync();
        }

        await Sessions.SwitchAsync(context, db, row.Id);
        return Results.Ok(new SignedInAccount(row.Id, row.Name, row.Color, row.Username!));
    }

    private static async Task<IResult> ChangePasswordAsync([FromBody] AccountPasswordChange request, HttpContext context, [FromServices] ISqlContext db)
    {
        var row = await db.Accounts.FindAsync(context.User.UserId());
        if (row?.PasswordHash is null)
        {
            return Problem("Sign up first to set a password.", StatusCodes.Status400BadRequest);
        }
        if (Hasher.VerifyHashedPassword(row, row.PasswordHash, request.Current ?? string.Empty) == PasswordVerificationResult.Failed)
        {
            return Problem("Your current password isn't right.", StatusCodes.Status400BadRequest);
        }

        var password = request.Password ?? string.Empty;
        if (AccountValidation.PasswordProblem(password, row.Username) is { } passwordProblem)
        {
            return Problem(passwordProblem, StatusCodes.Status400BadRequest);
        }

        row.PasswordHash = Hasher.HashPassword(row, password);
        await db.SaveChangesAsync();
        await Sessions.EndOthersAsync(context, db, row.Id);
        return Results.Ok(new { });
    }

    private static IResult Problem(string detail, int status) => Results.Problem(detail, statusCode: status);
}
