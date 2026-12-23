using GeographyGame.Database;
using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

public class AchievementApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record Earned(string Id, string GameId, DateTime On, string? Why, int? Deck);
    private record Progress(string Id, int Have, int Need, int? Deck, string[]? Done);
    private record DawnPair(int TileSet, string Morning, string Evening);
    private record Hints(int[] EarlyBird, int[] NightOwl, DawnPair[] DawnToDusk);
    private record Achievements(Earned[] Earned, Progress[] Progress, Hints Hints);
    private record AccountView(int Played, Achievements Achievements);
    private record GameAchievements(Earned[] Earned, Progress? Nearly);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<T> Get<T>(HttpClient client, string url)
    {
        var response = await client.GetAsync(url, Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<T>(Ct))!;
    }

    private Task Store(params GameSeeder[] games) =>
        api.WithDatabase(db =>
        {
            db.Games.AddRange(games.Select(g => g.Stored));
            return db.SaveChangesAsync(Ct);
        });

    [Fact]
    public async Task The_account_lists_the_achievements_earned_with_progress_on_the_rest()
    {
        var rowan = Guid.NewGuid();
        var game = GameSeeder.Won(TileSet.Europe, 0, rowan, Guid.NewGuid(), Guid.NewGuid(), Guid.NewGuid());
        await Store(game);

        var achievements = (await Get<AccountView>(api.Client(rowan), "/api/account")).Achievements;

        // the seeded chain has one copy of each place, so it's off the beaten track too
        Assert.Equal(["first", "clean", "express", "house", "offbeat"], achievements.Earned.Select(e => e.Id));
        Assert.All(achievements.Earned, e => Assert.Equal(game.Game.Id.ToTinyUuid(), e.GameId));
        Assert.Contains(achievements.Progress, p => p is { Id: "globe", Have: 1, Need: 6 });
        Assert.Contains(achievements.Progress, p => p is { Id: "local", Have: 1, Need: 3, Deck: (int)TileSet.Europe });
        Assert.NotEmpty(achievements.Hints.DawnToDusk);
    }

    [Fact]
    public async Task A_game_lists_what_it_earned_the_player_and_what_they_are_closest_to()
    {
        var rowan = Guid.NewGuid();
        var ash = Guid.NewGuid();
        var first = GameSeeder.Won(TileSet.Europe, 1, rowan, ash);
        await Store(first);
        var second = GameSeeder.Won(TileSet.Europe, 0, rowan, ash);
        await Store(second);

        var earned = await Get<GameAchievements>(api.Client(rowan), $"/api/games/{second.Game.Id.ToTinyUuid()}/achievements");

        // the first stamp came from the first game; Ash won that one, so this win is Rowan's first off the beaten track
        Assert.Equal(["clean", "express", "offbeat"], earned.Earned.Select(e => e.Id));
        Assert.Equal(new Progress("local", 2, 3, (int)TileSet.Europe, null), earned.Nearly);
    }

    [Fact]
    public async Task Free_play_games_earn_no_achievements()
    {
        var rowan = Guid.NewGuid();
        var game = GameSeeder.WonIn(GameMode.FreePlay, TileSet.Europe, 0, rowan, Guid.NewGuid());
        await Store(game);

        var earned = await Get<GameAchievements>(api.Client(rowan), $"/api/games/{game.Game.Id.ToTinyUuid()}/achievements");

        Assert.Empty(earned.Earned);
        Assert.Empty((await Get<AccountView>(api.Client(rowan), "/api/account")).Achievements.Earned);
    }

    [Fact]
    public async Task An_unknown_game_is_not_found()
    {
        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/games/nope/achievements", Ct);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
