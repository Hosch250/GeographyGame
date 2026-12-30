namespace GeographyGame.Client.Play.Maps.Mode;

public static class CloseOnOutsideHook {
  /// <summary>
  /// While open, a click outside `root` or Escape calls `close`. (A fixed scrim can't cover the screen from inside a glass
  /// panel, whose backdrop-filter makes it the scrim's containing block.)
  /// </summary>
  public static void UseCloseOnOutside(bool open, Ref<HtmlElement> root, Action close) {
    UseEffect(() => {
      if (!open) return null;
      var stopPointer = Document.Listen("pointerdown", (PointerEvent e) => {
        if (root.Current?.Contains(e.Target) != true) close();
      });
      var stopKeys = Document.Listen("keydown", (KeyboardEvent e) => {
        if (e.Key == "Escape") close();
      });
      return () => {
        stopPointer();
        stopKeys();
      };
    }, [root, open, close]);
  }
}
