namespace GeographyGame.Client.Home;

/// <summary>Which era, level and deck the tour shows. `Home` is the continent it opens on.</summary>
public sealed record TourNav(
  Era Era, Action<Era> OnEra, string At, Action<string> OnAt, string Selected, Action<string> OnSelect, IReadOnlySet<string> Fresh, string Home);

public static class TourNavHook {
  /// <summary>
  /// Starts from the address: ?era=, ?at= and ?fresh=. With no deck in the address, it opens on a continent picked at
  /// random, and each era opens on its world with one of its tops picked.
  /// </summary>
  public static TourNav UseTourNav(Tour? nowTour, Tour? thenTour) {
    var query = Routing.UseAddress().Query;
    var (era, setEra) = UseState(() => query["era"] == "then" ? Era.Then : Era.Now);
    var (at, setAt) = UseState(() => query["at"] ?? "world");
    var (home, _) = UseState(() => Pick(TourLooks.ContinentLooks.Keys.ToList())!);
    var (selected, setSelected) = UseState(() => query["at"] ?? home);
    var (fresh, setFresh) = UseState<IReadOnlySet<string>>(() => (query["fresh"] ?? "").Split(',').Where(id => id != "").ToHashSet());

    var onAt = UseCallback((string next) => {
      setAt(next);
      setFresh(new HashSet<string>());
    }, Deps.Once);
    var onEra = UseCallback((Era next) => {
      setEra(next);
      setAt("world");
      setFresh(new HashSet<string>());
      var tops = (next == Era.Then ? thenTour : nowTour)?.Continents ?? [];
      setSelected(next == Era.Now ? home : Pick(tops)?.Id ?? home);
    }, [thenTour, nowTour, home]);

    return new(era, onEra, at, onAt, selected, setSelected.Invoke, fresh, home);
  }

  private static T? Pick<T>(IReadOnlyList<T> items) => items.At(Random.Shared.Next(Math.Max(1, items.Count)));
}
