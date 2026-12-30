namespace GeographyGame.Client.Home.Tours;

public static class TourModel {
  /// <summary>The tops of a tree: today's continents, the past's regions.</summary>
  public static bool IsTop(TourDeckKind kind) => kind is TourDeckKind.Continent or TourDeckKind.Region;

  public static readonly IReadOnlyDictionary<TourDeckKind, string> KindName = new Dictionary<TourDeckKind, string> {
    [TourDeckKind.Continent] = "Continent",
    [TourDeckKind.Country] = "Country",
    [TourDeckKind.City] = "City",
    [TourDeckKind.Trail] = "Trail",
    [TourDeckKind.Journey] = "Journey",
    [TourDeckKind.Empire] = "Empire",
    [TourDeckKind.Region] = "Region",
  };

  /// <summary>The kind's name in the page's CSS.</summary>
  public static string Slug(this TourDeckKind kind) => kind switch {
    TourDeckKind.Continent => "continent",
    TourDeckKind.Country => "country",
    TourDeckKind.Trail => "trail",
    TourDeckKind.Journey => "journey",
    TourDeckKind.Empire => "empire",
    TourDeckKind.Region => "region",
    _ => "city",
  };

  /// <summary>A newer server can send a kind this page doesn't know: it shows as a city.</summary>
  private static TourDeckKind KnownKind(TourDeckKind kind) => KindName.ContainsKey(kind) ? kind : TourDeckKind.City;

  /// <summary>A deck of the past: its look comes from thenDecks.ts, its name, year and parents from the API.</summary>
  public static TourNode ThenNode(TourDeckView v) {
    var kind = KnownKind(v.Kind);
    var look = ThenDecks.ThenLooks.GetValueOrDefault(v.Id);
    return new TourNode {
      Id = v.Id,
      Name = v.Name,
      Kind = kind,
      Parents = v.Parents,
      TileSet = v.TileSet,
      Played = v.Played,
      Won = v.Won,
      Visa = v.Visa,
      Icon = kind == TourDeckKind.Region ? (ThenDecks.ThenRegions.GetValueOrDefault(v.Id)?.Icon ?? "🌍") : (look?.Icon ?? "⏳"),
      Blurb = look?.Blurb ?? "",
      // a region is never built: it only groups decks
      Year = v.Year ?? null,
      Src = look?.Src,
      Thin = look?.Thin,
      Today = look?.Today,
    };
  }

  /// <summary>A deck of today's tree, with its look.</summary>
  public static TourNode NowNode(TourDeckView v) {
    var kind = KnownKind(v.Kind);
    var look = TourLooks.DeckLooks.GetValueOrDefault(v.Id);
    var continent = TourLooks.ContinentLooks.GetValueOrDefault(v.Id);
    var destination = v.TileSet is not null ? Destinations.DestinationFor(v.TileSet.Value) : null;
    var region = continent is not null ? Regions.RegionFor(continent.TileSet) : null;
    return new TourNode {
      Id = v.Id,
      Name = look?.Name ?? region?.Name ?? v.Name,
      Kind = kind,
      Parents = v.Parents,
      TileSet = v.TileSet,
      Played = v.Played,
      Won = v.Won,
      Visa = v.Visa,
      Icon = continent?.Icon ?? destination?.Highlights[0].Item1 ?? look?.Icon ?? "📍",
      Blurb = region?.Blurb ?? destination?.Blurb ?? look?.Blurb ?? "",
      At = look?.At,
    };
  }

  public static Tour BuildTour(IReadOnlyList<TourDeckView> views, Era era = Era.Now) {
    var tour = new Tour(views.Select(view => era == Era.Then ? ThenNode(view) : NowNode(view)).ToList(), era);
    if (era == Era.Now) NameCountries(tour);
    return tour;
  }

  /// <summary>A deck under no country deck names its country, so a city right under a continent doesn't read as a country.</summary>
  private static void NameCountries(Tour tour) {
    foreach (var node in tour.Decks) {
      if (node.TileSet is not { } tileSet || node.Kind == TourDeckKind.Country || tour.PathTo(node.Id).Any(p => p.Kind == TourDeckKind.Country)) continue;
      var name = Destinations.DestinationFor(tileSet)?.CountryName;
      // a city-state (Singapore) is its own country
      if (name != node.Name) node.Country = name;
    }
  }

  /// <summary>
  /// The decks a win just opened: when it was the player's first win on `tileSet`, every deck whose visa waited on
  /// it, now held and not played yet.
  /// </summary>
  public static IReadOnlyList<TourNode> VisasFromWin(Tour tour, int tileSet) {
    var deck = tour.Nodes.FirstOrDefault(n => n.TileSet == tileSet);
    if (deck is null || deck.Won != 1) return [];
    return tour.Nodes.Where(n => n.Visa && n.Played == 0 && tour.RequirementDecks(n.Id).Any(r => r.Id == deck.Id)).ToList();
  }
}
