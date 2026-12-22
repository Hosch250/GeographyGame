using GeographyGame.Games;
using GeographyGame.Games.Bots;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

/// <summary>Private games and the host taking people out of the waiting room.</summary>
public class LobbyApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record PlayerView(string Name, bool IsMe, Guid? BotId);
    private record GameView(string Id, PlayerView[] Players, bool IsPrivate, bool RemovedMe);
    private record ActivityView(int Type, string? Name);
    private record JoinableGame(string Id);
    private record GameWithActivity(ActivityView[] Activity);
    private record Problem(string Detail);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<GameView> Create(HttpClient host, string query = "")
    {
        var response = await host.PostAsync($"/api/games/create/{(int)TileSet.Europe}{query}", null, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<GameView>(Ct))!;
    }

    private static Task<HttpResponseMessage> Post(HttpClient client, string gameId, GameEventType type, object body) =>
        client.PostAsJsonAsync($"/api/games/{gameId}/act/{(int)type}", body, Ct);

    private static async Task<GameView> Act(HttpClient client, string gameId, GameEventType type, object body)
    {
        var response = await Post(client, gameId, type, body);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<GameView>(Ct))!;
    }

    private static async Task<string> Refusal(HttpResponseMessage response)
    {
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<Problem>(Ct))!.Detail;
    }

    private async Task<List<string>> OpenGames(Guid viewer) =>
        (await api.Client(viewer).GetFromJsonAsync<JoinableGame[]>("/api/games/joinable", Ct))!.Select(g => g.Id).ToList();

    [Fact]
    public async Task A_game_created_private_is_not_offered()
    {
        var host = api.Client(Guid.NewGuid());
        var hidden = await Create(host, "?private=true");
        var listed = await Create(host);

        var open = await OpenGames(Guid.NewGuid());

        Assert.True(hidden.IsPrivate);
        Assert.False(listed.IsPrivate);
        Assert.DoesNotContain(hidden.Id, open);
        Assert.Contains(listed.Id, open);
    }

    [Fact]
    public async Task The_host_makes_a_game_private_and_public_again()
    {
        var host = api.Client(Guid.NewGuid());
        var game = await Create(host);

        Assert.True((await Act(host, game.Id, GameEventType.SetPrivacy, new { @private = true })).IsPrivate);
        Assert.DoesNotContain(game.Id, await OpenGames(Guid.NewGuid()));

        Assert.False((await Act(host, game.Id, GameEventType.SetPrivacy, new { @private = false })).IsPrivate);
        Assert.Contains(game.Id, await OpenGames(Guid.NewGuid()));
    }

    [Fact]
    public async Task A_private_game_is_joined_by_its_link()
    {
        var host = api.Client(Guid.NewGuid());
        var game = await Create(host, "?private=true");

        var joined = await Act(api.Client(Guid.NewGuid()), game.Id, GameEventType.PlayerJoin, new { name = "Guest" });

        Assert.Equal(2, joined.Players.Length);
    }

    [Fact]
    public async Task Only_the_host_changes_privacy_and_only_before_the_start()
    {
        var host = api.Client(Guid.NewGuid());
        var guest = api.Client(Guid.NewGuid());
        var game = await Create(host);
        await Act(guest, game.Id, GameEventType.PlayerJoin, new { name = "Guest" });

        Assert.Equal("Only the host can make the game private", await Refusal(await Post(guest, game.Id, GameEventType.SetPrivacy, new { @private = true })));

        await Act(host, game.Id, GameEventType.StartGame, new { });
        Assert.Equal("Game has already started", await Refusal(await Post(host, game.Id, GameEventType.SetPrivacy, new { @private = true })));
    }

    [Fact]
    public async Task The_host_removes_a_guest_who_cannot_join_again()
    {
        var host = api.Client(Guid.NewGuid());
        var guestId = Guid.NewGuid();
        var guest = api.Client(guestId);
        var game = await Create(host);
        await Act(guest, game.Id, GameEventType.PlayerJoin, new { name = "Guest" });

        var after = await Act(host, game.Id, GameEventType.PlayerLeave, new { seat = 1, name = "Guest" });

        Assert.Single(after.Players);
        var seen = (await guest.GetFromJsonAsync<GameView>($"/api/games/{game.Id}", Ct))!;
        Assert.True(seen.RemovedMe);
        Assert.False((await host.GetFromJsonAsync<GameView>($"/api/games/{game.Id}", Ct))!.RemovedMe);
        Assert.Equal("The host removed you from this game", await Refusal(await Post(guest, game.Id, GameEventType.PlayerJoin, new { name = "Guest" })));

        // the game stays open to everyone else, but not to the guest the host removed
        Assert.DoesNotContain(game.Id, await OpenGames(guestId));
        Assert.Contains(game.Id, await OpenGames(Guid.NewGuid()));

        var activity = (await host.GetFromJsonAsync<GameWithActivity>($"/api/games/{game.Id}", Ct))!.Activity;
        Assert.Equal(new ActivityView((int)ActivityType.Removed, "Guest"), activity[^1]);
    }

    [Fact]
    public async Task A_removal_names_the_seat_and_the_name_the_host_saw()
    {
        var host = api.Client(Guid.NewGuid());
        var guest = api.Client(Guid.NewGuid());
        var game = await Create(host);
        await Act(guest, game.Id, GameEventType.PlayerJoin, new { name = "Guest" });

        Assert.Equal("The seats changed; look again before removing anyone", await Refusal(await Post(host, game.Id, GameEventType.PlayerLeave, new { seat = 1, name = "Someone else" })));
        Assert.Equal("The seats changed; look again before removing anyone", await Refusal(await Post(host, game.Id, GameEventType.PlayerLeave, new { seat = 2, name = "Guest" })));
        Assert.Equal("Leave the game to give up your seat", await Refusal(await Post(host, game.Id, GameEventType.PlayerLeave, new { seat = 0, name = game.Players[0].Name })));
        Assert.Equal(2, (await host.GetFromJsonAsync<GameView>($"/api/games/{game.Id}", Ct))!.Players.Length);
    }

    [Fact]
    public async Task Only_the_host_removes_and_only_before_the_start()
    {
        var host = api.Client(Guid.NewGuid());
        var guest = api.Client(Guid.NewGuid());
        var other = api.Client(Guid.NewGuid());
        var game = await Create(host);
        await Act(guest, game.Id, GameEventType.PlayerJoin, new { name = "Guest" });
        await Act(other, game.Id, GameEventType.PlayerJoin, new { name = "Other" });

        Assert.Equal("Only the host can remove players", await Refusal(await Post(guest, game.Id, GameEventType.PlayerLeave, new { seat = 2, name = "Other" })));

        await Act(host, game.Id, GameEventType.StartGame, new { });
        Assert.Equal("Game has already started", await Refusal(await Post(host, game.Id, GameEventType.PlayerLeave, new { seat = 1, name = "Guest" })));
    }

    [Fact]
    public async Task The_host_removes_a_bot_by_its_seat_too()
    {
        var host = api.Client(Guid.NewGuid());
        var game = await Create(host);
        var seated = await Act(host, game.Id, GameEventType.PlayerJoin, new { name = "", bot = BotKind.Basic });

        var after = await Act(host, game.Id, GameEventType.PlayerLeave, new { seat = 1, name = seated.Players[1].Name });

        Assert.Single(after.Players);
        var activity = (await host.GetFromJsonAsync<GameWithActivity>($"/api/games/{game.Id}", Ct))!.Activity;
        Assert.Equal((int)ActivityType.Left, activity[^1].Type);
    }
}
