namespace GeographyGame.Client.Details;

public static class PlaceParamHook {
  /// <summary>
  /// The place whose details are open, kept in the URL as `?place=&lt;code&gt;` so a link to it can be shared. Setting it
  /// keeps every other query parameter. Opening a sheet adds a history entry (Back closes it); switching or closing
  /// replaces it.
  /// </summary>
  public static (string? place, Action<string?> setPlace) UsePlaceParam() {
    var address = Routing.UseAddress();
    var navigation = Routing.UseNavigation();
    var place = address.Query["place"];
    if (place == "") place = null;

    var setPlace = UseCallback(
      (string? code) => navigation.To(address.WithQuery("place", code).ToString(), replace: place is not null || code is null, keepScroll: true),
      [navigation, address, place]);
    return (place, setPlace);
  }
}
