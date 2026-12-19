using System.Security.Claims;

namespace GeographyGame;

public static class ClaimsPrincipalExtensions
{
    /// <summary>The player's user id. Only for endpoints that require authorization, where the claim is always present.</summary>
    public static Guid UserId(this ClaimsPrincipal user) => Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
