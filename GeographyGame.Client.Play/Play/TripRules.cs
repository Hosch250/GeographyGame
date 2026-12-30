using System.Runtime.CompilerServices;

namespace GeographyGame.Client.Play;

public sealed class TripDayGroup {
  public required int Day { get; init; }
  public required int First { get; init; }
  public required int Last { get; set; }
  public required bool Travel { get; init; }
  public int? Leg { get; init; }
}

public static class TripRules {
  /// <summary>
  /// Helpers for trail and journey games: a route of slots that fills as the game goes, grouped into days. Trails climb
  /// through stages (start, walks, camps, finish); journeys visit legs (cities) of full or half days with a travel day
  /// between them. The server checks every move and sends the open slots; these only decide what to light up and say.
  /// </summary>
  public static bool IsTrail(Route route) => route.Kind == RouteDeckKind.Trail;

  /// <summary>
  /// A trail stage's colour, by its 1-based number: tile bands and the stage list share it, so a stage reads the same
  /// everywhere. Dark enough for the bands' white text; they repeat past eight stages.
  /// </summary>
  public static readonly IReadOnlyList<string> StageColors = ["#2f6fa8", "#2e7d6b", "#5d7a2a", "#a35f1a", "#a8443a", "#7a4ea3", "#4a5f80", "#92406e"];

  public static string StageColor(int stage) => StageColors[(stage - 1) % StageColors.Count];

  private static readonly ConditionalWeakTable<Route, Dictionary<string, RoutePlace>> PlacesByRoute = [];

  /// <summary>A place in the trail or journey by code, or undefined.</summary>
  public static RoutePlace? TripPlace(Route route, string code) {
    return PlacesByRoute.GetValue(route, r => r.Places.ToDictionary(place => place.Code)).GetValueOrDefault(code);
  }

  private static readonly ConditionalWeakTable<Route, List<TripDayGroup>> Groups = [];

  /// <summary>The route's slots grouped by day, in order.</summary>
  public static IReadOnlyList<TripDayGroup> TripDayGroups(Route route) => Groups.GetValue(route, GroupDays);

  private static List<TripDayGroup> GroupDays(Route route) {
    List<TripDayGroup> days = [];
    foreach (var (i, slot) in route.Slots.Index()) {
      if (days is [.., var last] && last.Day == slot.Day) last.Last = i;
      else days.Add(new() { Day = slot.Day, First = i, Last = i, Travel = slot.Kind == RouteSlotKind.Travel, Leg = slot.Leg });
    }
    return days;
  }

  /// <summary>
  /// Trails: the stages each slot can still hold, [first, last] (1-based), as the placed tiles bound it. A trail goes
  /// forward only, so a slot comes no earlier than the stage of the last staged tile before it and no later than that of
  /// the first after it; a filled slot holds its own tile's stage. Tiles of any stage (and transport) bound nothing.
  /// </summary>
  public static IReadOnlyList<(int, int)> TrailStageBounds(Route route, IReadOnlyList<Tile?> tiles) {
    int? StageAt(int i) => (tiles[i] is not null ? (TripPlace(route, tiles[i]!.Iso)?.Section ?? null) : (int?)null);
    var last = route.Sections.Count;
    List<(int, int)> bounds = [];
    var lo = 1;
    for (int i = 0; i < route.Slots.Count; i++) {
      var s = StageAt(i);
      if (s is not null) lo = s.Value;
      bounds.Add((lo, last));
    }
    var hi = last;
    for (int i = route.Slots.Count - 1; i >= 0; i--) {
      var s = StageAt(i);
      if (s is not null) hi = s.Value;
      bounds[i] = s is not null ? (s.Value, s.Value) : (bounds[i].Item1, Math.Min(hi, last));
    }
    return bounds;
  }

  /// <summary>
  /// Trails that split: the branch the route is on, once its placed tiles leave only one (a tile shared by every branch
  /// says nothing); null before that, or on a trail that doesn't split.
  /// </summary>
  public static int? TrailBranch(Route route, IReadOnlyList<Tile?> tiles) {
    if (route.Branches?.Count is null or 0) return null;
    IReadOnlyList<int>? on = null;
    foreach (var tile in tiles) {
      var b = tile is not null ? TripPlace(route, tile.Iso)?.Branches : null;
      if (b?.Count is not (null or 0)) on = on is not null ? on.Where(x => b.Contains(x)).ToList() : [.. b];
    }
    return on?.Count == 1 ? on[0] : (int?)null;
  }

  /// <summary>A stage's name (1-based): on a branch, that branch's own name for it ("Mawenzi Tarn"); otherwise the trail's.</summary>
  public static string StageName(Route route, int stage, int? branch = null) {
    var own = branch is not null ? route.Branches?.At(branch.Value)?.Sections[stage - 1] : null;
    return own ?? route.Sections[stage - 1];
  }

  /// <summary>"Stage 2" for one stage, "Stages 2–3" for a span; `named` adds the stage's name: "Stage 2 · Up through Texas".</summary>
  public static string StageSpan(Route route, int first, int last, bool named = false) {
    if (first != last) return $"Stages {first}–{last}";
    return named ? $"Stage {first} · {route.Sections[first - 1]}" : $"Stage {first}";
  }

