namespace GeographyGame.Client.Details;

public static class LongPressHook {
  private const double Delay = 500;
  private const double Slop = 10;

  /// <summary>
  /// Press and hold to run `action` (opens a place's details on tiles too small for an ⓘ button). The click that
  /// ends a long press is swallowed, so holding a tile never also plays it. Pass null to turn it off.
  /// </summary>
  public static Html.HtmlProps UseLongPress(Action? action) {
    var stopTimer = UseRef<Action?>();
    var start = UseRef<(double x, double y)?>();
    var fired = UseRef(false);

    UseEffect(() => () => stopTimer.Current?.Invoke(), Deps.Once);

    if (action is null) return new();

    void Cancel() {
      stopTimer.Current?.Invoke();
      start.Current = null;
    }

    return new() {
      // any new press clears a long press whose release landed elsewhere (on the sheet it opened), so the next click,
      // the tile's own or its ⓘ's, isn't swallowed; capture, since the ⓘ stops its press from bubbling
      onPointerDownCapture = Html.onPointerDownCapture.Of(() => {
        fired.Current = false;
      }),
      onPointerDown = Html.onPointerDown.Of(e => {
        if (e.Button != 0) return;
        start.Current = (e.ClientX, e.ClientY);
        stopTimer.Current?.Invoke();
        stopTimer.Current = Window.SetTimeout(() => {
          fired.Current = true;
          start.Current = null;
          action();
        }, Delay);
      }),
      onPointerMove = Html.onPointerMove.Of(e => {
        if (start.Current is var (x, y) && Num.Hypot(e.ClientX - x, e.ClientY - y) > Slop) Cancel();
      }),
      onPointerUp = Html.onPointerUp.Of(Cancel),
      onPointerLeave = Html.onPointerLeave.Of(Cancel),
      onPointerCancel = Html.onPointerCancel.Of(Cancel),
      onClickCapture = Html.onClickCapture.Of(e => {
        if (!fired.Current) return;
        fired.Current = false;
        e.PreventDefault();
        e.StopPropagation();
      }),
      // a long touch would otherwise open the browser's menu
      onContextMenu = Html.onContextMenu.Of(e => {
        if (e.PointerType != "mouse") e.PreventDefault();
      }),
    };
  }
}
