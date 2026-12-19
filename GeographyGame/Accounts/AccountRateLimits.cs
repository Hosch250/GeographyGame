using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

namespace GeographyGame;

public static class AccountRateLimits
{
    /// <summary>The rate limit policy on logging in, signing up and changing a password.</summary>
    public const string Policy = "account-auth";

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
            options.AddPolicy(Policy, context => RateLimitPartition.GetFixedWindowLimiter(
                context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 20, Window = TimeSpan.FromMinutes(10) }));
        });
}
