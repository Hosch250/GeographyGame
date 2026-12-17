using GeographyGame.Database;
using GeographyGame.Database.Models;
using GeographyGame.Games;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using System.Threading.RateLimiting;

namespace GeographyGame;

public enum GameResult
{
    /// <summary>Not started yet: waiting for players.</summary>
    Waiting,
    Playing,
    Won,
    Lost,
    /// <summary>The player left before the game ended.</summary>
    Left,
}

/// <param name="Turns">Tiles the player drew: their turns in that game.</param>
public record AccountGame(string Id, TileSet TileSet, [property: JsonConverter(typeof(JsonStringEnumConverter<GameResult>))] GameResult Result, int Players, int Turns, DateTime LastActiveOn);

/// <summary>Finished games and wins on one deck: its stamp in the passport.</summary>
public record AccountStamp(TileSet TileSet, int Played, int Won);

/// <param name="Username">The login name, or null for a guest who hasn't signed up.</param>
/// <param name="Played">Finished games the player was still in at the end (wins and losses).</param>
public record AccountView(
    string Name,
    string Color,
    DateTime Since,
    string? Username,
    int Played,
    int Won,
    AccountStamp[] Stamps,
    AccountGame[] Games);

public record AccountProfileRequest(string? Name, string? Color);
public record AccountCredentials(string? Username, string? Password);
public record AccountPasswordChange(string? Current, string? Password);

/// <summary>The player a browser plays as after signing up or logging in: the same shape as /api/me, plus the username.</summary>
public record SignedInAccount(Guid UserId, string Name, string Color, string Username);

