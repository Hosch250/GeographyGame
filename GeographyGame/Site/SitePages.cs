using System.Text;
using System.Text.RegularExpressions;
using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Decks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Net.Http.Headers;

namespace GeographyGame;

/// <summary>
/// The client's page, served for every path that isn't the API or a file, with what a link preview or a search engine
/// reads filled in: the title, a description and a picture (og: and twitter: tags), and in the root element the page's
/// text as plain HTML. React replaces that text when the app starts, so players see the app as before; a reader that
/// runs no script sees a page about the deck. Game links say which deck the game is on and nothing about its players.
/// </summary>
public static partial class SitePages
{
    private const string SiteName = "Geo.Games";
    private const string Tagline = "A geography board game: chain borders, plan trips and walk trails. Play free online.";

    /// <summary>The page when the client isn't built here (in development Vite serves it): the tags and text alone.</summary>
    private const string Shell = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\" />\n<title>Geo.Games</title>\n</head>\n<body>\n<div id=\"root\"></div>\n</body>\n</html>\n";

    /// <summary>Styles the text the page shows before the app starts, so it doesn't flash up unstyled.</summary>
    private const string Style =
        "<style>.site-page{max-width:46rem;margin:0 auto;padding:2rem 1.25rem;font-family:\"Segoe UI\",system-ui,sans-serif;" +
        "color:#e8eef7;background:#132238;line-height:1.5}.site-page a{color:#f5b13d}.site-page .kind{color:#f5b13d;font-weight:600}" +
        ".site-page nav{font-size:.9rem;opacity:.8}.site-page li{margin:.2rem 0}</style>";

    public static IServiceCollection AddSitePages(this IServiceCollection services) => services.AddSingleton<SiteData>();

    public static void MapSitePages(this WebApplication app)
    {
        app.MapGet("/robots.txt", (HttpContext context) =>
            Results.Text($"User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: {BaseUrl(context)}/sitemap.xml\n", "text/plain"));

        app.MapGet("/sitemap.xml", (HttpContext context, SiteData site) =>
        {
            var root = BaseUrl(context);
            var xml = new StringBuilder("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");
            foreach (var path in new[] { "/", "/guide", "/atlas" }.Concat(site.All.Select(d => $"/deck/{d.Slug}")))
            {
                xml.Append("  <url><loc>").Append(Encode(root + path)).Append("</loc></url>\n");
            }
            xml.Append("</urlset>\n");
            return Results.Text(xml.ToString(), "application/xml");
        });

        app.MapFallback(async (HttpContext context, SiteData site, ISqlContext db) =>
        {
            var path = context.Request.Path;
            if (path.StartsWithSegments("/api") || path.StartsWithSegments("/gameHub"))
            {
                return Results.NotFound();
            }

            var (page, status) = await PageForAsync(path.Value ?? "/", site, db);
            context.Response.Headers[HeaderNames.CacheControl] = "no-cache";
            return Results.Content(Render(site.Index ?? Shell, page, BaseUrl(context)), "text/html; charset=utf-8", Encoding.UTF8, status);
        });
    }

    /// <summary>What one page says: its tags and the text in its root element.</summary>
    private sealed record Page(string Title, string Description, string Path, string Image, string Body, bool Index = true);

    private static async Task<(Page Page, int Status)> PageForAsync(string path, SiteData site, ISqlContext db)
    {
        var parts = path.Trim('/').Split('/', StringSplitOptions.RemoveEmptyEntries);
        switch (parts)
        {
            case []:
                return (Home(site), 200);
            case ["deck", var key]:
                return site.Find(key) is { } deck ? (DeckPage(deck, site), 200) : (NotFound(path), 404);
            case ["atlas"]:
                return (Simple("The atlas", "Every country in the game on one map: its borders, flags, facts and the decks it is in.", path), 200);
            case ["guide"]:
                return (Simple("How to play", "How to play Geo.Games: chain countries border to border, plan a trip's days or walk a trail's stages.", path), 200);
            case ["account" or "feedback"]:
                return (Simple(SiteName, Tagline, path) with { Index = false }, 200);
            case [var id] when id.TryFromTinyUuid(out var gameId):
                return (await GamePageAsync(gameId, path, replay: false, site, db), 200);
            case [var id, "replay"] when id.TryFromTinyUuid(out var gameId):
                return (await GamePageAsync(gameId, path, replay: true, site, db), 200);
            default:
                return (Simple(SiteName, Tagline, path) with { Index = false }, 200);
        }
    }

