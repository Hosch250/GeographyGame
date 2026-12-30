namespace GeographyGame.Client.World.Drawing;

/// <summary>
/// The world map's camera: where it looks and how far in, written straight to the page without rendering. It keeps
/// patterns and labels right for the zoom, and flies to places, links and routes.
/// </summary>
public sealed class MapCamera(Atlas atlas, Ref<SvgElement> svgRef, Ref<SvgElement> layerRef, Func<MapSettings> settings) : PanZoomCam {
  private const double World = MapMath.W;

  /// <summary>How far past its top or bottom edge the map pans, as a share of the view's height.</summary>
  private const double Slack = 0.4;

  private readonly ZoomDetail detail = new();
  private bool detailPending;

  public double ClampK(double k) => Math.Max(Vw / World, Math.Min(60, k));

  /// <summary>Keeps the camera on the map and moves the page's layers to it.</summary>
  public void Apply() {
    K = ClampK(K);
    X = (X % World + World) % World;
    // the map's top and bottom edges may come up to near the middle of the view, so a place under a panel (the route
    // and hand on a phone) can be dragged out from under it, also when the whole map is shorter than the view
    var half = Vh / 2 / K;
    var slack = Vh * Slack / K;
    var (low, high) = (half - slack, atlas.H - half + slack);
    Y = low > high ? atlas.H / 2.0 : Math.Clamp(Y, low, high);
    layerRef.Current?.SetAttribute("transform", Transform);
    if (svgRef.Current is { } svg) {
      svg.Style.SetProperty("--inv", $"{1 / K}");
      svg.Style.SetProperty("--dotr", $"{(K > 6 ? 4 : 3.4) / K}px");
    }
    UpdateDetail();
  }

  /// <summary>Patterns and labels for the zoom: the work that can wait a frame.</summary>
  public void UpdateDetail() {
    if (detailPending) return;
    detailPending = true;
    Window.RequestAnimationFrame(() => {
      detailPending = false;
      if (svgRef.Current is { } svg) detail.Update(svg, K);
    });
  }

  /// <summary>New patterns need the current scale set on them, and new names their spots.</summary>
  public void RefreshPatterns() {
    detail.Reset();
    UpdateDetail();
  }

  /// <summary>Takes the view's size; the first time, it also looks at the deck, or at the whole world.</summary>
  public void Resize() {
    if (svgRef.Current is not { } svg) return;
    Measure(svg);
    if (!Placed && Vw > 1) {
      Placed = true;
      if (settings().Deck is { } deck) {
        Fly(AtlasBoxes.OfDeck(deck), new(Pad: 30), instant: true);
        return;
      }
      (X, Y, K) = (World * 0.53, atlas.H * 0.46, Vw / World * 1.05);
    }
    Apply();
  }

  public MapHandle Handle() => new() {
    FlyTo = (box, options) => Fly(box, options),
    Home = Home,
    ZoomBy = factor => {
      Stop();
      K *= factor;
      Apply();
    },
    Show = Show,
    ShowRoute = ShowRoute,
    Center = target => {
      if (BoxOf(target) is { } box) Fly(box, new(MaxK: settings().PlaceMaxK, Nudge: true));
    },
  };

  private void Home() {
    if (settings().Deck is { } deck) Fly(AtlasBoxes.OfDeck(deck), new(Pad: 30));
    else Fly((0, 60, World, atlas.H - 40), new(Pad: 10));
  }

  private void Show(Target target) {
    if (BoxOf(target) is not { } box) return;
    if (target.IsPlace) Fly(box, new(MaxK: settings().PlaceMaxK));
    else Fly((box.Item1 - 15, box.Item2 - 15, box.Item3 + 15, box.Item4 + 15), new(MaxK: 10));
  }

  private void ShowRoute(RoutePath route) {
    if (atlas.DeckById.GetValueOrDefault(route.Deck) is not { } deck) return;
    var points = route.Path.Where(deck.Pts.ContainsKey).Select(code => deck.Pts[code]).ToList();
    if (points.Count > 0) Fly(MapMath.BoxOf(MapMath.UnwrapAround(points, points[0].Item1), 30), new(MaxK: 12));
  }

