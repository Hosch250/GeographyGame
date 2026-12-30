namespace GeographyGame.Client.Api;

/// <summary>
/// A deck to explore: every place once, with its copies and links, and the deck's rules. No order and no game.
/// `Destination` is a city or country deck's trip rules; `Route` a trail or journey's stages and slots.
/// </summary>
public sealed record DeckView(int TileSet, IReadOnlyList<Tile> Tiles, Destination? Destination, Route? Route);

/// <summary>
/// A deck as the public pages describe it: an entry of site/decks.json (tools/site/export-site.mjs). `Slug` is its
/// address under /deck/: a continent's name (north-america), else its Grand Tour id.
/// `Parents` has the Grand Tour ids of the decks it sits under.
/// </summary>
public sealed record SiteDeck(int TileSet, string Slug, string Id, Era Era, string Name, string Kind, string Blurb, int? Year, IReadOnlyList<string> Parents);

public sealed record SiteDecksFile(IReadOnlyList<SiteDeck>? Decks);

public static class DeckCalls {
  private static Task<IReadOnlyList<SiteDeck>>? siteDecks;

  /// <summary>Needs no account, like the atlas.</summary>
  public static Task<DeckView> GetDeck(int tileSet) => Http.Request<DeckView>(HttpMethod.Get, $"api/decks/{tileSet}");

  /// <summary>Every deck's name, blurb and place in the tree: a static file, loaded once. Empty if it can't load.</summary>
  public static Task<IReadOnlyList<SiteDeck>> GetSiteDecks() => siteDecks ??= LoadSiteDecks();

  private static async Task<IReadOnlyList<SiteDeck>> LoadSiteDecks() {
    try {
      return (await Http.GetFile<SiteDecksFile>("/site/decks.json")).Decks ?? [];
    } catch (HttpRequestException) {
      return [];
    }
  }

  /// <summary>A deck by its slug, its tour id or its tile set's number.</summary>
  public static SiteDeck? FindSiteDeck(IReadOnlyList<SiteDeck> decks, string key) =>
    decks.FirstOrDefault(d => d.Slug == key)
    ?? decks.FirstOrDefault(d => d.Id == key && d.Era == Era.Now)
    ?? decks.FirstOrDefault(d => d.Id == key)
    ?? decks.FirstOrDefault(d => d.TileSet.ToString() == key);

  /// <summary>Where the home page opens on the deck, in its era.</summary>
  public static string PlayLink(SiteDeck deck) => deck.Era == Era.Then ? $"/?era=then&at={deck.Id}" : $"/?at={deck.Id}";
}
