using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Play.Hooks;

/// <summary>Where the route sits. The saved settings have the names below, as those of `SheetTab` and `FeedTab` do.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<RoutePos>))]
public enum RoutePos {
  [JsonStringEnumMemberName("bottom")] Bottom,
  [JsonStringEnumMemberName("left")] Left,
}

/// <summary>What a phone's bottom sheet shows.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<SheetTab>))]
public enum SheetTab {
  [JsonStringEnumMemberName("route")] Route,
  [JsonStringEnumMemberName("activity")] Activity,
  [JsonStringEnumMemberName("goal")] Goal,
}

/// <summary>What half desktop's feed panel shows: the tile details or the activity feed.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<FeedTab>))]
public enum FeedTab {
  [JsonStringEnumMemberName("hand")] Hand,
  [JsonStringEnumMemberName("activity")] Activity,
}

/// <summary>Panel positions and what's open. A saved setting that's missing keeps its default.</summary>
public sealed record LayoutPrefs {
  public RoutePos RoutePos { get; set; } = RoutePos.Bottom;
  public bool DockOpen { get; set; } = true;
  public bool ColOpen { get; set; } = true;
  public bool FeedOpen { get; set; }
  /// <summary>Desktop and half desktop: the goal panel shows the whole card.</summary>
  public bool GoalOpen { get; set; } = true;
  public bool SheetOpen { get; set; }
  public SheetTab SheetTab { get; set; } = SheetTab.Route;
  public FeedTab FeedTab { get; set; } = FeedTab.Hand;
}

public static class LayoutPrefsHook {
  /// <summary>The panels' settings, saved in the browser separately for each view state, and a function to change them.</summary>
  public static (LayoutPrefs prefs, Action<Func<LayoutPrefs, LayoutPrefs>> change) UseLayoutPrefs(ViewState view) {
    var (prefs, setPrefs) = UseState(() => Load(view));

    var change = UseCallback((Func<LayoutPrefs, LayoutPrefs> update) => {
      var next = update(prefs);
      Saved.Set(Key(view), JsonSerializer.Serialize(next, PlayJson.Default.LayoutPrefs));
      setPrefs(next);
    }, [view, prefs]);

    return (prefs, change);
  }

  private static string Key(ViewState view) => $"geographygame.layout.{view.Slug()}";

  private static LayoutPrefs Load(ViewState view) {
    try {
      return JsonSerializer.Deserialize(Saved.Get(Key(view)) ?? "{}", PlayJson.Default.LayoutPrefs) ?? new();
    } catch (JsonException) {
      return new();
    }
  }
}
