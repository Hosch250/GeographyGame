using System.Runtime.CompilerServices;

namespace GeographyGame.Client.Play;

public sealed record TripDay {
  public required int Day { get; init; }
  public required bool Full { get; init; }
  public required int First { get; init; }
  public required int Last { get; init; }
}

public static class DestinationRules {
  /// <summary>
  /// Helpers for destination games: a route is a trip of days, each a full day (one slot) or a
  /// split day (an AM slot then a PM slot). The server checks every move; these only decide what to light up and say.
  /// </summary>
  public static string TemplateLetter(int template) => ((char)('A' + template)).ToString();

  private static readonly ConditionalWeakTable<Destination, Dictionary<string, DestinationPlace>> PlacesByDeck = [];

  /// <summary>A place in the deck by code, or undefined.</summary>
  public static DestinationPlace? PlaceOf(Destination destination, string code) {
    return PlacesByDeck.GetValue(destination, d => d.Places.ToDictionary(place => place.Code)).GetValueOrDefault(code);
  }

  /// <summary>The route's slots in play order for a template: day 1 AM, day 1 PM, day 2 full, ...</summary>
  public static IReadOnlyList<DaySlot> SlotsFor(Destination destination, int template) {
    var full = destination.Templates.At(template) ?? [];
    return Enumerable.Range(0, destination.TripDays).SelectMany(day => full.Contains(day) ? (DaySlot[])[DaySlot.Full] : [DaySlot.Am, DaySlot.Pm]).ToList();
  }

  /// <summary>Full tiles go in full days; half tiles go in AM or PM slots they are not barred from.</summary>
  public static bool Fits(Destination destination, Tile tile, DaySlot slot) {
    var place = PlaceOf(destination, tile.Iso);
    if (place is null) {
      return true;
    }
    if (slot == DaySlot.Full) {
      return place.FullDay;
    }
    return !place.FullDay && (place.Only is null || place.Only == slot);
  }

  /// <summary>Groups route positions into days: a full day is one position, a split day two (AM, PM).</summary>
  public static IReadOnlyList<TripDay> TripDays(IReadOnlyList<DaySlot> slots) {
    List<TripDay> days = [];
    for (int i = 0; i < slots.Count; i++) {
      if (slots[i] == DaySlot.Full) {
        days.Add(new TripDay { Day = days.Count + 1, Full = true, First = i, Last = i });
      } else if (slots[i] == DaySlot.Am) {
        days.Add(new TripDay { Day = days.Count + 1, Full = false, First = i, Last = i + 1 });
        i++;
      }
    }
    return days;
  }

  private static readonly IReadOnlyDictionary<DaySlot, string> HalfNames = new Dictionary<DaySlot, string> { [DaySlot.Full] = "", [DaySlot.Am] = " AM", [DaySlot.Pm] = " PM" };

  /// <summary>"Day 3 PM" or "Day 4" for a route position.</summary>
  public static string SlotLabel(IReadOnlyList<DaySlot> slots, int index) {
    var day = TripDays(slots).FirstOrDefault(d => index >= d.First && index <= d.Last);
    return day is not null ? $"Day {day.Day}{HalfNames[slots[index]]}" : $"Stop {index + 1}";
  }

  /// <summary>"1 AM", "1 PM", "2": compact labels for pills and list rows.</summary>
  public static string SlotShort(IReadOnlyList<DaySlot> slots, int index) {
    var day = TripDays(slots).FirstOrDefault(d => index >= d.First && index <= d.Last);
    return day is not null ? $"{day.Day}{HalfNames[slots[index]]}" : $"{index + 1}";
  }

  /// <summary>What kind of day a tile takes, in words: "Full day", "Half day", "Morning only" or "Afternoon only".</summary>
  public static string DayKind(Destination destination, Tile tile) {
    var place = PlaceOf(destination, tile.Iso);
    if (place is null) {
      return "";
    }
    if (place.FullDay) {
      return "Full day";
    }
    return place.Only == DaySlot.Am ? "Morning only" : place.Only == DaySlot.Pm ? "Afternoon only" : "Half day";
  }

  /// <summary>Where a tile can go, as a hint: "replaces a full day", "fits a morning or afternoon", "fits a morning".</summary>
  public static string FitsWhere(Destination destination, Tile tile) {
    var place = PlaceOf(destination, tile.Iso);
    if (place is null) {
      return "";
    }
    if (place.FullDay) {
      return "fits a full day";
    }
    return place.Only == DaySlot.Am ? "fits a morning" : place.Only == DaySlot.Pm ? "fits an afternoon" : "fits a morning or afternoon";
  }

  /// <summary>The slots the viewer's own route uses: from the server once the game starts, or from their template before it.</summary>
  public static IReadOnlyList<DaySlot>? MySlots(Game game) {
    if (game.Destination is null) {
      return null;
    }
    if (game.Me?.Slots is not null) {
      return game.Me.Slots;
    }
    var me = game.Players.FirstOrDefault(p => p.IsMe);
    return SlotsFor(game.Destination, me?.Template ?? 0);
  }
}
