using System.Collections.Concurrent;
using System.Text.Json;
using Microsoft.Extensions.FileProviders;

namespace GeographyGame;

/// <summary>A deck as the public pages describe it: one entry of site/decks.json.</summary>
public sealed record SiteDeck(
    int TileSet,
    string Slug,
    string Id,
    string Era,
    string Name,
    string Kind,
    string Blurb,
    int? Year,
    string[] Parents,
    string? Facts,
    string[] Countries);

/// <summary>A place's guidebook line: its name and one sentence about it.</summary>
public sealed record SitePlace(string Name, string? Blurb);

/// <summary>
/// What the public pages say about the decks, read from the built client: site/decks.json (written by
/// tools/site/export-site.mjs) and the guidebook facts. A published server finds them in its web root, as does one in
/// development; in tests, which have no web root, they come from the client project's own.
/// </summary>
public sealed class SiteData
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    private readonly IFileProvider files;
    private readonly Lazy<Decks> decks;
    private readonly ConcurrentDictionary<string, IReadOnlyDictionary<string, SitePlace>> facts = new();

    public SiteData(IWebHostEnvironment env)
    {
        files = env.WebRootFileProvider.GetFileInfo("site/decks.json").Exists
            ? env.WebRootFileProvider
            : Directory.Exists(ClientRoot(env))
                ? new PhysicalFileProvider(ClientRoot(env))
                : new NullFileProvider();
        decks = new(LoadDecks);
        Index = files.GetFileInfo("index.html") is { Exists: true } index ? ReadText(index) : null;
    }

    private static string ClientRoot(IWebHostEnvironment env) =>
        Path.GetFullPath(Path.Combine(env.ContentRootPath, "..", "GeographyGame.Client", "wwwroot"));

    /// <summary>The client's page, or null where the client isn't there.</summary>
    public string? Index { get; }

    public IReadOnlyList<SiteDeck> All => decks.Value.List;

    /// <summary>A deck by its slug, its tour id or its tile set's number.</summary>
    public SiteDeck? Find(string key) =>
        decks.Value.ByKey.TryGetValue(key, out var deck) ? deck
        : int.TryParse(key, out var tileSet) ? ByTileSet(tileSet)
        : null;

    public SiteDeck? ByTileSet(int tileSet) => decks.Value.ByTileSet.GetValueOrDefault(tileSet);

    /// <summary>The decks one level under <paramref name="deck"/> in the Grand Tour.</summary>
    public IEnumerable<SiteDeck> Children(SiteDeck deck) => All.Where(d => d.Era == deck.Era && d.Parents.Contains(deck.Id));

    /// <summary>The decks <paramref name="deck"/> sits under, in its own era.</summary>
    public IEnumerable<SiteDeck> Parents(SiteDeck deck) =>
        deck.Parents.Select(id => All.FirstOrDefault(d => d.Id == id && d.Era == deck.Era) ?? All.FirstOrDefault(d => d.Id == id)).OfType<SiteDeck>();

    /// <summary>The guidebook's places for <paramref name="deck"/> by code: its own facts, or a continent's countries.</summary>
    public IReadOnlyDictionary<string, SitePlace> Places(SiteDeck deck)
    {
        var file = deck.Facts is { } name ? $"destination-facts/{name}.json" : deck.Kind == "Continent" ? $"country-facts/{deck.Slug}.json" : null;
        return file is null ? new Dictionary<string, SitePlace>() : facts.GetOrAdd(file, LoadPlaces);
    }

    private IReadOnlyDictionary<string, SitePlace> LoadPlaces(string file)
    {
        var places = new Dictionary<string, SitePlace>();
        if (files.GetFileInfo(file) is not { Exists: true } info)
        {
            return places;
        }

        using var stream = info.CreateReadStream();
        using var doc = JsonDocument.Parse(stream);
        if (!doc.RootElement.TryGetProperty("tiles", out var tiles))
        {
            return places;
        }

        foreach (var tile in tiles.EnumerateObject())
        {
            var name = Text(tile.Value, "name");
            var blurb = Text(tile.Value, "blurb");
            if (name is not null)
            {
                places[tile.Name] = new SitePlace(name, string.IsNullOrWhiteSpace(blurb) ? null : blurb);
            }
        }
        return places;
    }

    private static string? Text(JsonElement tile, string property) =>
        tile.ValueKind == JsonValueKind.Object && tile.TryGetProperty(property, out var value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;

    private Decks LoadDecks()
    {
        if (files.GetFileInfo("site/decks.json") is not { Exists: true } info)
        {
            return new Decks([]);
        }

        using var stream = info.CreateReadStream();
        var file = JsonSerializer.Deserialize<DecksFile>(stream, Json);
        return new Decks(file?.Decks ?? []);
    }

    private static string ReadText(IFileInfo info)
    {
        using var reader = new StreamReader(info.CreateReadStream());
        return reader.ReadToEnd();
    }

    private sealed record DecksFile(SiteDeck[] Decks);

    private sealed class Decks(SiteDeck[] list)
    {
        public SiteDeck[] List { get; } = list;

        // slugs first, so a tour id that is also another deck's slug still finds that deck by its slug
        public Dictionary<string, SiteDeck> ByKey { get; } = list
            .SelectMany(d => new[] { (Key: d.Slug, Deck: d, Rank: 0), (Key: d.Id, Deck: d, Rank: d.Era == "now" ? 1 : 2) })
            .OrderBy(e => e.Rank)
            .DistinctBy(e => e.Key)
            .ToDictionary(e => e.Key, e => e.Deck);

        public Dictionary<int, SiteDeck> ByTileSet { get; } = list.ToDictionary(d => d.TileSet);
    }
}
