namespace GeographyGame.Client.World.Explorer;

/// <summary>How the map moves when something is picked.</summary>
public enum Fly { No, Show, Center }

public sealed record AtlasNavInfo {
  public required IReadOnlyList<AtlasPlace> Names { get; init; }
  public required Func<string, AtlasPlace?> ByName { get; init; }
  public required Action<Target?, Fly> Select { get; init; }
  public required Action<string?> SetDeck { get; init; }
  public required Action<string, string> RunRoute { get; init; }
}

public static class AtlasNavHook {
  /// <summary>
  /// Where the atlas is looking: picking a place, link or deck (kept in the address), flying the map to it, and finding a
  /// route between two places. A place outside the deck shown is followed to its deck.
  /// </summary>
  public static AtlasNavInfo UseAtlasNav(Atlas atlas, AtlasDeck? deck, Target? sel, Action<string?> setPlace, Ref<MapHandle> map, Action openPlace, Action<RouteAnswer?> setRoute) {
    var deckId = deck?.Id;
    var setAddress = UseDeckAndPlace();
    var names = UseMemo(() => atlas.Places.Values.Where(p => p.Decks.Count > 0).OrderBy(p => p.Name, StringComparer.InvariantCulture).ToList(), [atlas]);
    AtlasPlace? ByName(string name) => names.FirstOrDefault(p => p.Name.Equals(name.Trim(), StringComparison.OrdinalIgnoreCase));

    var flyNext = UseRef(Fly.Show); // a place opened from the address flies there once the map is up
    UseFlights(map, deckId, sel, flyNext, out var fitDeck, out var routeNext);

    void Select(Target? target, Fly fly) {
      openPlace();
      flyNext.Current = fly;
      if (target is null) setPlace(null);
      else if (target.Deck is { } linkDeck) setAddress(linkDeck, target.Code);
      else if (DeckToFollow(atlas.Places[target.Code], deckId) is { } other) setAddress(other, target.Code);
      else setPlace(target.Code);
    }

    void SetDeck(string? id) {
      setRoute(null);
      fitDeck.Current = true;
      setAddress(id, sel is not null && StaysIn(atlas, sel, id) ? sel.Code : null);
    }

    void RunRoute(string from, string to) {
      var answer = ByName(from) is { } a && ByName(to) is { } b
        ? AtlasRoutes.Find(atlas, a, b, deckId)
        : new RouteAnswer(Error: "Pick both places from the list.");
      setRoute(answer);
      if (answer.Path is not { } path) return;
      if (path.Deck == deckId) {
        setPlace(null);
        map.Current?.ShowRoute(path);
      } else {
        // fitted once the deck change lands
        routeNext.Current = path;
        setAddress(path.Deck, null);
      }
    }

    return new() { Names = names, ByName = ByName, Select = Select, SetDeck = SetDeck, RunRoute = RunRoute };
  }

  /// <summary>Replaces the deck and the place in the address. The tab a link opened on goes away.</summary>
  private static Action<string?, string?> UseDeckAndPlace() {
    var address = Routing.UseAddress();
    var navigation = Routing.UseNavigation();
    return (deck, place) => navigation.To(address.WithQuery("deck", deck).WithQuery("place", place).WithQuery("tab", null).ToString(), replace: true, keepScroll: true);
  }

  /// <summary>
  /// Flies the map after a change of the address: to the deck picked at the top, to a found route once its deck lands,
  /// or to the picked place or link.
  /// </summary>
  private static void UseFlights(Ref<MapHandle> map, string? deckId, Target? sel, Ref<Fly> flyNext, out Ref<bool> fitDeck, out Ref<RoutePath> routeNext) {
    var shownDeck = UseRef(deckId);
    var fit = fitDeck = UseRef(false);
    var route = routeNext = UseRef<RoutePath>();
    UseEffect(() => {
      if (shownDeck.Current == deckId) return;
      shownDeck.Current = deckId;
      if (route.Current is { } path) map.Current?.ShowRoute(path);
      else if (fit.Current) map.Current?.Home();
      route.Current = null;
      fit.Current = false;
    }, [map, deckId]);

    UseEffect(() => {
      if (sel is null || flyNext.Current == Fly.No) return;
      var fly = flyNext.Current;
      flyNext.Current = Fly.No;
      if (fly == Fly.Center) map.Current?.Center(sel);
      else map.Current?.Show(sel);
    }, [map, flyNext, sel]);
  }

  /// <summary>The deck to switch to for a place that isn't in the one shown.</summary>
  private static string? DeckToFollow(AtlasPlace place, string? deckId) =>
    deckId is null || place.Decks.Count == 0 || place.Decks.Any(x => x.D.Id == deckId) ? null : place.Decks[0].D.Id;

  private static bool StaysIn(Atlas atlas, Target target, string? deckId) =>
    target.Deck is { } linkDeck ? linkDeck == deckId : deckId is null || atlas.Places[target.Code].Decks.Any(x => x.D.Id == deckId);
}
