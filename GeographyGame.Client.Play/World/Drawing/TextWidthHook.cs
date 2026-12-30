namespace GeographyGame.Client.World.Drawing;

public static class TextWidthHook {
  /// <summary>
  /// An SVG text's drawn width, in its own units, for sizing the pill behind it: `guess` until it is measured, as a
  /// character count can't know how wide a bold "W" or "m" is.
  /// </summary>
  public static (Ref<SvgElement> text, double width) UseTextWidth(string text, double guess) {
    var element = UseRef<SvgElement>();
    var (width, setWidth) = UseState<double?>(null);
    UseLayoutEffect(async cancel => {
      void Measure() {
        var measured = element.Current?.As<SvgTextContentElement>().GetComputedTextLength();
        setWidth(measured > 0 ? measured : null);
      }
      Measure();
      // a web font that arrives later draws the text wider or narrower
      await Document.Fonts.Ready;
      if (!cancel.IsCancellationRequested) Measure();
    }, [text]);
    return (element, width ?? guess);
  }
}
