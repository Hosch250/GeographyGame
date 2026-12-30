namespace GeographyGame.Client.Ui;

/// <summary>A bottom sheet's resting heights, lowest first. Closed is out of sight, or only its head.</summary>
public enum SheetStop { Closed, Open, Full }

public sealed record SheetDragInfo {
  public required double Offset { get; init; }
  public required bool Dragging { get; init; }
  /// <summary>Spread on the handle element.</summary>
  public required Html.HtmlProps Handle { get; init; }
}

public static class SheetDragHook {
  /// <summary>Moving the pointer this far turns a tap on the handle into a drag.</summary>
  private const int DragStart = 6;

  /// <summary>A drag shorter than this snaps back to where it started.</summary>
  private const int Snap = 48;

  /// <summary>
  /// Swallows the click the browser sends when a drag ends: the pointer is often over the scrim by then, and that click
  /// would close the sheet. If no click comes, the listener goes once this input has been handled.
  /// </summary>
  private static void SwallowNextClick() {
    var stop = Window.Listen("click", (MouseEvent e) => {
      e.StopPropagation();
      e.PreventDefault();
    }, new() { Capture = true, Once = true });
    Window.SetTimeout(stop, 0);
  }

  /// <summary>
  /// A phone bottom sheet's grab handle. Dragging it moves the sheet with the pointer (`offset`, in px, up is positive)
  /// and letting go moves it one stop up or down, or two for a long drag. A tap, Enter or Space calls `onTap`. Spread
  /// `handle` on the handle element.
  /// </summary>
  public static SheetDragInfo UseSheetDrag(SheetStop stop, Action<SheetStop> onStop, Action onTap, string label) {
    var (offset, setOffset) = UseState<double?>(null);
    var startY = UseRef<double?>();

    void Release() {
      startY.Current = null;
      setOffset(null);
    }

    void Finish() {
      if (startY.Current is null) return;
      if (offset is { } dragged) {
        SwallowNextClick();
        if (Math.Abs(dragged) >= Snap) onStop(NextStop(stop, dragged));
      } else {
        onTap();
      }
      Release();
    }

    var handle = new Html.HtmlProps {
      role = "button",
      tabIndex = 0,
      ["aria-label"] = label,
      onPointerDown = Html.onPointerDown.Of(e => {
        startY.Current = e.ClientY;
        e.CurrentTarget?.SetPointerCapture(e.PointerId);
      }),
      onPointerMove = Html.onPointerMove.Of(e => {
        if (startY.Current is not { } start) return;
        var up = start - e.ClientY;
        if (offset is not null || Math.Abs(up) > DragStart) setOffset(up);
      }),
      onPointerUp = Html.onPointerUp.Of(Finish),
      // the browser can drop the capture without a pointerup: settle a drag there too (after a pointerup it does nothing)
      onLostPointerCapture = Html.onLostPointerCapture.Of(() => { if (offset is null) Release(); else Finish(); }),
      onPointerCancel = Html.onPointerCancel.Of(Release),
      onKeyDown = Html.onKeyDown.Of(e => {
        if (e.Key is not ("Enter" or " ")) return;
        e.PreventDefault();
        onTap();
      }),
    };

    return new SheetDragInfo { Offset = offset ?? 0, Dragging = offset is not null, Handle = handle };
  }

  private static SheetStop NextStop(SheetStop stop, double dragged) {
    var steps = Math.Max(1, Num.Round(Math.Abs(dragged) / (Window.InnerHeight / 4)));
    return (SheetStop)Math.Clamp((int)stop + Math.Sign(dragged) * steps, (int)SheetStop.Closed, (int)SheetStop.Full);
  }

  /// <summary>A sheet's height while dragging: its resting height plus the drag, kept between nothing and its container.</summary>
  public static string DraggedHeight(string resting, double offset) => $"clamp(0px, calc({resting} + {offset}px), 100%)";
}
