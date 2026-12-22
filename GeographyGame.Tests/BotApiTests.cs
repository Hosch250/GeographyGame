using GeographyGame.Games;
using GeographyGame.Games.Bots;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

public class BotApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record PlayerView(string Name, bool IsMe, int? Template, int? Bot, Guid? BotId);
    private record MeView(Tile?[] TileSet);
    private record GameView(string Id, int CurrentPlayerIndex, PlayerView[] Players, MeView? Me);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<GameView> Act(HttpClient client, string gameId, GameEventType type, object body)
    {
        var response = await client.PostAsJsonAsync($"/api/games/{gameId}/act/{(int)type}", body, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<GameView>(Ct))!;
    }

    [Fact]
    public async Task The_server_plays_a_bots_turns_by_itself()
    {
        BotRunner.MoveDelay = BotRunner.SeedingDelay = TimeSpan.Zero;
        var host = api.Client(Guid.NewGuid());
        var created = (await (await host.PostAsync($"/api/games/create/{(int)TileSet.Europe}", null, Ct)).Content.ReadFromJsonAsync<GameView>(Ct))!;

        var seated = await Act(host, created.Id, GameEventType.PlayerJoin, new { name = "", bot = BotKind.Counting });
        Assert.Equal("Advanced bot", seated.Players[1].Name);
        Assert.Equal((int)BotKind.Counting, seated.Players[1].Bot);
        Assert.NotNull(seated.Players[1].BotId);
        Assert.Null(seated.Players[0].BotId);

        await Act(host, created.Id, GameEventType.StartGame, new { });

        // the host seeds a stop; the bot then seeds its own and hands the turn back without anyone asking
        await Act(host, created.Id, GameEventType.DrawTile, new { drawFrom = "Deck" });
        await Act(host, created.Id, GameEventType.PlayTile, new { atIndex = 0 });
        GameView game;
        var waited = 0;
        do
        {
            await Task.Delay(50, Ct);
            game = (await host.GetFromJsonAsync<GameView>($"/api/games/{created.Id}", Ct))!;
        }
        while (game.CurrentPlayerIndex != 0 && waited++ < 200);

        Assert.Equal(0, game.CurrentPlayerIndex);
    }

    [Fact]
    public async Task Only_the_host_seats_a_bot()
    {
        var host = api.Client(Guid.NewGuid());
        var guest = api.Client(Guid.NewGuid());
        var created = (await (await host.PostAsync($"/api/games/create/{(int)TileSet.Europe}", null, Ct)).Content.ReadFromJsonAsync<GameView>(Ct))!;
        await Act(guest, created.Id, GameEventType.PlayerJoin, new { name = "Guest" });

        var refused = await guest.PostAsJsonAsync($"/api/games/{created.Id}/act/{(int)GameEventType.PlayerJoin}", new { name = "", bot = BotKind.Basic }, Ct);

        Assert.Equal(HttpStatusCode.BadRequest, refused.StatusCode);
    }
}