    private static Page Home(SiteData site)
    {
        var body = new StringBuilder();
        body.Append("<h1>Geo.Games</h1><p>").Append(Encode(Tagline)).Append("</p>");
        foreach (var (era, heading) in new[] { ("now", "Today"), ("then", "The past") })
        {
            var decks = site.All.Where(d => d.Era == era).ToList();
            if (decks.Count == 0)
            {
                continue;
            }

            body.Append("<h2>").Append(heading).Append("</h2>");
            foreach (var kind in decks.Select(d => d.Kind).Distinct())
            {
                body.Append("<h3>").Append(Encode(Plural(kind))).Append("</h3><ul>");
                foreach (var deck in decks.Where(d => d.Kind == kind))
                {
                    body.Append("<li>").Append(Link(deck)).Append(": ").Append(Encode(deck.Blurb)).Append("</li>");
                }
                body.Append("</ul>");
            }
        }
        return new Page($"{SiteName}: a geography board game", Tagline, "/", "/og/default.png", body.ToString());
    }

    private static Page DeckPage(SiteDeck deck, SiteData site)
    {
        var places = site.Places(deck);
        var tiles = DeckContents.For((TileSet)deck.TileSet) ?? [];
        var body = new StringBuilder();

        body.Append("<nav><a href=\"/\">Geo.Games</a>");
        foreach (var parent in site.Parents(deck))
        {
            body.Append(" › ").Append(Link(parent));
        }
        body.Append("</nav>");
        body.Append("<h1>").Append(Encode(deck.Name)).Append("</h1>");
        body.Append("<p class=\"kind\">").Append(Encode(KindLine(deck))).Append("</p>");
        body.Append("<p>").Append(Encode(Sentence(deck.Blurb))).Append("</p>");
        body.Append("<p><a href=\"").Append(Encode(PlayLink(deck))).Append("\">Play this deck</a></p>");

        // each place once: a deck holds several copies of some, and the moves ($ codes) aren't places
        var shown = tiles.Where(t => !t.ISO.StartsWith('$')).DistinctBy(t => t.ISO).ToList();
        if (shown.Count > 0)
        {
            body.Append("<h2>").Append(shown.Count).Append(" places in the deck</h2><ul>");
            foreach (var tile in shown)
            {
                var place = places.GetValueOrDefault(tile.ISO);
                body.Append("<li><strong>").Append(Encode(place?.Name ?? tile.Name)).Append("</strong>");
                if (place?.Blurb is { } blurb)
                {
                    body.Append(": ").Append(Encode(blurb));
                }
                body.Append("</li>");
            }
            body.Append("</ul>");
        }

        var related = site.Parents(deck).Concat(site.Children(deck)).DistinctBy(d => d.TileSet).ToList();
        if (related.Count > 0)
        {
            body.Append("<h2>Related decks</h2><ul>");
            foreach (var other in related)
            {
                body.Append("<li>").Append(Link(other)).Append(": ").Append(Encode(other.Blurb)).Append("</li>");
            }
            body.Append("</ul>");
        }

        var description = $"{Sentence(deck.Blurb)} {KindLine(deck)} deck in {SiteName}, a geography board game you can play free online.";
        return new Page($"{deck.Name} · {SiteName}", description, $"/deck/{deck.Slug}", $"/og/{deck.Slug}.png", body.ToString());
    }

    /// <summary>A game's link: which deck it is on, so a shared invitation previews as that deck. Never who is playing.</summary>
    private static async Task<Page> GamePageAsync(Guid gameId, string path, bool replay, SiteData site, ISqlContext db)
    {
        var data = await db.Games
            .Where(g => g.Id == gameId)
            .SelectMany(g => g.Events.Where(e => e.EventType == (int)GameEventType.CreateGame).Select(e => e.EventData))
            .FirstOrDefaultAsync();
        var deck = data is null ? null : site.ByTileSet((int)data.FromJsonDocument<CreateGameEvent>().TileSet);
        if (deck is null)
        {
            return Simple(SiteName, Tagline, path) with { Index = false };
        }

        var title = replay ? $"A game of {deck.Name} · {SiteName}" : $"Join a game of {deck.Name} · {SiteName}";
        var description = replay
            ? $"Watch a game on the {deck.Name} deck, move by move. {Sentence(deck.Blurb)}"
            : $"You're invited to a game on the {deck.Name} deck. {Sentence(deck.Blurb)} Play free online.";
        var body = $"<h1>{Encode(title)}</h1><p>{Encode(description)}</p><p>{Link(deck)}</p>";
        return new Page(title, description, path, $"/og/{deck.Slug}.png", body, Index: false);
    }

