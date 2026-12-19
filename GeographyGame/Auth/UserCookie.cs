using System.Text.Json;

namespace GeographyGame;

/// <summary>The client's <c>user</c> cookie: <c>{ userId, name, color }</c>, written by the browser.</summary>
public static class UserCookie
{
    /// <summary>The player's name from the cookie, or empty if it is missing or unreadable.</summary>
    public static string Name(HttpContext context)
    {
        var cookieValue = context.Request.Cookies["user"];
        if (cookieValue is null)
        {
            return string.Empty;
        }

        try
        {
            using var results = JsonDocument.Parse(cookieValue);
            return results.RootElement.TryGetProperty("name", out var name) && name.ValueKind == JsonValueKind.String
                ? name.GetString()!
                : string.Empty;
        }
        catch (JsonException)
        {
            return string.Empty;
        }
    }
}
