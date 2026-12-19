using System.Text.Json;

namespace GeographyGame;

public static class MeEndpoint
{
    /// <summary>Who this browser plays as: the <c>user</c> cookie, made with a new user id on the first visit.</summary>
    public static void MapMe(this WebApplication app)
    {
        app.MapGet("/api/me", (HttpContext context) =>
        {
            if (!context.Request.Cookies.ContainsKey("user"))
            {
                var userId = Guid.NewGuid();
                context.Response.Cookies.Append("user", JsonSerializer.Serialize(new { userId, name = string.Empty }), new CookieOptions
                {
                    IsEssential = true,
                    Secure = true,
                    Expires = DateTime.UtcNow.AddDays(1)
                });

                return Results.Ok(new { userId, name = string.Empty });
            }

            return Results.Ok(JsonSerializer.Deserialize<JsonDocument>(context.Request.Cookies["user"]!));
        }).AllowAnonymous();
    }
}
