namespace GeographyGame.Client.DeckPages;

public sealed record TileGroup {
  public required string Name { get; init; }
  public required string Color { get; init; }
  public required List<Tile> Tiles { get; init; }
}

public static class DeckPageModel {
  /// <summary>
  /// A stand-in game holding the whole deck, so the explorer draws tiles exactly as a game does. Every tile sits in the
  /// "winning route", which is where the place sheet looks for a place's full list of links.
  /// </summary>
  public static Game DeckGame(DeckView deck) {
    return new Game {
      Id = "",
      TileSet = deck.TileSet,
      MaxPlayers = 4,
      MinPlayers = 2,
      GameState = GameState.NotStarted,
      Players = [],
      CurrentPlayerIndex = 0,
      Discards = [[], [], []],
      Me = null,
      WinningPlayer = new() { TileSet = deck.Tiles, NextActionTypes = [] },
      WinningPlayerIndex = null,
      Activity = [],
      Destination = deck.Destination,
      RouteLength = 0,
      Mode = GameMode.GrandTour,
      Route = deck.Route,
    };
  }

  public static string DeckName(DeckView deck) => deck.Route?.Title ?? deck.Destination?.Title ?? Destinations.GameRegionFor(deck.TileSet).Name;

  /// <summary>The deck's rules in a sentence or two, as plain facts.</summary>
  public static string DeckRules(DeckView deck) {
    var route = deck.Route;
    var destination = deck.Destination;
    if (route is not null) {
      var sections = string.Join(" → ", route.Sections);
      return TripRules.IsTrail(route)
        ? $"A {route.TripDays}-day trail in stages: {sections}. Each stop must link to the one before it."
        : $"A {route.TripDays}-day journey in legs: {sections}. Each stop must link to the one before it.";
    }
    if (destination is not null) {
      return $"A {destination.TripDays}-day trip. A full-day place takes a whole day; a half-day place takes a morning or an afternoon, and some fit only one of the two. Each stop must link to the one before it.";
    }
    return "A route of 10 countries, each bordering the next. Transport links join the countries they reach, but can't start or end a route.";
  }

  /// <summary>Accents and case don't matter: "sao" finds "São Paulo".</summary>
  public static string Fold(string text) => Regex.Replace(text.Normalize(NormalizationForm.FormD), @"[\u0300-\u036f]", "").ToLowerInvariant();

  /// <summary>The tiles in the groups their band names (a region, a kind of day, a stage), in the deck's order of groups, A to Z inside.</summary>
  public static IReadOnlyList<TileGroup> GroupTiles(Game game, IReadOnlyList<Tile> tiles, string search) {
    var query = Fold(search.Trim());
    var groups = new Dictionary<string, TileGroup>();
    foreach (var tile in tiles) {
      var info = GameGeo.GamePlaceInfo(game, tile);
      if (!string.IsNullOrEmpty(query) && !Fold(info.Name).Contains(query)) continue;
      var name = Text.Or(info.Subregion.Name, "Other");
      var group = groups.GetValueOrDefault(name) ?? new TileGroup { Name = name, Color = info.Subregion.Color, Tiles = [] };
      group.Tiles.Add(tile);
      groups[name] = group;
    }
    var all = groups.Values
      .Select(g => g with { Tiles = [.. g.Tiles.OrderBy(t => GameGeo.GamePlaceInfo(game, t).Name, StringComparer.CurrentCulture)] })
      .ToList();
    // a trip or trail lists its groups in the deck's own order (days, stages); a continent's regions go A to Z, links last
    if (game.Destination is not null || game.Route is not null) return all;
    return all
      .OrderBy(g => GameGeo.GamePlaceInfo(game, g.Tiles[0]).Transport)
      .ThenBy(g => g.Name, StringComparer.CurrentCulture)
      .ToList();
  }

  /// <summary>The decks a deck sits under and the ones under it, in its era.</summary>
  public static IEnumerable<SiteDeck> Related(IReadOnlyList<SiteDeck> site, SiteDeck entry) {
    var up = entry.Parents.Select(id => site.FirstOrDefault(d => d.Id == id && d.Era == entry.Era) ?? site.FirstOrDefault(d => d.Id == id));
    var down = site.Where(d => d.Era == entry.Era && d.Parents.Contains(entry.Id));
    return up.OfType<SiteDeck>().Concat(down);
  }
}
