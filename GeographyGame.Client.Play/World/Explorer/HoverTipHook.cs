namespace GeographyGame.Client.World.Explorer;

public sealed record HoverTipInfo {
  public required Target? Hover { get; init; }
  public required Action<Target?> SetHover { get; init; }
  public required Ref<HtmlDivElement> TipRef { get; init; }
  public required Action<Target?, PointerEvent> OnHover { get; init; }
  public required Action OnLeave { get; init; }
}

public static class HoverTipHook {
  /// <summary>What the pointer is over, and the tooltip that follows it inside the atlas root (moved directly, not re-rendered).</summary>
  public static HoverTipInfo UseHoverTip(Ref<HtmlDivElement> rootRef) {
    var (hover, setHover) = UseState<Target?>(null);
    var tipRef = UseRef<HtmlDivElement>();
    var onHover = UseCallback((Target? target, PointerEvent e) => {
      setHover(target);
      if (tipRef.Current is not { } tip || rootRef.Current is not { } root) return;
      tip.Style.Display = target is null ? "none" : "block";
      if (target is null) return;
      var box = root.GetBoundingClientRect();
      tip.Style.Left = $"{Math.Min(e.ClientX - box.Left, box.Width - 290)}px";
      tip.Style.Top = $"{e.ClientY - box.Top}px";
    }, [rootRef, tipRef]);
    var onLeave = UseCallback(() => {
      setHover(null);
      if (tipRef.Current is { } tip) tip.Style.Display = "none";
    }, [tipRef]);
    return new() { Hover = hover, SetHover = setHover.Invoke, TipRef = tipRef, OnHover = onHover, OnLeave = onLeave };
  }
}
