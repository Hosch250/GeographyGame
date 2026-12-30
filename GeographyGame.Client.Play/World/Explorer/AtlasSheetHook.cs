namespace GeographyGame.Client.World.Explorer;

public sealed record AtlasSheetInfo {
  public required SheetStop Stop { get; init; }
  public required Action<SheetStop> SetStop { get; init; }
  public required SheetDragInfo Drag { get; init; }
  public bool Closed => Stop == SheetStop.Closed;
  public bool Full => Stop == SheetStop.Full;
}

public static class AtlasSheetHook {
  /// <summary>
  /// The guidebook panel's state: closed, or open (half or full height as a phone's bottom sheet), with the drag handle
  /// that moves the sheet between those stops.
  /// </summary>
  public static AtlasSheetInfo UseAtlasSheet() {
    var (stop, setStop) = UseState(SheetStop.Open);
    var drag = SheetDragHook.UseSheetDrag(
      stop: stop,
      onStop: setStop.Invoke,
      onTap: () => setStop(stop == SheetStop.Open ? SheetStop.Full : SheetStop.Open),
      label: stop == SheetStop.Full ? "Shrink the panel" : "Expand the panel");
    return new() { Stop = stop, SetStop = setStop.Invoke, Drag = drag };
  }
}
