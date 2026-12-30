namespace GeographyGame.Client.Ui;

/// <summary>The screen's size: under 600px wide, under 1200px, or more. Each has its own layout.</summary>
public enum ViewState { Mobile, Half, Desktop }

public static class ViewStates {
  /// <summary>The size's name in CSS classes and saved settings.</summary>
  public static string Slug(this ViewState view) => view switch {
    ViewState.Mobile => "mobile",
    ViewState.Half => "half",
    _ => "desktop",
  };
}

public static class ViewStateHook {
  private const string Mobile = "(max-width: 599.98px)";
  private const string Half = "(max-width: 1199.98px)";

  public static ViewState UseViewState() => UseSyncExternalStore(Subscribe, Snapshot);

  /// <summary>Whether the screen is phone-sized, kept up to date as it's resized or rotated.</summary>
  public static bool UseIsPhone() => UseViewState() == ViewState.Mobile;

  public static double UseWindowWidth() => UseSyncExternalStore(onChange => Window.Listen("resize", _ => onChange()), () => Window.InnerWidth);

  private static Action Subscribe(Action onChange) {
    var stops = new[] { Mobile, Half }.Select(query => Window.MatchMedia(query).Listen("change", _ => onChange())).ToList();
    return () => stops.ForEach(stop => stop());
  }

  private static ViewState Snapshot() =>
    Window.MatchMedia(Mobile).Matches ? ViewState.Mobile : Window.MatchMedia(Half).Matches ? ViewState.Half : ViewState.Desktop;
}
