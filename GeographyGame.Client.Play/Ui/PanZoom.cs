namespace GeographyGame.Client.Ui;

/// <summary>What a map does with the gestures: its zoom limits, how it draws, and what hovering and tapping mean.</summary>
public sealed record PanZoomHooks {
  /// <summary>Keeps a scale within the map's limits.</summary>
  public required Func<double, double> ClampK { get; init; }
  /// <summary>Clamps the camera and writes it to the page.</summary>
  public required Action Apply { get; init; }
  /// <summary>A drag has begun: whatever was hovered isn't any more.</summary>
  public required Action OnDragStart { get; init; }
  /// <summary>A mouse or pen moved over the map without dragging.</summary>
  public required Action<PointerEvent> OnHover { get; init; }
  /// <summary>A press let go without dragging.</summary>
  public required Action<PointerEvent> OnTap { get; init; }
  /// <summary>The pointer left the map, not mid-drag.</summary>
  public required Action OnLeave { get; init; }
}

/// <summary>
/// Drag to pan, wheel and pinch to zoom on an SVG map. A press only becomes a drag past 4 pixels, so a tap still
/// picks. <see cref="Dispose"/> takes the listeners off.
/// </summary>
public sealed class PanZoom : IDisposable {
  private readonly SvgElement svg;
  private readonly PanZoomCam cam;
  private readonly PanZoomHooks hooks;
  private readonly List<Action> stops;
  private readonly Dictionary<int, (double x, double y)> pointers = [];
  private Drag? drag;
  private Pinch? pinch;

  public PanZoom(SvgElement svg, PanZoomCam cam, PanZoomHooks hooks) {
    (this.svg, this.cam, this.hooks) = (svg, cam, hooks);
    stops = [
      svg.Listen<PointerEvent>("pointerdown", Down),
      svg.Listen<PointerEvent>("pointermove", Move),
      svg.Listen<PointerEvent>("pointerup", Up),
      svg.Listen<PointerEvent>("pointercancel", Up),
      svg.Listen<PointerEvent>("pointerleave", _ => { if (drag is null) hooks.OnLeave(); }),
      svg.Listen<WheelEvent>("wheel", Wheel, new() { Passive = false }),
    ];
  }

  public void Dispose() => stops.ForEach(stop => stop());

  /// <summary>Sets the scale and moves the camera so the map point under (mx, my) stays put.</summary>
  private void ZoomAround((double x, double y) at, (double x, double y) point, double k) {
    cam.K = hooks.ClampK(k);
    cam.X = point.x - (at.x - cam.Vw / 2) / cam.K;
    cam.Y = point.y - (at.y - cam.Vh / 2) / cam.K;
    hooks.Apply();
  }

  private (double x, double y) MapPoint((double x, double y) at) =>
    (cam.X + (at.x - cam.Vw / 2) / cam.K, cam.Y + (at.y - cam.Vh / 2) / cam.K);

  /// <summary>The two fingers' distance apart and midpoint in the view.</summary>
  private (double distance, (double x, double y) middle) Fingers() {
    var (a, b) = (pointers.Values.First(), pointers.Values.ElementAt(1));
    var view = svg.GetBoundingClientRect();
    return (Num.Hypot(a.x - b.x, a.y - b.y), ((a.x + b.x) / 2 - view.Left, (a.y + b.y) / 2 - view.Top));
  }

  private void Down(PointerEvent e) {
    if (e.Button != 0) return;
    pointers[e.PointerId] = (e.ClientX, e.ClientY);
    svg.SetPointerCapture(e.PointerId);
    cam.Stop();
    if (pointers.Count == 2) {
      var (distance, middle) = Fingers();
      pinch = new(distance, cam.K, MapPoint(middle));
      drag = null;
      svg.ClassList.Add("panning");
    } else if (pointers.Count == 1) {
      drag = new() { X = e.ClientX, Y = e.ClientY, CamX = cam.X, CamY = cam.Y };
    }
  }

  private void Move(PointerEvent e) {
    if (pointers.ContainsKey(e.PointerId)) pointers[e.PointerId] = (e.ClientX, e.ClientY);
    if (pinch is not null && pointers.Count >= 2) {
      var (distance, middle) = Fingers();
      ZoomAround(middle, pinch.Point, pinch.K * distance / Math.Max(pinch.Distance, 1));
      return;
    }
    if (drag is not null && DragTo(drag, e)) return;
    if (e.PointerType is "mouse" or "pen") hooks.OnHover(e);
  }

  /// <summary>Moves the map with the pointer, once it's far enough for a drag.</summary>
  private bool DragTo(Drag from, PointerEvent e) {
    var (dx, dy) = (e.ClientX - from.X, e.ClientY - from.Y);
    if (!from.Moved && Num.Hypot(dx, dy) > 4) {
      from.Moved = true;
      svg.ClassList.Add("dragging", "panning");
      hooks.OnDragStart();
    }
    if (!from.Moved) return false;
    cam.X = from.CamX - dx / cam.K;
    cam.Y = from.CamY - dy / cam.K;
    hooks.Apply();
    return true;
  }

  private void Up(PointerEvent e) {
    var wasPinch = pinch is not null;
    pointers.Remove(e.PointerId);
    if (pointers.Count < 2) pinch = null;
    var wasDrag = drag?.Moved == true;
    drag = null;
    if (wasPinch) {
      if (pointers.Count == 0) svg.ClassList.Remove("panning");
      return;
    }
    svg.ClassList.Remove("dragging", "panning");
    if (!wasDrag && e.Type == "pointerup") hooks.OnTap(e);
  }

  private void Wheel(WheelEvent e) {
    e.PreventDefault();
    cam.Stop();
    var view = svg.GetBoundingClientRect();
    var at = (e.ClientX - view.Left, e.ClientY - view.Top);
    ZoomAround(at, MapPoint(at), cam.K * Math.Exp(-e.DeltaY * (e.DeltaMode == 1 ? 0.05 : 0.0015)));
  }

  private sealed class Drag {
    public required double X { get; init; }
    public required double Y { get; init; }
    public required double CamX { get; init; }
    public required double CamY { get; init; }
    public bool Moved { get; set; }
  }

  private sealed record Pinch(double Distance, double K, (double x, double y) Point);
}
