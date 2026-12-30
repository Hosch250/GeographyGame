namespace GeographyGame.Client.Home;

/// <summary>The two kinds of game a deck gives.</summary>
public enum DeckKind { Chain, Trip }

/// <summary>A deck in the lobby: a continent's border chain, or a trip to a country or a city.</summary>
public sealed record Deck {
  public required DeckKind Kind { get; init; }
  public Region? Region { get; init; }
  public DestinationLook? Destination { get; init; }
}

public sealed record DeckGroup {
  public required Region Region { get; init; }
  public required IReadOnlyList<Deck> Decks { get; init; }
}

public static class LobbyDecks {
  public static int DeckTileSet(Deck deck) => deck.Kind == DeckKind.Chain ? deck.Region!.TileSet : deck.Destination!.TileSet;

  public static string DeckName(Deck deck) => deck.Kind == DeckKind.Chain ? deck.Region!.Name : deck.Destination!.Name;

  public static string DeckColor(Deck deck) => deck.Kind == DeckKind.Chain
      ? deck.Region!.Color
      : Destinations.DestinationColor(deck.Destination!);

  public static string DeckBlurb(Deck deck) => deck.Kind == DeckKind.Chain ? deck.Region!.Blurb : deck.Destination!.Blurb;

  /// <summary>"Border chain · 47 countries", "City trip · 45 places".</summary>
  public static string DeckSummary(Deck deck) => deck.Kind == DeckKind.Chain
      ? $"Border chain · {deck.Region!.Countries} countries"
      : deck.Destination!.Kind is DestinationKind.Trail or DestinationKind.Journey
        ? $"{deck.Destination!.Kind} · {deck.Destination!.Days} days · {deck.Destination!.Places} places"
        : $"{deck.Destination!.Kind} trip · {deck.Destination!.Places} places";

  /// <summary>
  /// Every deck of today, grouped by continent: its border chain first, then the trips in it. History decks live in the
  /// Grand Tour's past (tour/), not here.
  /// </summary>
  public static readonly IReadOnlyList<DeckGroup> Groups = Regions.All.Select(region => new DeckGroup {
      Region = region,
      Decks = [
        new Deck { Kind = DeckKind.Chain, Region = region },
        .. Destinations.All.Where(d => d.Region == region.TileSet && d.Year is null).Select(destination => new Deck { Kind = DeckKind.Trip, Destination = destination }),
      ],
    }).ToList();

  public static readonly IReadOnlyList<Deck> AllDecks = Groups.SelectMany(group => group.Decks).ToList();

  public static Deck? DeckForTileSet(int tileSet) => AllDecks.FirstOrDefault(deck => DeckTileSet(deck) == tileSet);

  /// <summary>What a search matches: the deck's name, kind, continent, blurb and highlights.</summary>
  public static string DeckSearchText(Deck deck) => (deck.Kind == DeckKind.Chain
      ? $"{deck.Region!.Name} border chain {deck.Region!.Blurb}"
      : string.Join(" ", ((List<string>)[
          deck.Destination!.Name,
          deck.Destination!.Kind.ToString(),
          Destinations.DestinationRegionName(deck.Destination!),
          deck.Destination!.Blurb,
          .. deck.Destination!.Highlights.Select(pair => pair.Item2),
        ]))
    ).ToLowerInvariant();

  /// <summary>The groups and decks a kind (null for both) and a search leave in the list.</summary>
  public static IReadOnlyList<DeckGroup> VisibleDeckGroups(DeckKind? kind, string query) {
    var q = query.Trim().ToLowerInvariant();
    return Groups.Select(item => new DeckGroup {
      Region = item.Region,
      Decks = item.Decks.Where(deck => (kind is null || deck.Kind == kind) &&
          (string.IsNullOrEmpty(q) || DeckSearchText(deck).Contains(q))).ToList(),
    }).Where(group => group.Decks.Count != 0).ToList();
  }
}
