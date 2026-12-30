namespace GeographyGame.Client.Home.Tours;

public enum LevelZoom { None, In, Out }

/// <summary>How a level enters, from an origin in the page.</summary>
public sealed record LevelMotion(LevelZoom Zoom, string Origin);

public static class LevelMotionHook {
  /// <summary>`goTo` opens a level, zooming in from the clicked card or out towards the top.</summary>
  public static (LevelMotion motion, Action<string, HtmlElement?> goTo) UseLevelMotion(Ref<HtmlDivElement> wrap, Tour tour, string at, Action<string> onAt) {
    var (motion, setMotion) = UseState(new LevelMotion(LevelZoom.None, "50% 0"));

    var goTo = UseCallback((string next, HtmlElement? from) => {
      int DepthOf(string id) => id == "world" ? 0 : tour.PathTo(id).Count;
      var origin = "50% 0";
      if (from is not null && wrap.Current?.QuerySelector($".{TourStyles.Lvl}") is { } level) {
        var a = level.GetBoundingClientRect();
        var b = from.GetBoundingClientRect();
        origin = $"{b.Left + b.Width / 2 - a.Left}px {b.Top + b.Height / 2 - a.Top}px";
      }
      setMotion(new(DepthOf(next) > DepthOf(at) ? LevelZoom.In : LevelZoom.Out, origin));
      onAt(next);
    }, [wrap, at, tour, onAt]);

    return (motion, goTo);
  }
}