/// <summary>
/// The account page's data and sign-in. Every player already has an account in all but name: their user id. A row
/// is saved only when they open the page or change their profile, and stats come from the games they joined, so
/// playing without ever signing up works as it always has. Signing up puts a username and password on the user id
/// the browser already has, so its games come along; logging in elsewhere hands that browser the same user id.
/// </summary>
public static partial class AccountEndpoints
{
    /// <summary>The avatar colours a player can pick; the first is the default.</summary>
    public static readonly string[] Colors = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];

    /// <summary>Games replayed for the stats, newest first. Older games aren't counted.</summary>
    private const int MaxGames = 300;
    /// <summary>Games listed as recent.</summary>
    private const int RecentGames = 30;

    private const string AuthPolicy = "account-auth";
    private const string WrongLogin = "Wrong username or password.";

    private static readonly PasswordHasher<Account> Hasher = new();

    /// <summary>
    /// Verified against when the username doesn't exist, so a wrong username takes as long as a wrong password and
    /// the timing doesn't tell which usernames are real.
    /// </summary>
    private static readonly string DummyHash = Hasher.HashPassword(new Account(), Guid.NewGuid().ToString());

    [GeneratedRegex("^[A-Za-z0-9_.-]+$")]
    private static partial Regex UsernamePattern();

    /// <summary>Logging in, signing up and changing a password are limited per address, so passwords can't be guessed by brute force.</summary>
    public static IServiceCollection AddAccountRateLimits(this IServiceCollection services) =>
        services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            options.OnRejected = async (context, token) =>
            {
                context.HttpContext.Response.ContentType = "application/problem+json";
                await context.HttpContext.Response.WriteAsJsonAsync(
                    new { title = "Too many tries", detail = "Too many tries. Wait a few minutes and try again." },
                    token);
            };
            options.AddPolicy(AuthPolicy, context => RateLimitPartition.GetFixedWindowLimiter(
                context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 20, Window = TimeSpan.FromMinutes(10) }));
        });

    public static void MapAccount(this WebApplication app)
    {
        var account = app.MapGroup("/api/account").RequireAuthorization();

        account.MapGet("/", async (HttpContext context, [FromServices] ISqlContext db) =>
        {
            var userId = UserId(context.User);
            var row = await EnsureAccountAsync(db, userId, UserCookie.Name(context));
            return Results.Ok(await BuildViewAsync(db, row));
        });

        account.MapPost("/profile", async ([FromBody] AccountProfileRequest request, HttpContext context, [FromServices] ISqlContext db) =>
        {
            if (request.Color is not null && !Colors.Contains(request.Color))
            {
                throw new GameRuleException("Pick one of the offered colours");
            }

            var row = await EnsureAccountAsync(db, UserId(context.User), UserCookie.Name(context));
            if (request.Name is not null)
            {
                var name = request.Name.Trim();
                row.Name = name.Length > 40 ? name[..40] : name;
            }
            if (request.Color is not null)
            {
                row.Color = request.Color;
            }
            await db.SaveChangesAsync();

            return Results.Ok(new { row.Name, row.Color });
        });

        // the guest this browser plays as becomes the account, games and all
        account.MapPost("/register", async ([FromBody] AccountCredentials request, HttpContext context, [FromServices] ISqlContext db) =>
        {
            var username = (request.Username ?? string.Empty).Trim();
            var password = request.Password ?? string.Empty;
            if (UsernameProblem(username) is { } usernameProblem)
            {
                return Problem(usernameProblem, StatusCodes.Status400BadRequest);
            }
            if (PasswordProblem(password) is { } passwordProblem)
            {
                return Problem(passwordProblem, StatusCodes.Status400BadRequest);
            }

            var row = await EnsureAccountAsync(db, UserId(context.User), UserCookie.Name(context));
            if (row.Username is not null)
            {
                return Problem($"You're already signed up as {row.Username}.", StatusCodes.Status409Conflict);
            }

            var normalized = username.ToUpperInvariant();
            if (await db.Accounts.AnyAsync(a => a.NormalizedUsername == normalized))
            {
                return Problem("That username is taken. Try another.", StatusCodes.Status409Conflict);
            }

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
            }
            catch (DbUpdateException)
            {
                // someone took the name between the check and the save: the unique index caught it
                return Problem("That username is taken. Try another.", StatusCodes.Status409Conflict);
            }

            return Results.Ok(new SignedInAccount(row.Id, row.Name, row.Color, username));
        }).RequireRateLimiting(AuthPolicy);

        // the browser then plays as the account's user id; games it played as a guest stay with that guest
        account.MapPost("/login", async ([FromBody] AccountCredentials request, [FromServices] ISqlContext db) =>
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

            return Results.Ok(new SignedInAccount(row.Id, row.Name, row.Color, row.Username!));
        }).AllowAnonymous().RequireRateLimiting(AuthPolicy);

        account.MapPost("/password", async ([FromBody] AccountPasswordChange request, HttpContext context, [FromServices] ISqlContext db) =>
        {
            var row = await db.Accounts.FindAsync(UserId(context.User));
            if (row?.PasswordHash is null)
            {
                return Problem("Sign up first to set a password.", StatusCodes.Status400BadRequest);
            }
            if (Hasher.VerifyHashedPassword(row, row.PasswordHash, request.Current ?? string.Empty) == PasswordVerificationResult.Failed)
            {
                return Problem("Your current password isn't right.", StatusCodes.Status400BadRequest);
            }

            var password = request.Password ?? string.Empty;
            if (PasswordProblem(password) is { } passwordProblem)
            {
                return Problem(passwordProblem, StatusCodes.Status400BadRequest);
            }

            row.PasswordHash = Hasher.HashPassword(row, password);
            await db.SaveChangesAsync();
            return Results.Ok(new { });
        }).RequireRateLimiting(AuthPolicy);
    }

    private static IResult Problem(string detail, int status) => Results.Problem(detail, statusCode: status);

    private static string? UsernameProblem(string username) =>
        username.Length < Account.UsernameMinLength || username.Length > Account.UsernameMaxLength
            ? $"Usernames are {Account.UsernameMinLength} to {Account.UsernameMaxLength} characters."
            : !UsernamePattern().IsMatch(username)
                ? "Usernames can use letters, numbers, dots, dashes and underscores."
                : null;

    private static string? PasswordProblem(string password) =>
        password.Length < Account.PasswordMinLength
            ? $"Passwords need at least {Account.PasswordMinLength} characters."
            : password.Length > Account.PasswordMaxLength
                ? $"Passwords can be at most {Account.PasswordMaxLength} characters."
                : null;

    private static Guid UserId(ClaimsPrincipal user) => Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    private static async Task<Account> EnsureAccountAsync(ISqlContext db, Guid userId, string cookieName)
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
            Color = Colors[0],
            CreatedOn = DateTime.UtcNow,
        };
        db.Accounts.Add(row);
        await db.SaveChangesAsync();
        return row;
    }

    private static async Task<AccountView> BuildViewAsync(ISqlContext db, Account row)
    {
        var userId = row.Id;
        var joined = await db.Games
            .Include(g => g.Events)
            .Where(g => g.Events.Any(e => e.Actor == userId && e.EventType == (int)GameEventType.PlayerJoin))
            .OrderByDescending(g => g.LastActiveOn)
            .Take(MaxGames)
            .AsNoTracking()
            .ToListAsync();

        var games = joined.Select(AccountGame? (dbGame) =>
        {
            GeographyGame.Games.Game game;
            try
            {
                game = GameManager.Replay(dbGame);
            }
            catch (GameRuleException)
            {
                // a game stored under older rules that no longer replays: leave it out rather than fail the page
                return null;
            }

            var inGame = game.Players.Any(p => p.Id == userId);
            var winner = game.WinningPlayer;
            var result = winner is not null
                ? winner.Id == userId ? GameResult.Won : inGame ? GameResult.Lost : GameResult.Left
                : !inGame ? GameResult.Left : game.IsStarted ? GameResult.Playing : GameResult.Waiting;
            var players = game.Activity.Where(a => a.Type == ActivityType.Joined).Select(a => a.PlayerId).Distinct().Count();
            var turns = dbGame.Events.Count(e => e.Actor == userId && e.EventType == (int)GameEventType.DrawTile);
            return new AccountGame(game.Id.ToTinyUuid(), game.TileSet, result, players, turns, DateTime.SpecifyKind(dbGame.LastActiveOn, DateTimeKind.Utc));
        }).OfType<AccountGame>().ToList();

        var finished = games.Where(g => g.Result is GameResult.Won or GameResult.Lost).ToList();
        var stamps = finished
            .GroupBy(g => g.TileSet)
            .Select(group => new AccountStamp(group.Key, group.Count(), group.Count(g => g.Result == GameResult.Won)))
            .ToArray();

        // a player who played before opening their account has been playing since their first game
        var firstGame = joined.SelectMany(g => g.Events).Where(e => e.Actor == userId).Select(e => (DateTime?)e.CreatedOn).Min();
        var since = firstGame is { } first && first < row.CreatedOn ? first : row.CreatedOn;

        return new AccountView(
            row.Name,
            row.Color,
            DateTime.SpecifyKind(since, DateTimeKind.Utc),
            row.Username,
            finished.Count,
            finished.Count(g => g.Result == GameResult.Won),
            stamps,
            [.. games.Take(RecentGames)]);
    }
}
