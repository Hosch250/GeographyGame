namespace GeographyGame.Client.Play.Maps.City;

/// <summary>A city map's camera. It writes straight to the page, without rendering.</summary>
public sealed class CityCamera(CityMapFile map, SvgElement svg, SvgElement layer) : PanZoomCam {
  /// <summary>The scale that fits the city centre in the view.</summary>
  private double homeK = 1;

  public double ClampK(double k) => Math.Max(Fit(map.Box, 0) * 0.85, Math.Min(homeK * 60, k));

  public void Apply() {
    var (x0, y0, x1, y1) = map.Box;
    K = ClampK(K);
    // keep some of the map on screen
    X = Math.Clamp(X, x0, x1);
    Y = Math.Clamp(Y, y0, y1);
    layer.SetAttribute("transform", Transform);
    svg.Style.SetProperty("--inv", $"{1 / K}");
    // far out, the centre's primary roads and rivers would only be a smudge
    var zoom = K < homeK * 0.35 ? "far" : K > homeK * 2.5 ? "near" : "mid";
    if (svg.Dataset["zoom"] != zoom) svg.Dataset["zoom"] = zoom;
  }

  /// <summary>Takes the view's size. The first time, it opens on the city centre.</summary>
  public void Resize() {
    Measure(svg);
    homeK = Fit(map.Core, Math.Min(40, Vw / 12));
    if (!Placed && Vw > 1) {
      Placed = true;
      var (x0, y0, x1, y1) = map.Core;
      (X, Y, K) = ((x0 + x1) / 2, (y0 + y1) / 2, homeK);
    }
    Apply();
  }

  private double Fit(Box box, double pad) {
    var (x0, y0, x1, y1) = box;
    return Math.Min((Vw - pad * 2) / Math.Max(x1 - x0, 1), (Vh - pad * 2) / Math.Max(y1 - y0, 1));
  }
}
