using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

/// <summary>Replayed games are kept between requests, but a game that has moved on is never served as it was.</summary>
public class GameReviewCacheTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record AccountGame(string Id, string Result);
    private record Stamp(int TileSet, int Played, int Won);
    private record AccountView(int Played, Stamp[] Stamps, AccountGame[] Games);
    private record GameView(string Id);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<AccountView> Account(HttpClient client) =>
        (await client.GetFromJsonAsync<AccountView>("/api/account", Ct))!;

    [Fact]
    public async Task A_game_that_moves_on_is_replayed_again()
    {
        var rowan = Guid.NewGuid();
        var ash = Guid.NewGuid();
        var host = api.Client(rowan);

        var created = await host.PostAsync($"/api/games/create/{(int)TileSet.Europe}", null, Ct);
        var id = (await created.Content.ReadFromJsonAsync<GameView>(Ct))!.Id;
        Assert.Equal("Waiting", Assert.Single((await Account(host)).Games).Result);

        var joined = await api.Client(ash).PostAsJsonAsync($"/api/games/{id}/act/{(int)GameEventType.PlayerJoin}", new { id = ash, name = "Ash" }, Ct);
        Assert.Equal(HttpStatusCode.OK, joined.StatusCode);
        var started = await host.PostAsJsonAsync($"/api/games/{id}/act/{(int)GameEventType.StartGame}", new { }, Ct);
        Assert.Equal(HttpStatusCode.OK, started.StatusCode);

        Assert.Equal("Playing", Assert.Single((await Account(host)).Games).Result);
    }

    [Fact]
    public async Task A_game_stored_after_the_first_load_counts()
    {
        var rowan = Guid.NewGuid();
        var client = api.Client(rowan);
        Assert.Equal(0, (await Account(client)).Played);

        await api.WithDatabase(db =>
        {
            db.Games.Add(GameSeeder.Won(TileSet.Europe, 0, rowan, Guid.NewGuid()).Stored);
            return db.SaveChangesAsync(Ct);
        });

        var account = await Account(client);
        Assert.Equal(1, account.Played);
        Assert.Equal(new Stamp((int)TileSet.Europe, 1, 1), Assert.Single(account.Stamps));
    }
}
