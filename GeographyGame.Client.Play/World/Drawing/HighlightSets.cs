namespace GeographyGame.Client.World.Drawing;

/// <summary>What decides which places are lit.</summary>
public sealed record PlaceArgs {
  public string? DeckId { get; init; }
  public required FillMode Mode { get; init; }
  public required int Month { get; init; }
  public string? ThemeHi { get; init; }
  /// <summary>The found route's stops and the places to ring in gold.</summary>
  public required IEnumerable<string> RouteAndRings { get; init; }
  public required IEnumerable<string> Neighbours { get; init; }
  public string? Focus { get; init; }
  /// <summary>The tile in the viewer's hand: lit over a ring or a neighbour, under the focus.</summary>
  public string? Held { get; init; }
}

public static class HighlightSets {
  /// <summary>
  /// The places to draw over the dimmed map, each with its highlight class, in drawing order. A place keeps the first
  /// class it gets, except that the held tile beats the rest and the focus always wins.
  /// </summary>
  public static IReadOnlyList<(string code, string className)> HighlightedPlaces(Atlas atlas, PlaceArgs args) {
    List<string> order = [];
    var classes = new Dictionary<string, string>();
    void Add(string code, string className) {
      if (!atlas.Places.ContainsKey(code)) return;
      if (!classes.ContainsKey(code)) order.Add(code);
      if (!classes.ContainsKey(code) || className is MapViewStyles.Focus or MapViewStyles.Held) classes[code] = className;
    }
    if (args.Held is { } held && held != args.Focus) Add(held, MapViewStyles.Held);
    if (args.ThemeHi is { } theme) {
      foreach (var place in atlas.Places.Values.Where(p => ThemeLit(p, theme, args.Mode, args.Month) && InView(p, args.DeckId))) Add(place.Code, MapViewStyles.ThemeHi);
    }
    foreach (var code in args.RouteAndRings) Add(code, MapViewStyles.Rt);
    foreach (var code in args.Neighbours) Add(code, MapViewStyles.Nb);
    if (args.Focus is { } focus) Add(focus, MapViewStyles.Focus);
    return order.Select(code => (code, classes[code])).ToList();
  }

  /// <summary>
  /// The transport to light: links related to the focus and links on the found route, keyed deck id + link code. `named`
  /// lists the links that get a name tag: the focused link and the route's links.
  /// </summary>
  public static (HashSet<string> on, IReadOnlyList<(string deck, string code)> named) LitLinks(Related related, Target? focus, RoutePath? route) {
    var routeLinks = (route?.Path ?? []).Where(AtlasData.IsLink).Select(code => (route!.Deck, code)).ToList();
    var on = related.Links.Select(l => (l.Deck, l.Code)).Concat(routeLinks).Select(l => l.Item1 + l.Item2).ToHashSet();
    return (on, focus?.Deck is { } deck ? [(deck, focus.Code), .. routeLinks] : routeLinks);
  }

  /// <summary>How the key names a deck's subregion when it is hovered: the same name can turn up in more than one deck.</summary>
  public static string SubregionKey(string deckId, string subregion) => $"{deckId}:{subregion}";

  /// <summary>Whether a place carries the theme hovered in the key: a climate zone, a holiday this month, a deck subregion, or a theme.</summary>
  private static bool ThemeLit(AtlasPlace place, string theme, FillMode mode, int month) => mode switch {
    FillMode.Region => place.Decks.Any(x => SubregionKey(x.D.Id, x.Sub) == theme),
    FillMode.Zone => place.Climate?.Z == theme,
    FillMode.Holiday => HolidayCatalog.HolidaysIn(place.Holidays, month).Any(h => h.K == theme),
    _ => place.Themes.Contains(theme),
  };

  /// <summary>Whether a place is on the map being shown: in the deck, or in any deck when no deck is chosen.</summary>
  private static bool InView(AtlasPlace place, string? deckId) => deckId is null ? place.Decks.Count > 0 : place.Decks.Any(x => x.D.Id == deckId);
}
