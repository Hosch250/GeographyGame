using GeographyGame.Database.Models;
using GeographyGame.Games;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

public class AccountApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record Stamp(int TileSet, int Played, int Won);
    private record AccountGameView(string Id, int TileSet, string Result, int Players, int Turns, DateTime LastActiveOn);
    private record AccountView(string Name, string Color, DateTime Since, string? Username, int Played, int Won, Stamp[] Stamps, AccountGameView[] Games);
    private record SignedIn(Guid UserId, string Name, string Color, string Username);
    private record Problem(string? Detail);

    private const string Password = "correct horse 1";

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<T> Read<T>(HttpResponseMessage response) =>
        (await response.Content.ReadFromJsonAsync<T>(Ct))!;

    private static async Task<string?> DetailOf(HttpResponseMessage response) => (await Read<Problem>(response)).Detail;

    private static Task<HttpResponseMessage> Register(HttpClient client, string? username, string? password) =>
        client.PostAsJsonAsync("/api/account/register", new { username, password }, Ct);

    private static Task<HttpResponseMessage> Login(HttpClient client, string? username, string? password) =>
        client.PostAsJsonAsync("/api/account/login", new { username, password }, Ct);

    private static Task<HttpResponseMessage> ChangePassword(HttpClient client, string current, string password) =>
        client.PostAsJsonAsync("/api/account/password", new { current, password }, Ct);

    private static async Task<AccountView> GetAccount(HttpClient client)
    {
        var response = await client.GetAsync("/api/account", Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return await Read<AccountView>(response);
    }

    private static async Task CreateGame(HttpClient client)
    {
        var response = await client.PostAsync($"/api/games/create/{(int)TileSet.Europe}", null, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    /// <summary>A username no other test uses: every test shares the factory's database.</summary>
    private static string NewUsername() => $"u{Guid.NewGuid():N}"[..12];

    /// <summary>A guest who has signed up, and a client that plays as them.</summary>
    private async Task<(Guid UserId, string Username, HttpClient Client)> SignedUp()
    {
        var userId = Guid.NewGuid();
        var client = api.Client(userId);
        var username = NewUsername();
        var response = await Register(client, username, Password);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (userId, username, client);
    }

    private Task<Account?> Row(Guid userId) =>
        api.WithDatabase(db => db.Accounts.AsNoTracking().FirstOrDefaultAsync(a => a.Id == userId, Ct));

    [Fact]
    public async Task The_account_needs_a_player_id()
    {
        var response = await api.Client(null).GetAsync("/api/account", Ct);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task A_guest_gets_an_account_row_only_when_they_open_the_page()
    {
        var userId = Guid.NewGuid();
        var client = api.Client(userId);
        await CreateGame(client);
        Assert.Null(await Row(userId));

        var first = await GetAccount(client);
        await GetAccount(client);

        Assert.Null(first.Username);
        Assert.Equal(0, first.Played);
        Assert.Equal(1, await api.WithDatabase(db => db.Accounts.CountAsync(a => a.Id == userId, Ct)));
    }

    [Fact]
    public async Task Signing_up_keeps_the_guests_player_id_and_games()
    {
        var userId = Guid.NewGuid();
        var client = api.Client(userId);
        await CreateGame(client);
        var username = NewUsername();

        var response = await Register(client, username, Password);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var signedIn = await Read<SignedIn>(response);
        Assert.Equal(userId, signedIn.UserId);
        Assert.Equal(username, signedIn.Username);
        var account = await GetAccount(client);
        Assert.Equal(username, account.Username);
        var game = Assert.Single(account.Games);
        Assert.Equal("Waiting", game.Result);
    }

    [Fact]
    public async Task Passwords_are_stored_hashed()
    {
        var (userId, _, _) = await SignedUp();

        var row = (await Row(userId))!;

        Assert.NotNull(row.PasswordHash);
        Assert.DoesNotContain(Password, row.PasswordHash);
        Assert.Equal(
            PasswordVerificationResult.Success,
            new PasswordHasher<Account>().VerifyHashedPassword(row, row.PasswordHash!, Password));
    }

    [Fact]
    public async Task Signing_up_names_a_nameless_guest_after_their_username()
    {
        var (_, username, client) = await SignedUp();

        Assert.Equal(username, (await GetAccount(client)).Name);
    }

    [Fact]
    public async Task Signing_up_keeps_a_name_the_guest_already_has()
    {
        var client = api.Client(Guid.NewGuid());
        await client.PostAsJsonAsync("/api/account/profile", new { name = "Rowan" }, Ct);

        var signedIn = await Read<SignedIn>(await Register(client, NewUsername(), Password));

        Assert.Equal("Rowan", signedIn.Name);
    }

    [Theory]
    [InlineData("")]
    [InlineData("ab")]
    [InlineData("abcdefghijklmnopqrstu")]
    [InlineData("two words")]
    [InlineData("bang!")]
    [InlineData(null)]
    public async Task Invalid_usernames_are_refused(string? username)
    {
        var userId = Guid.NewGuid();

        var response = await Register(api.Client(userId), username, Password);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.StartsWith("Usernames", await DetailOf(response));
        Assert.Null((await Row(userId))?.Username);
    }

    [Theory]
    [InlineData("1234567")]
    [InlineData(null)]
    public async Task Short_passwords_are_refused(string? password)
    {
        var response = await Register(api.Client(Guid.NewGuid()), NewUsername(), password);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Passwords need at least 10 characters.", await DetailOf(response));
    }

    [Theory]
    [InlineData("aaaaabbbbb", "Use at least 5 different characters.")]
    [InlineData("1234567890", "Avoid simple runs like 123456 or abcdef.")]
    [InlineData("zyxwvutsrq", "Avoid simple runs like 123456 or abcdef.")]
    [InlineData("0987654321", "Avoid simple runs like 123456 or abcdef.")]
    [InlineData("Password123!", "That password is too common. A few unrelated words together work well.")]
    [InlineData("P@ssw0rd2024", "That password is too common. A few unrelated words together work well.")]
    [InlineData("!!Football99", "That password is too common. A few unrelated words together work well.")]
    [InlineData("qwertyuiop1", "That password is too common. A few unrelated words together work well.")]
    public async Task Guessable_passwords_are_refused(string password, string problem)
    {
        var response = await Register(api.Client(Guid.NewGuid()), NewUsername(), password);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(problem, await DetailOf(response));
    }

    [Fact]
    public async Task A_password_holding_the_username_is_refused()
    {
        var username = NewUsername();

        var response = await Register(api.Client(Guid.NewGuid()), username, $"my {username.ToUpperInvariant()} pass");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Your password can't contain your username.", await DetailOf(response));
    }

    [Fact]
    public async Task A_new_password_holding_the_username_is_refused()
    {
        var (_, username, client) = await SignedUp();

        var response = await ChangePassword(client, Password, $"{username} forever");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Your password can't contain your username.", await DetailOf(response));
    }

    [Fact]
    public async Task Overlong_passwords_are_refused()
    {
        var response = await Register(api.Client(Guid.NewGuid()), NewUsername(), new string('p', 129));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Usernames_with_dots_dashes_and_underscores_are_allowed()
    {
        var username = $"a.b-c_{Guid.NewGuid():N}"[..14];

        var response = await Register(api.Client(Guid.NewGuid()), username, Password);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task An_account_can_only_sign_up_once()
    {
        var (_, username, client) = await SignedUp();

        var response = await Register(client, NewUsername(), Password);

        Assert.Equal(HttpStatusCode.Conflict, response.StatusCode);
        Assert.Equal($"You're already signed up as {username}.", await DetailOf(response));
    }

    [Fact]
    public async Task Usernames_are_unique_whatever_the_case()
    {
        var (_, username, _) = await SignedUp();

        var response = await Register(api.Client(Guid.NewGuid()), username.ToUpperInvariant(), Password);

        Assert.Equal(HttpStatusCode.Conflict, response.StatusCode);
        Assert.Equal("That username is taken. Try another.", await DetailOf(response));
    }

    [Fact]
    public async Task Logging_in_hands_over_the_accounts_player_id()
    {
        var (userId, username, owner) = await SignedUp();
        await owner.PostAsJsonAsync("/api/account/profile", new { name = "Rowan", color = AccountEndpoints.Colors[2] }, Ct);

        // another browser, with no player id yet, typing the username in another case with stray spaces
        var response = await Login(api.Client(null), $"  {username.ToUpperInvariant()} ", Password);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var signedIn = await Read<SignedIn>(response);
        Assert.Equal(new SignedIn(userId, "Rowan", AccountEndpoints.Colors[2], username), signedIn);
    }

    [Fact]
    public async Task Logging_in_as_a_different_guest_works_too()
    {
        var (userId, username, _) = await SignedUp();

        var response = await Login(api.Client(Guid.NewGuid()), username, Password);

        Assert.Equal(userId, (await Read<SignedIn>(response)).UserId);
    }

    [Fact]
    public async Task A_wrong_password_and_an_unknown_username_get_the_same_answer()
    {
        var (_, username, _) = await SignedUp();
        var client = api.Client(null);

        var wrongPassword = await Login(client, username, "not the password");
        var unknownUser = await Login(client, NewUsername(), Password);
        var guest = await Login(client, null, null);

        foreach (var response in new[] { wrongPassword, unknownUser, guest })
        {
            Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
            Assert.Equal("Wrong username or password.", await DetailOf(response));
        }
    }

    [Fact]
    public async Task Changing_the_password_needs_the_current_one()
    {
        var (_, _, client) = await SignedUp();

        var response = await ChangePassword(client, "not the password", "brand new pass");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Your current password isn't right.", await DetailOf(response));
    }

    [Fact]
    public async Task A_new_password_must_be_long_enough()
    {
        var (_, _, client) = await SignedUp();

        var response = await ChangePassword(client, Password, "short");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Passwords need at least 10 characters.", await DetailOf(response));
    }

    [Fact]
    public async Task After_a_password_change_only_the_new_password_logs_in()
    {
        var (_, username, client) = await SignedUp();

        var response = await ChangePassword(client, Password, "brand new pass");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var other = api.Client(null);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Login(other, username, Password)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await Login(other, username, "brand new pass")).StatusCode);
    }

    [Fact]
    public async Task A_guest_has_no_password_to_change()
    {
        var client = api.Client(Guid.NewGuid());
        await GetAccount(client);

        var response = await ChangePassword(client, "anything at all", "brand new pass");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Sign up first to set a password.", await DetailOf(response));
    }

    [Fact]
    public async Task Sign_in_attempts_are_limited_per_address()
    {
        var (_, username, _) = await SignedUp();
        var address = api.NewAddress();
        var guesser = api.Client(null, address);

        for (var i = 0; i < 20; i++)
        {
            Assert.Equal(HttpStatusCode.Unauthorized, (await Login(guesser, username, $"guess {i}")).StatusCode);
        }
        var blocked = await Login(guesser, username, Password);

        Assert.Equal(HttpStatusCode.TooManyRequests, blocked.StatusCode);
        Assert.Equal("Too many tries. Wait a few minutes and try again.", await DetailOf(blocked));
        // the limit is per address: someone else still gets in
        Assert.Equal(HttpStatusCode.OK, (await Login(api.Client(null), username, Password)).StatusCode);
    }

    [Fact]
    public async Task The_profile_saves_a_trimmed_name_and_an_offered_colour()
    {
        var client = api.Client(Guid.NewGuid());

        var response = await client.PostAsJsonAsync("/api/account/profile", new { name = $"  {new string('n', 50)}  ", color = AccountEndpoints.Colors[4] }, Ct);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var account = await GetAccount(client);
        Assert.Equal(new string('n', 40), account.Name);
        Assert.Equal(AccountEndpoints.Colors[4], account.Color);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public async Task The_profile_refuses_an_empty_name_and_keeps_the_old_one(string name)
    {
        var client = api.Client(Guid.NewGuid());
        await client.PostAsJsonAsync("/api/account/profile", new { name = "Rowan" }, Ct);

        var response = await client.PostAsJsonAsync("/api/account/profile", new { name }, Ct);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Rowan", (await GetAccount(client)).Name);
    }

    [Fact]
    public async Task A_colour_only_save_keeps_the_name()
    {
        var client = api.Client(Guid.NewGuid());
        await client.PostAsJsonAsync("/api/account/profile", new { name = "Rowan" }, Ct);

        var response = await client.PostAsJsonAsync("/api/account/profile", new { color = AccountEndpoints.Colors[1] }, Ct);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("Rowan", (await GetAccount(client)).Name);
    }

    [Fact]
    public async Task The_profile_refuses_other_colours()
    {
        var response = await api.Client(Guid.NewGuid()).PostAsJsonAsync("/api/account/profile", new { color = "#123456" }, Ct);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Stats_count_finished_games_and_list_every_game_newest_first()
    {
        var me = Guid.NewGuid();
        var other = Guid.NewGuid();
        var now = DateTime.UtcNow;

        var won = GameSeeder.Won(TileSet.Europe, 0, me, other).LastActive(now.AddHours(-1));
        var lost = GameSeeder.Won(TileSet.Asia, 1, me, other).LastActive(now.AddHours(-2));
        var left = GameSeeder.Joined(TileSet.Africa, GameSeeder.Fillers("T", 30), other, me)
            .Record(me, GameEventType.PlayerLeave, new PlayerLeaveEvent(me))
            .LastActive(now.AddHours(-3));
        var waiting = GameSeeder.Joined(TileSet.Oceania, GameSeeder.Fillers("T", 30), me).LastActive(now.AddHours(-4));
        var notMine = GameSeeder.Won(TileSet.Europe, 0, other, Guid.NewGuid()).LastActive(now);
        await api.WithDatabase(db =>
        {
            db.Games.AddRange(won, lost, left, waiting, notMine);
            return db.SaveChangesAsync(Ct);
        });

        var account = await GetAccount(api.Client(me));

        Assert.Equal(
            [("Won", (int)TileSet.Europe), ("Lost", (int)TileSet.Asia), ("Left", (int)TileSet.Africa), ("Waiting", (int)TileSet.Oceania)],
            account.Games.Select(g => (g.Result, g.TileSet)));
        Assert.Equal([won.FriendlyId, lost.FriendlyId, left.FriendlyId, waiting.FriendlyId], account.Games.Select(g => g.Id));
        Assert.Equal(2, account.Played);
        Assert.Equal(1, account.Won);
        Assert.Equal(
            [new Stamp((int)TileSet.Europe, 1, 1), new Stamp((int)TileSet.Asia, 1, 0)],
            account.Stamps.OrderBy(s => s.TileSet));
        Assert.Equal([2, 2, 2, 1], account.Games.Select(g => g.Players));
        Assert.Equal(GeographyGame.Games.Game.HandSize, account.Games[0].Turns);
    }

    [Fact]
    public async Task A_game_that_no_longer_replays_is_left_out()
    {
        var me = Guid.NewGuid();
        var broken = GameSeeder.Joined(TileSet.Europe, GameSeeder.Fillers("T", 30), me)
            .Store(me, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1));
        var fine = GameSeeder.Won(TileSet.Asia, 0, me, Guid.NewGuid());
        await api.WithDatabase(db =>
        {
            db.Games.AddRange(broken.Stored, fine.Stored);
            return db.SaveChangesAsync(Ct);
        });

        var account = await GetAccount(api.Client(me));

        Assert.Equal([(int)TileSet.Asia], account.Games.Select(g => g.TileSet));
        Assert.Equal(1, account.Won);
    }
}
