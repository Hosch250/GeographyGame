using GeographyGame.Database;
using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Options;
using System.Security.Claims;
using System.Text.Encodings.Web;

namespace GeographyGame;

/// <summary>Signs a request in as the player whose session its cookie holds (<see cref="Sessions"/>).</summary>
public class SessionAuthenticationHandler(
    IOptionsMonitor<AuthenticationSchemeOptions> options,
    ILoggerFactory logger,
    UrlEncoder encoder,
    ISqlContext db) : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override async Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        // only the API asks who the player is. Pages, files and the hub don't, so they work while the database can't be reached
        if (!Request.Path.StartsWithSegments("/api"))
        {
            return AuthenticateResult.NoResult();
        }

        if (Request.Cookies[Sessions.CookieName] is not { Length: > 0 } token)
        {
            return AuthenticateResult.NoResult();
        }

        if (await Sessions.UserIdAsync(db, token) is not { } userId)
        {
            return AuthenticateResult.Fail("The session has ended or expired");
        }

        var identity = new ClaimsIdentity([new Claim(ClaimTypes.NameIdentifier, userId.ToString())], Scheme.Name);
        return AuthenticateResult.Success(new AuthenticationTicket(new ClaimsPrincipal(identity), Scheme.Name));
    }
}
