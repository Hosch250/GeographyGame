using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

/// <summary>Goal cards over the API: turning them on, the offer, keeping one, and who sees which goal.</summary>
public class GoalApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record ProgressView(bool Met, double Have, double Need, string[] Counting);
    private record GoalView(string Id, string Family, string Icon, string Title, string Rule, string LookIn, double Rate, ProgressView? Progress, bool RouteComplete);
    private record MeView(int[] NextActionTypes, GoalView? Goal, GoalView[]? GoalOffer);
    private record PlayerView(string Name, bool IsMe, GoalView? Goal);
    private record ActivityView(int Type, int? Player, string? Goal);
    private record GameView(string Id, bool GoalsOn, MeView? Me, PlayerView[] Players, ActivityView[] Activity);
    private record Problem(string Detail);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static Task<HttpResponseMessage> Create(HttpClient host, TileSet tileSet, string query) =>
        host.PostAsync($"/api/games/create/{(int)tileSet}{query}", null, Ct);

    private static async Task<GameView> Act(HttpClient client, string gameId, GameEventType type, object body)
    {
        var response = await client.PostAsJsonAsync($"/api/games/{gameId}/act/{(int)type}", body, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<GameView>(Ct))!;
    }

    private static async Task<string> Refusal(HttpResponseMessage response)
    {
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<Problem>(Ct))!.Detail;
    }

    private static async Task<GameView> Get(HttpClient client, string gameId) =>
        (await client.GetFromJsonAsync<GameView>($"/api/games/{gameId}", Ct))!;

    [Fact]
    public async Task Each_player_is_offered_three_goals_and_only_they_see_the_one_they_keep()
    {
        var host = api.Client(Guid.NewGuid());
        var guest = api.Client(Guid.NewGuid());
        var created = (await (await Create(host, TileSet.Europe, "?goals=true")).Content.ReadFromJsonAsync<GameView>(Ct))!;
        Assert.True(created.GoalsOn);
        Assert.Contains((int)GameEventType.SetGoals, created.Me!.NextActionTypes);

        await Act(guest, created.Id, GameEventType.PlayerJoin, new { name = "Guest" });
        var started = await Act(host, created.Id, GameEventType.StartGame, new { });

        var offer = started.Me!.GoalOffer!;
        Assert.Equal(3, offer.Length);
        Assert.Equal(3, offer.Select(g => g.Family).Distinct().Count());
        Assert.All(offer, g =>
        {
            Assert.DoesNotContain("{N}", g.Rule);
            Assert.InRange(g.Rate, 10, 70);
            Assert.Null(g.Progress);
        });
        Assert.Null(started.Me.Goal);
        Assert.Equal([(int)GameEventType.ChooseGoal], started.Me.NextActionTypes);

        var kept = await Act(host, created.Id, GameEventType.ChooseGoal, new { goal = offer[1].Id });
        Assert.Null(kept.Me!.GoalOffer);
        Assert.Equal(offer[1].Id, kept.Me.Goal!.Id);
        Assert.Equal(offer[1].Rule, kept.Me.Goal.Rule);
        Assert.False(kept.Me.Goal.Progress!.Met);
        Assert.Equal(0, kept.Me.Goal.Progress.Have);
        Assert.Equal([(int)GameEventType.DrawTile], kept.Me.NextActionTypes);
        Assert.Equal(offer[1].Id, kept.Activity.Last(a => a.Type == (int)ActivityType.ChoseGoal).Goal);

        // the guest sees that the host chose, never what; nor anyone's goal in the seats before the end
        var seen = await Get(guest, created.Id);
        var chose = seen.Activity.Last(a => a.Type == (int)ActivityType.ChoseGoal);
        Assert.Equal(0, chose.Player);
        Assert.Null(chose.Goal);
        Assert.All(seen.Players, p => Assert.Null(p.Goal));
        Assert.Equal(3, seen.Me!.GoalOffer!.Length);
        Assert.Empty(seen.Me.GoalOffer.Select(g => g.Id).Intersect(offer.Select(g => g.Id)));
    }

    [Fact]
    public async Task The_host_turns_goals_on_in_the_waiting_room()
    {
        var host = api.Client(Guid.NewGuid());
        var created = (await (await Create(host, TileSet.Africa, "")).Content.ReadFromJsonAsync<GameView>(Ct))!;
        Assert.False(created.GoalsOn);

        var on = await Act(host, created.Id, GameEventType.SetGoals, new { on = true });
        Assert.True(on.GoalsOn);

        var guest = api.Client(Guid.NewGuid());
        await Act(guest, created.Id, GameEventType.PlayerJoin, new { name = "Guest" });
        Assert.Equal("Only the host can turn goal cards on or off",
            await Refusal(await guest.PostAsJsonAsync($"/api/games/{created.Id}/act/{(int)GameEventType.SetGoals}", new { on = false }, Ct)));
    }

    [Fact]
    public async Task Goals_are_refused_on_a_deck_that_is_not_a_continent()
    {
        var host = api.Client(Guid.NewGuid());
        var refused = await Create(host, TileSet.Tokyo, $"?goals=true&mode={(int)GameMode.FreePlay}");

        Assert.Equal("Goal cards are only played on continent decks", await Refusal(refused));
    }
}
