namespace GeographyGame.Client.Ui;

/// <summary>A map camera: the point in map units at the centre of the view, the scale, the view's size, and the running animation.</summary>
public class PanZoomCam {
  private Action? stopFlight;

  public double X { get; set; }
  public double Y { get; set; }
  public double K { get; set; } = 1;
  public double Vw { get; set; } = 1;
  public double Vh { get; set; } = 1;
  /// <summary>Whether the first view has been set.</summary>
  public bool Placed { get; set; }

  /// <summary>Moves the camera over 600 ms, zooming evenly on a log scale, or at once when `instant`.</summary>
  public void FlyTo(SvgElement? svg, (double x, double y, double k) to, Action apply, bool instant = false) {
    Stop();
    if (instant) {
      (X, Y, K) = to;
      apply();
      return;
    }
    var from = (x: X, y: Y, k: K);
    var began = Window.Performance.Now();
    svg?.ClassList.Add("panning");
    void Step(double now) {
      var t = Math.Clamp((now - began) / 600, 0, 1);
      var e = Ease(t);
      K = Math.Exp(Math.Log(from.k) + (Math.Log(to.k) - Math.Log(from.k)) * e);
      X = from.x + (to.x - from.x) * e;
      Y = from.y + (to.y - from.y) * e;
      apply();
      if (t < 1) stopFlight = Window.RequestAnimationFrame(Step);
      else svg?.ClassList.Remove("panning");
    }
    stopFlight = Window.RequestAnimationFrame(Step);
  }

  /// <summary>Ends a flight where it is.</summary>
  public void Stop() {
    stopFlight?.Invoke();
    stopFlight = null;
  }

  /// <summary>Takes the view's size from the element that shows it.</summary>
  public void Measure(SvgElement svg) {
    var view = svg.GetBoundingClientRect();
    Vw = Math.Max(1, view.Width);
    Vh = Math.Max(1, view.Height);
  }

  /// <summary>The CSS or SVG transform that draws map units in the view.</summary>
  public string Transform => $"translate({Vw / 2 - X * K} {Vh / 2 - Y * K}) scale({K})";

  private static double Ease(double t) => t < 0.5 ? 4 * t * t * t : 1 - Math.Pow(-2 * t + 2, 3) / 2;
}