  private Box? BoxOf(Target target) =>
    target.Deck is { } link
      ? atlas.DeckById.GetValueOrDefault(link)?.Tgeo.GetValueOrDefault(target.Code)?.Box
      : AtlasBoxes.OfPlace(atlas, target.Code, settings().Deck?.Id);

  private void Fly(Box box, FlyOptions options, bool instant = false) => FlyTo(svgRef.Current, Framing(box, options), Apply, instant);

  /// <summary>The camera that fits a box in the part of the view the insets leave free, taking the short way round the world.</summary>
  private (double x, double y, double k) Framing(Box box, FlyOptions options) {
    var (x0, y0, x1, y1) = box;
    var free = settings().Insets?.Invoke() ?? new();
    var pad = Math.Min(options.Pad, Vw < 700 ? 18 : 99);
    var (width, height) = (Math.Max(80, Vw - free.L - free.R - pad * 2), Math.Max(80, Vh - free.T - free.B - pad * 2));
    var fit = Math.Min(Math.Min(width / Math.Max(x1 - x0, 1), height / Math.Max(y1 - y0, 1)), options.MaxK);
    var k = options.Nudge ? Math.Min(fit * 0.7, options.MaxK) : fit;
    // how far the middle of the free part is from the middle of the view
    var (offX, offY) = ((free.L - free.R) / 2, (free.T - free.B) / 2);
    var dx = (x0 + x1) / 2 - offX / k - X;
    return (X + dx - Num.Round(dx / World) * World, (y0 + y1) / 2 - offY / k, k);
  }
}

/// <summary>
/// The patterns and names for a zoom. Each call to the page is slow from C#, and there are hundreds of names, so it
/// remembers what it wrote: panning writes nothing, and zooming only what changes.
/// </summary>
internal sealed class ZoomDetail {
  private double zoom;
  private double patternScale;
  private List<DomElement>? names;
  private List<MapLabel> labels = [];
  private Pt?[]? spots;

  /// <summary>The map was drawn again: everything needs writing.</summary>
  public void Reset() => (zoom, patternScale, names, spots) = (0, 0, null, null);

  public void Update(SvgElement svg, double k) {
    if (k == zoom) return;
    zoom = k;
    // patterns keep a constant on-screen size, in steps so they don't redraw every frame
    var step = Math.Pow(1.35, Num.Round(Math.Log(k) / Math.Log(1.35)));
    if (step != patternScale) {
      patternScale = step;
      foreach (var pattern in svg.QuerySelectorAll("pattern.pat")) pattern.SetAttribute("patternTransform", $"scale({0.9 / step})");
    }
    // Altitude: the detail tiles once zoomed in (the atlas's CSS)
    svg.Dataset["altz"] = k >= Altitude.DetailZoom ? "hi" : "lo";
    PlaceLabels(svg, k);
  }

  private void PlaceLabels(SvgElement svg, double k) {
    if (names is null) {
      names = svg.QuerySelectorAll($".{MapViewStyles.Labels} text").ToList();
      labels = names.Select(ReadLabel).ToList();
    }
    var next = LabelPlacement.Place(labels, k);
    for (var i = 0; i < next.Length; i++) {
      if (spots is null || spots[i] is null != next[i] is null) names[i].ClassList.Toggle(MapViewStyles.Show, next[i] is not null);
      if (next[i] is not var (x, y) || spots?[i] == next[i]) continue;
      names[i].SetAttribute("x", $"{x}");
      names[i].SetAttribute("y", $"{y}");
    }
    spots = next;
  }

  private static MapLabel ReadLabel(DomElement label) {
    double Read(string name) => double.Parse(label.Dataset[name]!);
    return new(Read("x"), Read("y"), Read("w"), Read("p"), (int)Read("n"));
  }
}
