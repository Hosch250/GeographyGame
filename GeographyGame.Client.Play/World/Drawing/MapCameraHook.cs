namespace GeographyGame.Client.World.Drawing;

/// <summary>What the camera reads from the map's latest render.</summary>
public sealed record MapSettings(AtlasDeck? Deck, Func<Insets>? Insets, double PlaceMaxK);

public static class MapCameraHook {
  /// <summary>
  /// A camera for the map in `svg`, which moves `layer`. It fits the first view to the deck (or the world), follows the
  /// view's size, and gives its moves to the parent through `handle`.
  /// </summary>
  public static MapCamera UseMapCamera(Ref<SvgElement> svg, Ref<SvgElement> layer, Atlas atlas, MapSettings settings, Ref<MapHandle>? handle) {
    var latest = UseRef(settings);
    UseLayoutEffect(() => { latest.Current = settings; }, [settings]);
    var camera = UseMemo(() => new MapCamera(atlas, svg, layer, () => latest.Current!), [atlas, svg, layer]);

    UseLayoutEffect(() => {
      if (handle is null) return null;
      handle.Current = camera.Handle();
      return () => handle.Current = null;
    }, [handle, camera]);

    UseLayoutEffect(() => {
      var observer = new ResizeObserver(_ => camera.Resize());
      observer.Observe(svg.Current!);
      camera.Resize();
      return () => {
        camera.Stop();
        observer.Dispose();
      };
    }, [camera, svg]);

    return camera;
  }
}
