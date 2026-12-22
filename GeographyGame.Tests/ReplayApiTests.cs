using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

public class ReplayApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record PlayerView(string Name, bool IsMe);
    private record TileView(string Iso);
    private record FrameView(int Turn, int? Player, int?[][] Routes, int?[] Hands, int[][] Discards, int[]? Deck, int DeckCount);
    private record ReplayView(string Id, PlayerView[] Players, int WinningPlayerIndex, TileView[] Tiles, FrameView[] Frames);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private async Task<string> Store(Database.Models.Game game)
    {
        await api.WithDatabase(db =>
        {
            db.Games.Add(game);
            return db.SaveChangesAsync(Ct);
        });
        return game.FriendlyId;
    }

    [Fact]
    public async Task A_won_game_replays_with_every_route_shown_to_anyone_who_opens_it()
    {
        var host = Guid.NewGuid();
        var other = Guid.NewGuid();
        var id = await Store(GameSeeder.Won(TileSet.Europe, 1, host, other).Stored);

        // someone who didn't play can open it too, as they can the game
        var watcher = await api.Client(Guid.NewGuid()).GetFromJsonAsync<ReplayView>($"/api/games/{id}/replay", Ct);
        var player = await api.Client(other).GetFromJsonAsync<ReplayView>($"/api/games/{id}/replay", Ct);

        Assert.Equal(id, watcher!.Id);
        Assert.All(watcher.Players, p => Assert.False(p.IsMe));
        Assert.Equal([false, true], player!.Players.Select(p => p.IsMe));
        Assert.Equal(1, watcher.WinningPlayerIndex);

        // the start, then a draw and a play for each stop the two routes fill while dealing
        Assert.Equal(1 + 2 * 2 * Game.HandSize, watcher.Frames.Length);
        Assert.All(watcher.Frames, f => Assert.Equal(0, f.Turn));
        var last = watcher.Frames[^1];
        Assert.All(last.Routes, route => Assert.All(route, t => Assert.NotNull(t)));
        // the first frame sends the deck whole; draws from the top after it send only how many are left
        var deck = watcher.Frames[0].Deck!;
        Assert.Equal(deck.Length, watcher.Frames[0].DeckCount);
        Assert.All(deck, i => Assert.InRange(i, 0, watcher.Tiles.Length - 1));
        Assert.All(watcher.Frames.Skip(1), f => Assert.Null(f.Deck));
        // the deal took 20 from the top, and revealing the three discard piles three more
        Assert.Equal(deck.Length - 2 * Game.HandSize - 3, last.DeckCount);
    }

    [Fact]
    public async Task A_game_still_being_played_has_no_replay()
    {
        var host = Guid.NewGuid();
        var seeder = GameSeeder.Joined(TileSet.Europe, GameSeeder.Fillers("T", 40), host, Guid.NewGuid());
        seeder.Record(host, GameEventType.StartGame, new StartGameEvent());
        var id = await Store(seeder.Stored);

        var response = await api.Client(host).GetAsync($"/api/games/{id}/replay", Ct);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task An_unknown_game_has_no_replay()
    {
        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/games/nope/replay", Ct);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
