namespace GeographyGame.Client.Home.Tours;

/// <summary>`ThenTour` is null until a server that has the past's tree answers.</summary>
public sealed record TourState(Tour? Tour, Tour? ThenTour, string? Error, Func<Task> Refresh);

public static class TourHook {
  /// <summary>
  /// The Grand Tour's two trees, today's and the past's, with the player's stamps and visas. The trees this browser last
  /// saw show at once while the latest load (the server checks visas whatever the page shows); on a first visit, the trees
  /// a new player sees, before the player is even known. Refetches when the window regains focus.
  /// </summary>
  public static TourState UseTour(string? userId) {
    var (trees, setTrees) = UseState(() => SavedTrees.Load(userId));
    var (error, setError) = UseState<string?>(null);
    // another player in this browser, or the player id arriving: start from what was saved for them
    var (treesFor, setTreesFor) = UseState(userId);
    if (treesFor != userId) {
      setTreesFor(userId);
      setTrees(SavedTrees.Load(userId));
    }

    // nothing stored: draw the new player's trees until the player's own arrive, never over them
    var empty = trees is null;
    UseEffect(async cancel => {
      if (!empty) return;
      var starter = await SavedTrees.LoadStarter();
      if (!cancel.IsCancellationRequested && starter is not null) setTrees.Update(current => current ?? starter);
    }, [empty, treesFor]);

    var requestId = UseRef(0);
    var refresh = UseCallback(async () => {
      if (userId is null) return;
      var id = ++requestId.Current;
      try {
        var loaded = await TourTrees.Get();
        if (id != requestId.Current) return;
        setTrees(loaded);
        setError(null);
        SavedTrees.Save(userId, loaded);
      } catch (Exception e) {
        if (id == requestId.Current) setError(e.Message);
      }
    }, [userId]);

    UseEffect(() => {
      _ = refresh();
      var stop = Window.Listen("focus", (IJsObject e) => { _ = refresh(); });
      return () => {
        stop();
        requestId.Current++;
      };
    }, [refresh]);

    var tour = UseMemo(() => trees is null ? null : TourModel.BuildTour(trees.Decks), [trees]);
    var thenTour = UseMemo(() => trees?.Then is { Count: > 0 } then ? TourModel.BuildTour(then, Era.Then) : null, [trees]);
    return new(tour, thenTour, error, refresh);
  }
}
