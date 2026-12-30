using GeographyGame.Database;
using GeographyGame.Games;
using System.Net;

namespace GeographyGame.Tests;

/// <summary>
/// The pages link previews and search engines read: the client's page with each path's title, description, picture
/// and text filled in (SitePages), from GeographyGame.Client/wwwroot/site/decks.json and the guidebook facts.
/// </summary>
public class SitePageTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private async Task<(HttpStatusCode Status, string Html)> Get(string path)
    {
        var response = await api.Client(null).GetAsync(path, Ct);
        return (response.StatusCode, await response.Content.ReadAsStringAsync(Ct));
    }

    [Fact]
    public async Task A_deck_page_previews_the_deck_and_lists_its_places()
    {
        var (status, html) = await Get("/deck/silkroad");

        Assert.Equal(HttpStatusCode.OK, status);
        Assert.Contains("<title>Silk Road · Geo.Games</title>", html);
        Assert.Contains("<meta property=\"og:title\" content=\"Silk Road · Geo.Games\" />", html);
        Assert.Contains("<meta property=\"og:image\" content=\"https://localhost/og/silkroad.png\" />", html);
        Assert.Contains("<link rel=\"canonical\" href=\"https://localhost/deck/silkroad\" />", html);
        Assert.Contains("<h1>Silk Road</h1>", html);
        Assert.Contains("<a href=\"/?at=silkroad\">Play this deck</a>", html);
        // a place with its guidebook line, and no moves ($ codes) among the places
        Assert.Contains("<strong>Hagia Sophia</strong>: Built as a cathedral by Justinian in 537", html);
        Assert.DoesNotContain("<strong>$", html);
        Assert.Contains("<a href=\"/deck/samarkand\">", html);
        Assert.Contains("<div id=\"root\"><main class=\"site-page\">", html);
    }

    [Fact]
    public async Task A_deck_by_its_number_or_tour_id_names_its_slug_as_the_page()
    {
        var (_, byNumber) = await Get($"/deck/{(int)TileSet.SilkRoad}");
        var (_, continent) = await Get("/deck/eu");

        Assert.Contains("<link rel=\"canonical\" href=\"https://localhost/deck/silkroad\" />", byNumber);
        Assert.Contains("<link rel=\"canonical\" href=\"https://localhost/deck/europe\" />", continent);
        Assert.Contains("<a href=\"/?at=eu\">Play this deck</a>", continent);
    }

    [Fact]
    public async Task A_past_deck_plays_in_the_past()
    {
        var (_, html) = await Get("/deck/rom117");

        Assert.Contains("<a href=\"/?era=then&amp;at=rom117\">Play this deck</a>", html);
        Assert.Contains("Empire, AD 117", html);
    }

    [Fact]
    public async Task An_unknown_deck_is_not_found_and_not_indexed()
    {
        var (status, html) = await Get("/deck/atlantis");

        Assert.Equal(HttpStatusCode.NotFound, status);
        Assert.Contains("<meta name=\"robots\" content=\"noindex\" />", html);
    }

    [Fact]
    public async Task A_game_link_previews_its_deck_but_not_its_players()
    {
        var host = Guid.NewGuid();
        var game = GameSeeder.Joined(TileSet.SilkRoad, GameSeeder.Fillers("T", 30), host);
        await api.WithDatabase(db =>
        {
            db.Games.Add(game.Stored);
            return db.SaveChangesAsync(Ct);
        });

        var (status, html) = await Get($"/{game.Stored.Id.ToTinyUuid()}");
        var (_, replay) = await Get($"/{game.Stored.Id.ToTinyUuid()}/replay");

        Assert.Equal(HttpStatusCode.OK, status);
        Assert.Contains("<title>Join a game of Silk Road · Geo.Games</title>", html);
        Assert.Contains("content=\"https://localhost/og/silkroad.png\"", html);
        Assert.Contains("<meta name=\"robots\" content=\"noindex\" />", html);
        Assert.DoesNotContain($"P{host.ToString()[..4]}", html);
        Assert.Contains("<title>A game of Silk Road · Geo.Games</title>", replay);
    }

    [Fact]
    public async Task A_link_to_no_game_previews_the_site()
    {
        var (status, html) = await Get($"/{Guid.NewGuid().ToTinyUuid()}");

        Assert.Equal(HttpStatusCode.OK, status);
        Assert.Contains("content=\"https://localhost/og/default.png\"", html);
    }

    [Fact]
    public async Task The_home_page_lists_every_deck()
    {
        var (_, html) = await Get("/");

        Assert.Contains("<title>Geo.Games: a geography board game</title>", html);
        Assert.Contains("<a href=\"/deck/pakistan\">Pakistan</a>", html);
        Assert.Contains("<a href=\"/deck/rom117\">", html);
    }

    [Fact]
    public async Task The_sitemap_lists_every_deck_page_and_robots_points_to_it()
    {
        var (_, sitemap) = await Get("/sitemap.xml");
        var (_, robots) = await Get("/robots.txt");

        Assert.Contains("<loc>https://localhost/deck/north-america</loc>", sitemap);
        Assert.Contains("<loc>https://localhost/deck/silkroad</loc>", sitemap);
        Assert.Contains("Sitemap: https://localhost/sitemap.xml", robots);
        Assert.Contains("Disallow: /api/", robots);
    }

    [Fact]
    public async Task An_unknown_api_path_is_not_the_page()
    {
        var (status, html) = await Get("/api/nothing-here");

        Assert.Equal(HttpStatusCode.NotFound, status);
        Assert.DoesNotContain("<html", html);
    }
}
