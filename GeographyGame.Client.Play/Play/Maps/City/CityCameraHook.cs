namespace GeographyGame.Client.Play.Maps.City;

public static class CityCameraHook {
  /// <summary>
  /// The city map's camera: it opens on the city centre and fits the screen as it resizes; drag pans, the wheel and a
  /// pinch zoom, and hovering or tapping a pin calls `onPin`.
  /// </summary>
  public static void UseCityCamera(Ref<SvgElement> svgRef, Ref<SvgElement> layerRef, CityMapFile map, Action<string?, bool> onPin) {
    var pin = UseEffectEvent(onPin);
    UseLayoutEffect(() => {
      var svg = svgRef.Current!;
      var camera = new CityCamera(map, svg, layerRef.Current!);
      var observer = new ResizeObserver(_ => camera.Resize());
      observer.Observe(svg);
      camera.Resize();
      var gestures = new PanZoom(svg, camera, new() {
        ClampK = camera.ClampK,
        Apply = camera.Apply,
        OnDragStart = () => pin(null, false),
        OnHover = e => pin(PinsParts.PinAt(svg, e.ClientX, e.ClientY), false),
        OnTap = e => { if (PinsParts.PinAt(svg, e.ClientX, e.ClientY) is { } code) pin(code, true); },
        OnLeave = () => pin(null, false),
      });
      return () => {
        observer.Dispose();
        camera.Stop();
        gestures.Dispose();
      };
    }, [map, svgRef, layerRef]);
  }
}