  /// <summary>
  /// A journey day's city, "Travel day", or a trail day's stages: those its slots can still hold, given the tiles placed
  /// (`bounds` from trailStageBounds), so the stage boundaries show as the route fills.
  /// </summary>
  public static string TripDayName(Route route, TripDayGroup day, IReadOnlyList<(int, int)>? bounds = null) {
    if (day.Travel) return "Travel day";
    if (!IsTrail(route)) return day.Leg is not (null or 0) ? route.Sections[day.Leg.Value - 1] : "";
    if (bounds is null || route.Sections.Count < 2) return "";
    var span = bounds.Take(day.First..(day.Last + 1)).ToList();
    return StageSpan(route, span.Select(b => b.Item1).Min(), span.Select(b => b.Item2).Max());
  }

  public static readonly IReadOnlyDictionary<RouteSlotKind, string> KindNames = new Dictionary<RouteSlotKind, string> {
    [RouteSlotKind.Start] = "Start",
    [RouteSlotKind.Walk] = "Walk",
    [RouteSlotKind.Camp] = "Camp",
    [RouteSlotKind.Finish] = "Finish",
    [RouteSlotKind.Full] = "Full day",
    [RouteSlotKind.Am] = "AM",
    [RouteSlotKind.Pm] = "PM",
    [RouteSlotKind.Travel] = "Travel",
  };

  public static string KindName(RouteSlotKind kind) => KindNames[kind];

  /// <summary>"Day 2 · Camp", "Day 3 AM · Istanbul", "Day 4 · Travel": a slot in words.</summary>
  public static string TripLabel(Route route, int index) {
    var slot = route.Slots.At(index);
    if (slot is null) {
      return $"Stop {index + 1}";
    }
    if (IsTrail(route) || slot.Kind == RouteSlotKind.Travel) {
      return $"Day {slot.Day} · {KindNames[slot.Kind]}";
    }
    var leg = slot.Leg is not (null or 0) ? route.Sections[slot.Leg.Value - 1] : "";
    var half = slot.Kind == RouteSlotKind.Full ? "" : $" {KindNames[slot.Kind]}";
    return $"Day {slot.Day}{half}{(!string.IsNullOrEmpty(leg) ? $" · {leg}" : "")}";
  }

  /// <summary>"2 Camp", "3 AM", "4 ✈": compact labels for pills and list rows.</summary>
  public static string TripShort(Route route, int index) {
    var slot = route.Slots.At(index);
    if (slot is null) {
      return $"{index + 1}";
    }
    switch (slot.Kind) {
      case RouteSlotKind.Full:
        return $"{slot.Day}";
      case RouteSlotKind.Travel:
        return $"{slot.Day} ✈";
      default:
        return $"{slot.Day} {KindNames[slot.Kind]}";
    }
  }

  /// <summary>The slot's empty-state text: its kind, and "gateway" where it hands over to a travel day.</summary>
  public static string SlotHint(Route route, int index) {
    var slot = route.Slots[index];
    return slot.Gateway ? $"{KindNames[slot.Kind]} · gateway" : KindNames[slot.Kind];
  }

  /// <summary>
  /// Whether the tile is the right kind for the slot: its kind, its leg on a journey, a gateway where one is needed.
  /// Links and stage order aren't checked here (the server's open slots cover them for the tile in hand).
  /// </summary>
  public static bool TripKindFits(Route route, Tile tile, int index) {
    var place = TripPlace(route, tile.Iso);
    var slot = route.Slots.At(index);
    if (place is null || slot is null) {
      return true;
    }
    if (!place.Fits.Contains(slot.Kind)) {
      return false;
    }
    if (slot.Kind == RouteSlotKind.Travel) {
      return true;
    }
    if (slot.Leg is not null && place.Section is not null && !IsTrail(route) && place.Section != slot.Leg) {
      return false;
    }
    return !slot.Gateway || place.Gateway;
  }

  /// <summary>What a tile is, in words: "Camp · First camp", "Half day · Istanbul", "Travel", "Any stage".</summary>
  public static string TripKind(Route route, Tile tile) {
    var place = TripPlace(route, tile.Iso);
    if (place is null) {
      return "";
    }
    if (place.WeatherDay is not null) {
      return $"Weather · locks day {place.WeatherDay.Value}";
    }
    var kinds = place.Fits.Contains(RouteSlotKind.Am) && place.Fits.Contains(RouteSlotKind.Pm)
      ? "Half day"
      : string.Join(" or ", place.Fits.Select(k => KindNames[k]));
    // a place on one branch of a trail that splits goes by that branch's stage name and says which branch it is
    var own = place.Branches?.Count == 1 ? place.Branches[0] : (int?)null;
    var side = own is not null && route.Branches?.At(own.Value) is not null ? $" · {route.Branches![own.Value].Name}" : "";
    var section = place.Section is not null
        ? IsTrail(route) && route.Sections.Count > 1
          ? $"stage {place.Section.Value}, {StageName(route, place.Section.Value, own)}{side}"
          : route.Sections[place.Section.Value - 1]
        : IsTrail(route)
          ? "any stage"
          : "";
    var gateway = place.Gateway ? " · gateway" : "";
    return !string.IsNullOrEmpty(section) ? $"{kinds} · {section}{gateway}" : $"{kinds}{gateway}";
  }
}