    private static Page Simple(string title, string description, string path) =>
        new(title == SiteName ? title : $"{title} · {SiteName}", description, path, "/og/default.png",
            $"<h1>{Encode(title)}</h1><p>{Encode(description)}</p><p><a href=\"/\">Play Geo.Games</a></p>");

    private static Page NotFound(string path) =>
        Simple("Deck not found", "There's no deck at this address. Pick one on the home page.", path) with { Index = false };

    /// <summary>The client's page with <paramref name="page"/>'s tags in place of its title and its text in the root.</summary>
    private static string Render(string index, Page page, string root)
    {
        var url = root + page.Path;
        var image = root + page.Image;
        var head = new StringBuilder();
        head.Append("<title>").Append(Encode(page.Title)).Append("</title>\n");
        head.Append("    <meta name=\"description\" content=\"").Append(Encode(page.Description)).Append("\" />\n");
        if (page.Index)
        {
            head.Append("    <link rel=\"canonical\" href=\"").Append(Encode(url)).Append("\" />\n");
        }
        else
        {
            head.Append("    <meta name=\"robots\" content=\"noindex\" />\n");
        }
        foreach (var (property, content) in new[]
        {
            ("og:site_name", SiteName), ("og:type", "website"), ("og:title", page.Title), ("og:description", page.Description),
            ("og:url", url), ("og:image", image), ("og:image:width", "1200"), ("og:image:height", "630"),
        })
        {
            head.Append("    <meta property=\"").Append(property).Append("\" content=\"").Append(Encode(content)).Append("\" />\n");
        }
        head.Append("    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n");
        head.Append("    ").Append(Style);

        var html = TitleTag().Replace(index, _ => head.ToString(), 1);
        return RootTag().Replace(html, _ => $"<div id=\"root\"><main class=\"site-page\">{page.Body}</main></div>", 1);
    }

    /// <summary>
    /// The address links and pictures are given at: Site:PublicUrl when it's set, else the one the request came to.
    /// </summary>
    private static string BaseUrl(HttpContext context) =>
        context.RequestServices.GetRequiredService<IConfiguration>()["Site:PublicUrl"]?.TrimEnd('/')
        ?? $"{context.Request.Scheme}://{context.Request.Host}{context.Request.PathBase}";

    private static string PlayLink(SiteDeck deck) => deck.Era == "then" ? $"/?era=then&at={deck.Id}" : $"/?at={deck.Id}";

    private static string Link(SiteDeck deck) => $"<a href=\"/deck/{Encode(deck.Slug)}\">{Encode(deck.Name)}</a>";

    private static string KindLine(SiteDeck deck) => deck.Year is { } year ? $"{deck.Kind}, {YearText(year)}" : deck.Kind;

    private static string YearText(int year) => year < 0 ? $"{-year} BC" : year < 1000 ? $"AD {year}" : $"{year}";

    private static string Plural(string kind) => kind switch
    {
        "Country" => "Countries",
        "Journey" => "Journeys",
        _ => kind + "s",
    };

    private static string Sentence(string text) => text.EndsWith('.') || text.EndsWith('!') || text.EndsWith('?') ? text : text + ".";

    /// <summary>Escapes what HTML reads as markup, leaving other characters (·, accents) as they are: the page is UTF-8.</summary>
    private static string Encode(string text) =>
        text.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;").Replace("\"", "&quot;").Replace("'", "&#39;");

    [GeneratedRegex("<title>.*?</title>", RegexOptions.Singleline)]
    private static partial Regex TitleTag();

    [GeneratedRegex("<div id=\"root\">\\s*</div>")]
    private static partial Regex RootTag();
}
