namespace GeographyGame.Client.World.Drawing;

/// <summary>How much of the map the surrounding panels cover, in pixels from each edge.</summary>
public sealed record Insets {
  public double T { get; init; }
  public double R { get; init; }
  public double B { get; init; }
  public double L { get; init; }
}

/// <summary>`Pad` is free space around the box in pixels; `Nudge` frames a place with room around it, in or out.</summary>
public sealed record FlyOptions(double Pad = 50, double MaxK = 40, bool Nudge = false);

/// <summary>The moves a map's parent can ask for.</summary>
public sealed record MapHandle {
  public required Action<Box, FlyOptions> FlyTo { get; init; }
  /// <summary>The deck, or the whole world without one.</summary>
  public required Action Home { get; init; }
  public required Action<double> ZoomBy { get; init; }
  public required Action<Target> Show { get; init; }
  public required Action<RoutePath> ShowRoute { get; init; }
  /// <summary>Pans a place or link to the middle of the free view, framing it.</summary>
  public required Action<Target> Center { get; init; }
}
