namespace GeographyGame.Client.World.Drawing;

/// <summary>What a map tells its parent about the pointer.</summary>
public sealed record MapEvents {
  public Action<Target?, PointerEvent>? OnHover { get; init; }
  public Action? OnLeave { get; init; }
  public Action<Target?>? OnSelect { get; init; }
  /// <summary>A pin hovered (or null when it's left), or clicked with `select`. Null without pins.</summary>
  public Action<string?, bool>? OnPin { get; init; }
}

public static class MapPointerHook {
  /// <summary>Drag to pan, wheel and pinch to zoom; hovering and clicking report the place, link or pin under the pointer.</summary>
  public static void UseMapPointer(Ref<SvgElement> svgRef, MapCamera camera, MapEvents events) {
    var onHover = UseEffectEvent((PointerEvent e) => Hover(svgRef.Current!, events, e));
    var onTap = UseEffectEvent((PointerEvent e) => Tap(svgRef.Current!, events, e));
    var onDragStart = UseEffectEvent(() => events.OnLeave?.Invoke());
    var onLeave = UseEffectEvent(() => {
      events.OnLeave?.Invoke();
      events.OnPin?.Invoke(null, false);
    });

    UseEffect(() => {
      var gestures = new PanZoom(svgRef.Current!, camera, new() {
        ClampK = camera.ClampK,
        Apply = camera.Apply,
        OnDragStart = onDragStart,
        OnHover = onHover,
        OnTap = onTap,
        OnLeave = onLeave,
      });
      return gestures.Dispose;
    }, [svgRef, camera]);
  }

  private static void Hover(SvgElement svg, MapEvents events, PointerEvent e) {
    // a pin is on top of the place it stands in
    var pin = events.OnPin is null ? null : PinsParts.PinAt(svg, e.ClientX, e.ClientY);
    events.OnPin?.Invoke(pin, false);
    events.OnHover?.Invoke(pin is null ? TargetAt(svg, e.ClientX, e.ClientY) : null, e);
  }

  private static void Tap(SvgElement svg, MapEvents events, PointerEvent e) {
    if (events.OnPin is { } onPin && PinsParts.PinAt(svg, e.ClientX, e.ClientY) is { } pin) onPin(pin, true);
    else events.OnSelect?.Invoke(TargetAt(svg, e.ClientX, e.ClientY));
  }

  /// <summary>The place or transport link under a screen point, if it's on this map.</summary>
  private static Target? TargetAt(SvgElement svg, double x, double y) {
    if (Document.ElementFromPoint(x, y) is not { } element || !svg.Contains(element)) return null;
    if (element.Closest("[data-tc]") is { } link) return new(link.Dataset["tc"]!, link.Dataset["td"]);
    return element.Closest("[data-c]") is { } place ? new(place.Dataset["c"]!) : null;
  }
}
