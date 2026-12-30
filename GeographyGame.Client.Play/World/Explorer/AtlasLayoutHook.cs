namespace GeographyGame.Client.World.Explorer;

public sealed record AtlasLayoutInfo {
  public required Ref<HtmlDivElement> Root { get; init; }
  public required bool Mobile { get; init; }
  /// <summary>The panel's height as a phone's sheet, at each of its stops.</summary>
  public required Func<SheetStop, double> SheetHeight { get; init; }
  public required Func<Insets> Insets { get; init; }
}

public static class AtlasLayoutHook {
  private const int MobileWidth = 700;

  /// <summary>The height of the closed panel on a phone, and the share of the screen it takes half open.</summary>
  private const int ClosedSheet = 58;
  private const double OpenSheet = 0.52;

  /// <summary>
  /// Whether the atlas is phone-sized, and how much of the map the panel covers: a side panel on a wide screen, a bottom
  /// sheet on a phone, closed, half open or filling the screen. `Insets` is measured on the spot, so the map fits its
  /// first view before this state has caught up. Put `Root` on the atlas's outer element. A full-screen sheet hides the
  /// map, so the map still fits around a half one.
  /// </summary>
  public static AtlasLayoutInfo UseAtlasLayout(bool panelClosed) {
    var root = UseRef<HtmlDivElement>();
    var (size, setSize) = UseState(() => (width: Window.InnerWidth, height: Window.InnerHeight));

    UseLayoutEffect(() => {
      var element = root.Current!;
      var observer = new ResizeObserver(_ => setSize((element.ClientWidth, element.ClientHeight)));
      observer.Observe(element);
      return observer.Dispose;
    }, Deps.Once);

    Insets Measure() {
      var (width, height) = root.Current is { } element ? (element.ClientWidth, element.ClientHeight) : size;
      var mobile = width <= MobileWidth;
      return new() { T = mobile ? 56 : 60, R = !mobile && !panelClosed ? 360 : 0, B = mobile ? Height(panelClosed ? SheetStop.Closed : SheetStop.Open, height) : 0, L = 0 };
    }

    return new() { Root = root, Mobile = size.width <= MobileWidth, SheetHeight = stop => Height(stop, size.height), Insets = Measure };
  }

  private static double Height(SheetStop stop, double screen) => stop switch { SheetStop.Closed => ClosedSheet, SheetStop.Open => Num.Round(screen * OpenSheet), _ => screen };
}
