namespace GeographyGame;

using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Options;
using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text.Encodings.Web;

public class BasicAuthenticationHandler(
    IOptionsMonitor<AuthenticationSchemeOptions> options,
    ILoggerFactory logger,
    UrlEncoder encoder) : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        try
        {
            if (ReadUserId(Request.Headers) is not { } id)
            {
                return Task.FromResult(AuthenticateResult.Fail(Problem(Request.Headers)));
            }

            var claimsIdentity = new ClaimsIdentity([new Claim(ClaimTypes.NameIdentifier, id.ToString())], Scheme.Name);
            var authenticationTicket = new AuthenticationTicket(new ClaimsPrincipal(claimsIdentity), Scheme.Name);
            return Task.FromResult(AuthenticateResult.Success(authenticationTicket));
        }
        catch
        {
            return Task.FromResult(AuthenticateResult.Fail("Error occurred during authentication"));
        }
    }

    /// <summary>The user id in a <c>Basic</c> Authorization header, or null when there isn't one.</summary>
    private static Guid? ReadUserId(IHeaderDictionary headers) =>
        AuthenticationHeaderValue.TryParse(headers.Authorization.ToString(), out var header)
            && "Basic".Equals(header.Scheme, StringComparison.OrdinalIgnoreCase)
            && Guid.TryParse(header.Parameter, out var id)
            ? id
            : null;

    /// <summary>Why the request's Authorization header holds no user id.</summary>
    private static string Problem(IHeaderDictionary headers)
    {
        if (!headers.ContainsKey("Authorization"))
        {
            return "Missing Authorization Header";
        }

        return AuthenticationHeaderValue.TryParse(headers.Authorization.ToString(), out var header) && !"Basic".Equals(header.Scheme, StringComparison.OrdinalIgnoreCase)
            ? "Invalid Authorization Scheme"
            : "Invalid Authorization Header";
    }
}