namespace GeographyGame.Client.Play.Maps.City;

public static class CityMaps {
  /// <summary>Each map file is fetched once per session.</summary>
  private static readonly Dictionary<string, Task<CityMapFile>> Files = [];

  /// <summary>The deck's city map: null while it loads, and with `error` if it couldn't be fetched.</summary>
  public static (CityMapFile? map, bool error) UseCityMap(string deck) {
    var (state, setState) = UseState<(string deck, CityMapFile? map, bool error)>((deck, null, false));
    UseEffect(async cancel => {
      CityMapFile? map = null;
      try {
        if (!Files.ContainsKey(deck)) Files[deck] = Http.GetFile<CityMapFile>($"/city-maps/{Uri.EscapeDataString(deck)}.json");
        map = await Files[deck];
      } catch (Exception) {
        Files.Remove(deck); // a failed load is tried again next time
      }
      if (!cancel.IsCancellationRequested) setState((deck, map, map is null));
    }, [deck]);
    return state.deck == deck ? (state.map, state.error) : (null, false);
  }
}
