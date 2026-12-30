namespace GeographyGame.Client.Ui;

public enum PageTheme { Dark, Light }

/// <summary>
/// The site's colour theme. A player's choice is saved in the browser; until they choose, the theme follows the
/// system setting and changes with it. `wwwroot/theme-init.js` applies the same rule before the first paint.
/// </summary>
public static class PageThemeHook {
  private const string Key = "geographygame.theme";

  private static readonly MediaQueryList SystemLight = Window.MatchMedia("(prefers-color-scheme: light)");

  private static readonly Store<PageTheme> Current = new(SavedTheme() ?? SystemTheme());

  static PageThemeHook() {
    // with no saved choice, follow the system when it switches
    SystemLight.Listen("change", _ => {
      if (SavedTheme() is null) Apply(SystemTheme());
    });
  }

  public static PageTheme UsePageTheme() => UseSyncExternalStore(Current.Subscribe, () => Current.Value);

  public static void SetPageTheme(PageTheme theme) {
    Saved.Set(Key, Slug(theme));
    Apply(theme);
  }

  /// <summary>The theme's name in the page's CSS and in storage.</summary>
  public static string Slug(PageTheme theme) => theme == PageTheme.Light ? "light" : "dark";

  private static void Apply(PageTheme theme) {
    Document.DocumentElement.Dataset["theme"] = Slug(theme);
    Current.Set(theme);
  }

  private static PageTheme SystemTheme() => SystemLight.Matches ? PageTheme.Light : PageTheme.Dark;

  private static PageTheme? SavedTheme() => Saved.Get(Key) switch { "light" => PageTheme.Light, "dark" => PageTheme.Dark, _ => null };
}
