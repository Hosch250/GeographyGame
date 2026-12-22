using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

/// <summary>Signing in with session cookies (Sessions), and the protections around it: rate limits and headers.</summary>
public class SessionApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record Me(Guid UserId, string Name, string? Color, string? Username);

    private const string Password = "correct horse 1";

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<Me> GetMe(HttpClient client)
    {
        var response = await client.GetAsync("/api/me", Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<Me>(Ct))!;
    }

    private static Task<HttpStatusCode> AccountStatus(HttpClient client) =>
        client.GetAsync("/api/account", Ct).ContinueWith(t => t.Result.StatusCode);

    private static string NewUsername() => $"s{Guid.NewGuid():N}"[..12];

    /// <summary>A client of a signed-up player, with its cookies.</summary>
    private async Task<(Guid UserId, string Username, HttpClient Client, CookieContainer Cookies)> SignedUp()
    {
        var (client, cookies) = api.ClientWithCookies(null);
        var guest = await GetMe(client);
        var username = NewUsername();
        var response = await client.PostAsJsonAsync("/api/account/register", new { username, password = Password }, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (guest.UserId, username, client, cookies);
    }

    [Fact]
    public async Task A_first_visit_gets_a_guest_and_a_session_cookie_scripts_cannot_read()
    {
        var response = await api.RawClient().GetAsync("/api/me", Ct);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var cookie = Assert.Single(response.Headers.GetValues("Set-Cookie"));
        Assert.StartsWith($"{Sessions.CookieName}=", cookie);
        Assert.Contains("httponly", cookie, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("secure", cookie, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("samesite=strict", cookie, StringComparison.OrdinalIgnoreCase);
        var me = (await response.Content.ReadFromJsonAsync<Me>(Ct))!;
        Assert.NotEqual(Guid.Empty, me.UserId);
        Assert.Equal("", me.Name);
    }

    [Fact]
    public async Task The_session_keeps_the_same_player_and_only_its_hash_is_stored()
    {
        var (client, cookies) = api.ClientWithCookies(null);
        var first = await GetMe(client);
        var token = ApiFactory.SessionToken(cookies)!;

        Assert.Equal(first.UserId, (await GetMe(client)).UserId);
        Assert.Equal(HttpStatusCode.OK, await AccountStatus(client));
        var stored = await api.WithDatabase(db => Task.FromResult(db.Sessions.Where(s => s.UserId == first.UserId).Select(s => s.TokenHash).ToList()));
        Assert.Equal([Sessions.Hash(token)], stored);
        Assert.DoesNotContain(token, stored);
    }

    [Fact]
    public async Task A_user_id_is_no_longer_a_credential()
    {
        var (userId, _, _, _) = await SignedUp();
        var client = api.RawClient();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", userId.ToString());

        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(client));
    }

    [Fact]
    public async Task A_made_up_session_token_is_refused()
    {
        var client = api.RawClient();
        client.DefaultRequestHeaders.Add("Cookie", $"{Sessions.CookieName}=not-a-real-token");

        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(client));
        // and /api/me treats the browser as new
        Assert.Contains(Sessions.CookieName, (await client.GetAsync("/api/me", Ct)).Headers.GetValues("Set-Cookie").Single());
    }

    [Fact]
    public async Task An_expired_session_is_refused()
    {
        var (client, cookies) = api.ClientWithCookies(null);
        await GetMe(client);
        var hash = Sessions.Hash(ApiFactory.SessionToken(cookies)!);
        await api.WithDatabase(async db =>
        {
            (await db.Sessions.FindAsync([hash], Ct))!.ExpiresOn = DateTime.UtcNow.AddMinutes(-1);
            await db.SaveChangesAsync(Ct);
        });

        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(client));
    }

    [Fact]
    public async Task Logging_out_ends_the_session_and_the_browser_starts_over_as_a_new_guest()
    {
        var (userId, _, client, cookies) = await SignedUp();
        var token = ApiFactory.SessionToken(cookies)!;

        var response = await client.PostAsync("/api/account/logout", null, Ct);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Null(ApiFactory.SessionToken(cookies));
        var stolen = api.RawClient();
        stolen.DefaultRequestHeaders.Add("Cookie", $"{Sessions.CookieName}={token}");
        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(stolen));
        Assert.NotEqual(userId, (await GetMe(client)).UserId);
    }

    [Fact]
    public async Task Signing_up_and_logging_in_hand_the_browser_a_new_token()
    {
        var (client, cookies) = api.ClientWithCookies(null);
        var guest = await GetMe(client);
        var guestToken = ApiFactory.SessionToken(cookies)!;
        var username = NewUsername();

        Assert.Equal(HttpStatusCode.OK, (await client.PostAsJsonAsync("/api/account/register", new { username, password = Password }, Ct)).StatusCode);

        var signedUpToken = ApiFactory.SessionToken(cookies)!;
        Assert.NotEqual(guestToken, signedUpToken);
        Assert.Equal(guest.UserId, (await GetMe(client)).UserId);
        var old = api.RawClient();
        old.DefaultRequestHeaders.Add("Cookie", $"{Sessions.CookieName}={guestToken}");
        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(old));

        // another browser, as a guest, logs in: it plays as the account from then on
        var (other, otherCookies) = api.ClientWithCookies(null);
        await GetMe(other);
        var otherGuestToken = ApiFactory.SessionToken(otherCookies)!;
        Assert.Equal(HttpStatusCode.OK, (await other.PostAsJsonAsync("/api/account/login", new { username, password = Password }, Ct)).StatusCode);
        Assert.NotEqual(otherGuestToken, ApiFactory.SessionToken(otherCookies));
        var me = await GetMe(other);
        Assert.Equal(guest.UserId, me.UserId);
        Assert.Equal(username, me.Username);
    }

    [Fact]
    public async Task Changing_the_password_signs_out_every_other_browser()
    {
        var (_, username, client, _) = await SignedUp();
        var (other, _) = api.ClientWithCookies(null);
        await GetMe(other);
        Assert.Equal(HttpStatusCode.OK, (await other.PostAsJsonAsync("/api/account/login", new { username, password = Password }, Ct)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, await AccountStatus(other));

        var response = await client.PostAsJsonAsync("/api/account/password", new { current = Password, password = "brand new pass" }, Ct);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(HttpStatusCode.OK, await AccountStatus(client));
        Assert.Equal(HttpStatusCode.Unauthorized, await AccountStatus(other));
    }

    [Fact]
    public async Task New_guests_are_limited_per_address()
    {
        var address = api.NewAddress();
        for (var i = 0; i < 60; i++)
        {
            Assert.Equal(HttpStatusCode.OK, (await api.RawClient(address).GetAsync("/api/me", Ct)).StatusCode);
        }

        Assert.Equal(HttpStatusCode.TooManyRequests, (await api.RawClient(address).GetAsync("/api/me", Ct)).StatusCode);
        // a browser with a session isn't asking for a new id, and other addresses are untouched
        Assert.Equal(HttpStatusCode.OK, (await api.Client(Guid.NewGuid(), address).GetAsync("/api/me", Ct)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await api.RawClient().GetAsync("/api/me", Ct)).StatusCode);
    }

    [Fact]
    public async Task Creating_games_is_limited_per_player()
    {
        var client = api.Client(Guid.NewGuid());
        // Free play needs no visa
        for (var i = 0; i < 30; i++)
        {
            Assert.Equal(HttpStatusCode.OK, (await client.PostAsync("/api/games/create/0?mode=1", null, Ct)).StatusCode);
        }

        Assert.Equal(HttpStatusCode.TooManyRequests, (await client.PostAsync("/api/games/create/0?mode=1", null, Ct)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await api.Client(Guid.NewGuid()).PostAsync("/api/games/create/0?mode=1", null, Ct)).StatusCode);
    }

    [Fact]
    public async Task Feedback_is_limited_per_address_whatever_the_player()
    {
        var address = api.NewAddress();
        var note = new { kind = "Idea", message = "More maps" };
        for (var i = 0; i < 30; i++)
        {
            Assert.Equal(HttpStatusCode.OK, (await api.Client(Guid.NewGuid(), address).PostAsJsonAsync("/api/feedback", note, Ct)).StatusCode);
        }

        Assert.Equal(HttpStatusCode.TooManyRequests, (await api.Client(Guid.NewGuid(), address).PostAsJsonAsync("/api/feedback", note, Ct)).StatusCode);
    }

    [Fact]
    public async Task Review_key_guesses_are_limited_per_address()
    {
        var address = api.NewAddress();
        HttpResponseMessage Guess() => api.RawClient(address).GetAsync("/api/feedback/review", Ct).Result;
        for (var i = 0; i < 120; i++)
        {
            Assert.NotEqual(HttpStatusCode.TooManyRequests, Guess().StatusCode);
        }

        Assert.Equal(HttpStatusCode.TooManyRequests, Guess().StatusCode);
    }

    [Fact]
    public async Task The_rate_limits_count_the_address_the_proxy_saw_not_one_the_client_claims()
    {
        // every request comes through the proxy at a different test address; the client claims to be 198.51.100.9,
        // and the proxy adds the real address last
        HttpClient From(string claimed, string real)
        {
            var client = api.RawClient();
            client.DefaultRequestHeaders.Add("X-Forwarded-For", $"{claimed}, {real}");
            return client;
        }
        var real = api.NewAddress();
        for (var i = 0; i < 60; i++)
        {
            Assert.Equal(HttpStatusCode.OK, (await From("198.51.100.9", real).GetAsync("/api/me", Ct)).StatusCode);
        }

        // the same real client claiming another address is still the same client
        Assert.Equal(HttpStatusCode.TooManyRequests, (await From("198.51.100.10", real).GetAsync("/api/me", Ct)).StatusCode);
        // and another real client claiming the first one's address isn't blocked
        Assert.Equal(HttpStatusCode.OK, (await From(real, api.NewAddress()).GetAsync("/api/me", Ct)).StatusCode);
    }

    [Fact]
    public async Task Responses_carry_the_browser_security_headers()
    {
        var response = await api.RawClient().GetAsync("/api/me", Ct);

        Assert.Equal(SecurityHeaders.ContentSecurityPolicy, response.Headers.GetValues("Content-Security-Policy").Single());
        Assert.Contains("frame-ancestors 'none'", SecurityHeaders.ContentSecurityPolicy);
        Assert.Equal("DENY", response.Headers.GetValues("X-Frame-Options").Single());
        Assert.Equal("nosniff", response.Headers.GetValues("X-Content-Type-Options").Single());
        Assert.Equal("strict-origin-when-cross-origin", response.Headers.GetValues("Referrer-Policy").Single());
    }
}
