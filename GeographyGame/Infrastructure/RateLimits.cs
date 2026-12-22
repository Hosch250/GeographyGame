using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

namespace GeographyGame;

/// <summary>
/// The rate limits. Most count per client address (see the forwarded headers in Program.cs). New guests are limited
/// per address, which bounds how many user ids one machine can get; that in turn makes the per-player limits, on
/// creating games and on sending feedback, worth something.
/// </summary>
public static class RateLimits
{
    /// <summary>Logging in, signing up and changing a password, per address: passwords can't be guessed by brute force.</summary>
    public const string SignIn = "sign-in";

    /// <summary>New guests (a visit to /api/me with no session), per address. A classroom behind one address still fits.</summary>
    public const string NewPlayer = "new-player";

    /// <summary>Creating games, per player.</summary>
    public const string CreateGame = "create-game";

    /// <summary>Sending feedback, per address, on top of FeedbackEndpoints' 10 an hour per player.</summary>
    public const string Feedback = "feedback";

    /// <summary>The feedback review endpoints, per address, so the review key can't be guessed quickly.</summary>
    public const string Review = "feedback-review";

    public static IServiceCollection AddRateLimits(this IServiceCollection services) =>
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

            options.AddPolicy(SignIn, context => PerAddress(context, 20, TimeSpan.FromMinutes(10)));
            // a browser that already has a session isn't asking for a new id
            options.AddPolicy(NewPlayer, context => context.User.Identity?.IsAuthenticated == true
                ? RateLimitPartition.GetNoLimiter("signed-in")
                : PerAddress(context, 60, TimeSpan.FromHours(1)));
            options.AddPolicy(CreateGame, context => RateLimitPartition.GetFixedWindowLimiter(
                context.User.Identity?.IsAuthenticated == true ? $"player:{context.User.UserId()}" : $"address:{Address(context)}",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 30, Window = TimeSpan.FromMinutes(10) }));
            options.AddPolicy(Feedback, context => PerAddress(context, 30, TimeSpan.FromHours(1)));
            options.AddPolicy(Review, context => PerAddress(context, 120, TimeSpan.FromMinutes(10)));
        });

    private static string Address(HttpContext context) => context.Connection.RemoteIpAddress?.ToString() ?? "unknown";

    private static RateLimitPartition<string> PerAddress(HttpContext context, int permits, TimeSpan window) =>
        RateLimitPartition.GetFixedWindowLimiter(Address(context), _ => new FixedWindowRateLimiterOptions { PermitLimit = permits, Window = window });
}
