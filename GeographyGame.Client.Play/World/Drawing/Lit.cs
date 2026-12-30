namespace GeographyGame.Client.World.Drawing;

/// <summary>
/// What's lit over the dimmed map: the focus and its neighbours, a theme hovered in the key, and a found route.
/// `Links` are the lit transport links (deck id + code), and `Named` the ones with a name tag.
/// </summary>
public sealed record Lit(
  Target? Focus, RoutePath? Route, Related Related, IReadOnlyList<(string code, string className)> Places,
  IReadOnlySet<string> Links, IReadOnlyList<(string deck, string code)> Named) {

  public bool Dims => Focus is not null || Route is not null;

  public static Lit Of(Atlas atlas, MapLook look, Target? focus, RoutePath? route, string rings, string? held, string? themeHi) {
    var related = Related.To(atlas, focus, look.DeckId);
    var shown = route is not null && atlas.DeckById.ContainsKey(route.Deck) ? route : null;
    var places = HighlightSets.HighlightedPlaces(atlas, new() {
      DeckId = look.DeckId,
      Mode = look.Mode,
      Month = look.Month,
      ThemeHi = themeHi,
      RouteAndRings = [.. shown?.Path ?? [], .. rings.Split(' ', StringSplitOptions.RemoveEmptyEntries)],
      Neighbours = related.Places,
      Focus = focus is { IsPlace: true } ? focus.Code : null,
      Held = held,
    });
    var (on, named) = HighlightSets.LitLinks(related, focus, shown);
    return new(focus, shown, related, places, on, named);
  }

  /// <summary>The focused link, or one on the found route: it shows all it joins.</summary>
  public bool IsMain(AtlasLink link) => (Focus?.Deck == link.D.Id && Focus.Code == link.C) || (Route?.Deck == link.D.Id && Route.Path.Contains(link.C));
}

/// <summary>What decides how every place is filled. `Uid` keeps two maps' patterns apart.</summary>
public sealed record MapLook(string? DeckId, FillMode Mode, int Month, string Uid);
