using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

public class TourApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record TourDeckView(string Id, string Name, int Kind, string[] Parents, int? TileSet, int Played, int Won, bool Visa);
    private record TourView(TourDeckView[] Decks);
    private record JoinableGame(string Id, int Region, int PlayerCount, DateTime LastActiveOn, int Mode);
    private record GameView(string Id, int TileSet, int Mode);
    private record Stamp(int TileSet, int Played, int Won);
    private record AccountView(int Played, int Won, Stamp[] Stamps);
    private record Problem(string? Detail);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private static async Task<T> Read<T>(HttpResponseMessage response) => (await response.Content.ReadFromJsonAsync<T>(Ct))!;

    private static Task<HttpResponseMessage> Create(HttpClient client, TileSet tileSet, GameMode? mode = null) =>
        client.PostAsync($"/api/games/create/{(int)tileSet}{(mode is { } m ? $"?mode={(int)m}" : "")}", null, Ct);

    private Task Store(params GameSeeder[] games) =>
        api.WithDatabase(db =>
        {
            db.Games.AddRange(games.Select(g => g.Stored));
            return db.SaveChangesAsync(Ct);
        });

    private static async Task<TourView> Tour(HttpClient client)
    {
        var response = await client.GetAsync("/api/tour", Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return await Read<TourView>(response);
    }

    [Fact]
    public async Task A_Grand_Tour_game_needs_a_visa_for_its_deck()
    {
        var client = api.Client(Guid.NewGuid());

        var refused = await Create(client, TileSet.Peru);

        Assert.Equal(HttpStatusCode.BadRequest, refused.StatusCode);
        Assert.Equal("Win a game on South America to get a visa for Peru.", (await Read<Problem>(refused)).Detail);
    }

    [Fact]
    public async Task Continents_and_Free_play_games_need_no_visa()
    {
        var client = api.Client(Guid.NewGuid());

        var continent = await Create(client, TileSet.Europe);
        var free = await Create(client, TileSet.Cusco, GameMode.FreePlay);

        Assert.Equal(HttpStatusCode.OK, continent.StatusCode);
        Assert.Equal((int)GameMode.GrandTour, (await Read<GameView>(continent)).Mode);
        Assert.Equal(HttpStatusCode.OK, free.StatusCode);
        Assert.Equal((int)GameMode.FreePlay, (await Read<GameView>(free)).Mode);
    }

    [Fact]
    public async Task Only_the_winner_of_a_Grand_Tour_game_gets_its_visas()
    {
        var winner = Guid.NewGuid();
        var loser = Guid.NewGuid();
        await Store(GameSeeder.Won(TileSet.SouthAmerica, 0, winner, loser));

        Assert.Equal(HttpStatusCode.OK, (await Create(api.Client(winner), TileSet.Peru)).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await Create(api.Client(loser), TileSet.Peru)).StatusCode);
    }

    [Fact]
    public async Task A_Free_play_win_earns_no_visa_or_stamp()
    {
        var me = Guid.NewGuid();
        await Store(GameSeeder.WonIn(GameMode.FreePlay, TileSet.SouthAmerica, 0, me, Guid.NewGuid()));
        var client = api.Client(me);

        Assert.Equal(HttpStatusCode.BadRequest, (await Create(client, TileSet.Peru)).StatusCode);
        var account = await Read<AccountView>(await client.GetAsync("/api/account", Ct));
        Assert.Equal(0, account.Played);
        Assert.Empty(account.Stamps);
    }

    [Fact]
    public async Task The_tour_shows_stamps_and_visas()
    {
        var me = Guid.NewGuid();
        await Store(GameSeeder.Won(TileSet.Europe, 0, me, Guid.NewGuid()), GameSeeder.Won(TileSet.Asia, 1, me, Guid.NewGuid()));

        var decks = (await Tour(api.Client(me))).Decks.ToDictionary(d => d.Id);

        Assert.Equal((1, 1), (decks["eu"].Played, decks["eu"].Won));
        Assert.Equal((1, 0), (decks["as"].Played, decks["as"].Won));
        Assert.True(decks["spain"].Visa);
        Assert.False(decks["istanbul"].Visa);
        Assert.False(decks["peru"].Visa);
        Assert.Equal((int)TileSet.France, decks["france"].TileSet);
        // a deck still being planned has no TileSet (once every deck is built, there is none left to check)
        if (GrandTour.Decks.FirstOrDefault(d => d.Planned) is { } planned)
        {
            Assert.Null(decks[planned.Id].TileSet);
        }
        Assert.Equal(["eu", "as"], decks["istanbul"].Parents);
    }

    [Fact]
    public async Task Open_Grand_Tour_games_on_decks_without_a_visa_are_left_out()
    {
        var host = Guid.NewGuid();
        var locked = GameSeeder.Joined(TileSet.Peru, GameSeeder.Fillers("P", 30), host);
        var free = GameSeeder.JoinedIn(GameMode.FreePlay, TileSet.Peru, GameSeeder.Fillers("P", 30), host);
        var continent = GameSeeder.Joined(TileSet.Africa, GameSeeder.Fillers("A", 30), host);
        await Store(locked, free, continent);

        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/games/joinable", Ct);
        var ids = (await Read<JoinableGame[]>(response)).ToDictionary(g => g.Id, g => g.Mode);

        Assert.DoesNotContain(locked.Stored.FriendlyId, ids.Keys);
        Assert.Equal((int)GameMode.FreePlay, ids[free.Stored.FriendlyId]);
        Assert.Equal((int)GameMode.GrandTour, ids[continent.Stored.FriendlyId]);
    }

    [Fact]
    public async Task Unstarted_games_idle_for_over_an_hour_are_not_offered()
    {
        var host = Guid.NewGuid();
        var fresh = GameSeeder.Joined(TileSet.Africa, GameSeeder.Fillers("A", 30), host);
        var idle = GameSeeder.Joined(TileSet.Asia, GameSeeder.Fillers("S", 30), host);
        fresh.LastActive(DateTime.UtcNow.AddMinutes(-50));
        idle.LastActive(DateTime.UtcNow.AddMinutes(-70));
        await Store(fresh, idle);

        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/games/joinable", Ct);
        var ids = (await Read<JoinableGame[]>(response)).Select(g => g.Id).ToList();

        Assert.Contains(fresh.Stored.FriendlyId, ids);
        Assert.DoesNotContain(idle.Stored.FriendlyId, ids);
    }

    [Fact]
    public async Task Joining_a_Grand_Tour_game_needs_a_visa_too()
    {
        var me = Guid.NewGuid();
        var game = GameSeeder.Joined(TileSet.Cusco, GameSeeder.Fillers("C", 30), Guid.NewGuid());
        await Store(game);

        var response = await api.Client(me).PostAsJsonAsync($"/api/games/{game.Stored.FriendlyId}/act/{(int)GameEventType.PlayerJoin}", new { id = me, name = "Me", template = 0 }, Ct);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("Win a game on Peru to get a visa for Cusco.", (await Read<Problem>(response)).Detail);
    }
}
