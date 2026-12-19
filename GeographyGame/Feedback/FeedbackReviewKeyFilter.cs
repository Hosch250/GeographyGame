using System.Security.Cryptography;
using System.Text;

namespace GeographyGame;

/// <summary>
/// Lets a request through to the review endpoints only with the configured review key in its
/// <see cref="FeedbackEndpoints.ReviewKeyHeader"/> header. Without a configured key the endpoints answer 404.
/// </summary>
internal sealed class FeedbackReviewKeyFilter(IConfiguration configuration) : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next)
    {
        var configured = configuration["Feedback:ReviewKey"];
        if (string.IsNullOrWhiteSpace(configured))
        {
            return Results.NotFound();
        }

        var sent = context.HttpContext.Request.Headers[FeedbackEndpoints.ReviewKeyHeader].ToString();
        return KeysMatch(sent, configured)
            ? await next(context)
            : Results.Problem("That review key isn't right.", statusCode: StatusCodes.Status401Unauthorized);
    }

    /// <summary>Compares in constant time, so the key can't be guessed one character at a time from response times.</summary>
    private static bool KeysMatch(string sent, string configured) =>
        CryptographicOperations.FixedTimeEquals(
            SHA256.HashData(Encoding.UTF8.GetBytes(sent)),
            SHA256.HashData(Encoding.UTF8.GetBytes(configured)));
}
