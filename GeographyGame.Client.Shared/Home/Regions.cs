namespace GeographyGame.Client.Home;

/// <summary>One entry per backend `TileSet` value. Set `available: false` to show a region as "Coming soon".</summary>
public sealed record Region {
  public required int TileSet { get; init; }
  public required string Name { get; init; }
  public required string Blurb { get; init; }
  public required string Color { get; init; }
  public required string Cover { get; init; }
  public required bool Available { get; init; }
  /// <summary>Countries and sea or transport links in the deck (GeographyGame.Games/Decks), for the lobby's preview.</summary>
  public required int Countries { get; init; }
  public required int Links { get; init; }
}

public static class Regions {
  public static readonly IReadOnlyList<Region> All = [
    new Region {
      TileSet = 0,
      Countries = 41,
      Links = 6,
      Name = "North America",
      Blurb = "Canada to Panama, the Caribbean and the oceans between",
      Color = "#e8823a",
      Cover = "/north-america-svgs/cover.svg",
      Available = true,
    },
    new Region {
      TileSet = 1,
      Countries = 15,
      Links = 7,
      Name = "South America",
      Blurb = "Colombia to Tierra del Fuego, plus the Falklands",
      Color = "#2f9e72",
      Cover = "/region-covers/south-america.svg",
      Available = true,
    },
    new Region {
      TileSet = 2,
      Countries = 47,
      Links = 9,
      Name = "Europe",
      Blurb = "Iceland to the Urals, the Mediterranean and the North Sea",
      Color = "#4f7fd1",
      Cover = "/region-covers/europe.svg",
      Available = true,
    },
    new Region {
      TileSet = 3,
      Countries = 55,
      Links = 9,
      Name = "Africa",
      Blurb = "Morocco to the Cape, Madagascar and the Red Sea",
      Color = "#c99a2e",
      Cover = "/region-covers/africa.svg",
      Available = true,
    },
    new Region {
      TileSet = 4,
      Countries = 49,
      Links = 12,
      Name = "Asia",
      Blurb = "Turkey to Japan, Siberia to Indonesia",
      Color = "#d65a5a",
      Cover = "/region-covers/asia.svg",
      Available = true,
    },
    new Region {
      TileSet = 5,
      Countries = 24,
      Links = 6,
      Name = "Oceania",
      Blurb = "Australia, New Zealand and the Pacific islands",
      Color = "#8a6bd1",
      Cover = "/region-covers/oceania.svg",
      Available = true,
    },
  ];

  public static readonly Region UnknownRegion = new Region {
    TileSet = -1,
    Name = "Unknown region",
    Blurb = "",
    Color = "var(--line)",
    Cover = "",
    Available = false,
    Countries = 0,
    Links = 0,
  };

  public static Region RegionFor(int tileSet) => All.FirstOrDefault(r => r.TileSet == tileSet) ?? UnknownRegion;

  public static IReadOnlyList<Region> AvailableRegions() => All.Where(r => r.Available).ToList();
}
