using GeographyGame.Database;
using GeographyGame.Database.Models;
using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Tests;

/// <summary>
/// Friends (FriendEndpoints): signed-up players ask from a game they shared or by a friend link, the other accepts,
/// and friends see each other's profile.
/// </summary>
public class FriendApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };

    private record Friend(string Id, string Name, string Color, DateTime Since);
    private record Friends([property: JsonPropertyName("friends")] Friend[] All, Friend[] Incoming, Friend[] Outgoing, string InviteCode);
    private record Invite(string Name, string State, string? FriendId);
    private record Result(string State, string? FriendId);
    private record GameFriend(int Seat, string Name, string State, string? FriendId);
    private record GameFriends(bool SignedUp, GameFriend[] Players);
    private record ProfileGame(string Id, string Result);
    private record Profile(string Name, string? Username, int Played, ProfileGame[] Games);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    /// <summary>A signed-up player with an account row, as registering leaves it.</summary>
    private async Task<Guid> Member(string name)
    {
        var id = Guid.NewGuid();
        var username = $"{name}{id.ToString()[..6]}";
        await api.WithDatabase(db =>
        {
            db.Accounts.Add(new Account
            {
                Id = id,
                Name = name,
                Color = AccountEndpoints.Colors[1],
                CreatedOn = DateTime.UtcNow,
                Username = username,
                NormalizedUsername = username.ToUpperInvariant(),
                PasswordHash = "not used",
            });
            return db.SaveChangesAsync(Ct);
        });
        return id;
    }

    private async Task<T> Read<T>(HttpResponseMessage response, HttpStatusCode status = HttpStatusCode.OK)
    {
        Assert.Equal(status, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<T>(Json, Ct))!;
    }

    private async Task<Friends> List(Guid player) => await Read<Friends>(await api.Client(player).GetAsync("/api/friends", Ct));

    private Task<HttpResponseMessage> Post(Guid player, string path) => api.Client(player).PostAsJsonAsync(path, new { }, Ct);

    private async Task<string> SeedGame(GameSeeder game)
    {
        await api.WithDatabase(db =>
        {
            db.Games.Add(game.Stored);
            return db.SaveChangesAsync(Ct);
        });
        return game.Stored.Id.ToTinyUuid();
    }

    [Fact]
    public async Task A_guest_is_asked_to_sign_up()
    {
        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/friends", Ct);

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
        Assert.Contains("Sign up to add friends", await response.Content.ReadAsStringAsync(Ct));
    }

    [Fact]
    public async Task A_friend_link_sends_a_request_the_owner_accepts()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        var code = (await List(ana)).InviteCode;

        var invite = await Read<Invite>(await api.Client(ben).GetAsync($"/api/friends/invite/{code}", Ct));
        Assert.Equal(("Ana", "None"), (invite.Name, invite.State));

        var sent = await Read<Result>(await Post(ben, $"/api/friends/invite/{code}"));
        Assert.Equal("Sent", sent.State);
        Assert.Equal(["Ana"], (await List(ben)).Outgoing.Select(f => f.Name));

        var incoming = Assert.Single((await List(ana)).Incoming);
        Assert.Equal("Ben", incoming.Name);
        Assert.Equal("Friends", (await Read<Result>(await Post(ana, $"/api/friends/{incoming.Id}/accept"))).State);

        Assert.Equal(["Ben"], (await List(ana)).All.Select(f => f.Name));
        Assert.Equal(["Ana"], (await List(ben)).All.Select(f => f.Name));
        Assert.Empty((await List(ana)).Incoming);
        Assert.Empty((await List(ben)).Outgoing);
    }

    [Fact]
    public async Task A_new_friend_link_stops_the_old_one()
    {
        var ana = await Member("Ana");
        var old = (await List(ana)).InviteCode;

        var fresh = await Read<JsonElement>(await Post(ana, "/api/friends/invite"));

        Assert.NotEqual(old, fresh.GetProperty("inviteCode").GetString());
        Assert.Equal(HttpStatusCode.NotFound, (await api.Client(Guid.NewGuid()).GetAsync($"/api/friends/invite/{old}", Ct)).StatusCode);
    }

    [Fact]
    public async Task Players_in_a_game_can_ask_each_other_and_asking_back_makes_them_friends()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        var guest = Guid.NewGuid();
        var gameId = await SeedGame(GameSeeder.Joined(TileSet.Europe, GameSeeder.Fillers("T", 30), ana, ben, guest));

        var seen = await Read<GameFriends>(await api.Client(ana).GetAsync($"/api/games/{gameId}/friends", Ct));
        Assert.True(seen.SignedUp);
        // the guest can't be a friend, and Ana isn't listed to herself
        var benSeat = Assert.Single(seen.Players);
        Assert.Equal((1, "None"), (benSeat.Seat, benSeat.State));

        Assert.Equal("Sent", (await Read<Result>(await Post(ana, $"/api/games/{gameId}/friends/1"))).State);
        Assert.Equal("Received", Assert.Single((await Read<GameFriends>(await api.Client(ben).GetAsync($"/api/games/{gameId}/friends", Ct))).Players).State);
        Assert.Equal("Friends", (await Read<Result>(await Post(ben, $"/api/games/{gameId}/friends/0"))).State);

        Assert.Equal(["Ben"], (await List(ana)).All.Select(f => f.Name));
    }

    [Fact]
    public async Task Only_players_in_the_game_can_ask_from_it()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        var outsider = await Member("Cy");
        var gameId = await SeedGame(GameSeeder.Joined(TileSet.Europe, GameSeeder.Fillers("T", 30), ana, ben));

        Assert.Equal(HttpStatusCode.NotFound, (await api.Client(outsider).GetAsync($"/api/games/{gameId}/friends", Ct)).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await Post(outsider, $"/api/games/{gameId}/friends/0")).StatusCode);
    }

    [Fact]
    public async Task A_guest_in_a_game_sees_who_could_be_a_friend_but_cant_ask()
    {
        var ana = await Member("Ana");
        var guest = Guid.NewGuid();
        var gameId = await SeedGame(GameSeeder.Joined(TileSet.Europe, GameSeeder.Fillers("T", 30), guest, ana));

        var seen = await Read<GameFriends>(await api.Client(guest).GetAsync($"/api/games/{gameId}/friends", Ct));

        Assert.False(seen.SignedUp);
        // the name the game shows, at Ana's seat
        Assert.Equal([1], seen.Players.Select(p => p.Seat));
        Assert.Equal(HttpStatusCode.Forbidden, (await Post(guest, $"/api/games/{gameId}/friends/1")).StatusCode);
    }

    [Fact]
    public async Task Friends_see_each_others_finished_games_but_not_a_username()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        var won = GameSeeder.Won(TileSet.Europe, 0, ben, Guid.NewGuid());
        var waiting = GameSeeder.Joined(TileSet.Africa, GameSeeder.Fillers("T", 30), ben);
        await SeedGame(won);
        await SeedGame(waiting);
        var code = (await List(ben)).InviteCode;
        await Post(ana, $"/api/friends/invite/{code}");
        var request = Assert.Single((await List(ben)).Incoming);

        // not friends yet: nothing to see
        var benId = ben.ToTinyUuid();
        Assert.Equal(HttpStatusCode.NotFound, (await api.Client(ana).GetAsync($"/api/friends/{benId}/profile", Ct)).StatusCode);

        await Post(ben, $"/api/friends/{request.Id}/accept");
        var profile = await Read<Profile>(await api.Client(ana).GetAsync($"/api/friends/{benId}/profile", Ct));

        Assert.Equal("Ben", profile.Name);
        Assert.Null(profile.Username);
        Assert.Equal(1, profile.Played);
        Assert.Equal([won.Stored.Id.ToTinyUuid()], profile.Games.Select(g => g.Id));
    }

    [Fact]
    public async Task Removing_a_friend_ends_it_for_both()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        await Post(ana, $"/api/friends/invite/{(await List(ben)).InviteCode}");
        await Post(ben, $"/api/friends/{ana.ToTinyUuid()}/accept");
        Assert.Single((await List(ana)).All);

        var removed = await api.Client(ben).DeleteAsync($"/api/friends/{ana.ToTinyUuid()}", Ct);

        Assert.Equal(HttpStatusCode.OK, removed.StatusCode);
        Assert.Empty((await List(ana)).All);
        Assert.Empty((await List(ben)).All);
        Assert.Equal(HttpStatusCode.NotFound, (await api.Client(ana).GetAsync($"/api/friends/{ben.ToTinyUuid()}/profile", Ct)).StatusCode);
    }

    [Fact]
    public async Task Declining_a_request_takes_it_off_both_lists()
    {
        var ana = await Member("Ana");
        var ben = await Member("Ben");
        await Post(ana, $"/api/friends/invite/{(await List(ben)).InviteCode}");

        await api.Client(ben).DeleteAsync($"/api/friends/{ana.ToTinyUuid()}", Ct);

        Assert.Empty((await List(ben)).Incoming);
        Assert.Empty((await List(ana)).Outgoing);
    }

    [Fact]
    public async Task Your_own_link_is_you()
    {
        var ana = await Member("Ana");
        var code = (await List(ana)).InviteCode;

        Assert.Equal("Self", (await Read<Invite>(await api.Client(ana).GetAsync($"/api/friends/invite/{code}", Ct))).State);
        Assert.Equal(HttpStatusCode.BadRequest, (await Post(ana, $"/api/friends/invite/{code}")).StatusCode);
    }
}
