namespace GeographyGame.Client.Achievements;

public enum AchievementCategory { Travel, Turf, Trails, Skill, Trip, Geo, Past, Social, Hidden }

public sealed record AchievementDef {
  public required string Id { get; init; }
  public required AchievementCategory Cat { get; init; }
  public required string Icon { get; init; }
  public required string Name { get; init; }
  /// <summary>One line for the grid.</summary>
  public required string Short { get; init; }
  /// <summary>The full rule, for the details.</summary>
  public required string How { get; init; }
  /// <summary>Hidden until earned.</summary>
  public bool? Secret { get; init; }
  /// <summary>Trip achievements have square badges, like trip stamps.</summary>
  public bool? Sq { get; init; }
  /// <summary>Home turf tiers: games in a row on one deck. Earned once for each deck.</summary>
  public int? Need { get; init; }
  /// <summary>Earned once for each deck, like a tier, but in one game.</summary>
  public bool? PerDeck { get; init; }
}

public sealed record Categories {
  public required AchievementCategory Id { get; init; }
  public required string Name { get; init; }
  public required string Color { get; init; }
}

public sealed record TripleCrownInfo {
  public required string Id { get; init; }
  public required string Icon { get; init; }
  public required string Name { get; init; }
}

public static class AchievementCatalog {
  public static readonly IReadOnlyList<Categories> Categories = [
    new Categories { Id = AchievementCategory.Travel, Name = "Passport", Color = "#4f7fd1" },
    new Categories { Id = AchievementCategory.Turf, Name = "Home turf", Color = "#b8860b" },
    new Categories { Id = AchievementCategory.Trails, Name = "Trails", Color = "#2f9e72" },
    new Categories { Id = AchievementCategory.Skill, Name = "Winning well", Color = "#d65a5a" },
    new Categories { Id = AchievementCategory.Trip, Name = "Trips", Color = "#8a6bd1" },
    new Categories { Id = AchievementCategory.Geo, Name = "Geography", Color = "#34c18a" },
    new Categories { Id = AchievementCategory.Past, Name = "The past", Color = "#a0703c" },
    new Categories { Id = AchievementCategory.Social, Name = "Playing together", Color = "#e8823a" },
    new Categories { Id = AchievementCategory.Hidden, Name = "Secret", Color = "#6b7a90" },
  ];

  public static string TierRule(int need) => $"Finish {need} Grand Tour games in a row on the same deck, won or lost. Earned once for each deck. Finishing a game on another deck starts the count again; games you left neither count nor break it.";

  public static readonly IReadOnlyList<AchievementDef> All = [
    new AchievementDef { Id = "first", Cat = AchievementCategory.Travel, Icon = "🛂", Name = "First stamp", Short = "Finish a game", How = "Finish any Grand Tour game, win or lose." },
    new AchievementDef { Id = "globe", Cat = AchievementCategory.Travel, Icon = "🌍", Name = "Globetrotter", Short = "Win a chain on every continent", How = "Win a border chain on each of the 6 continents." },
    new AchievementDef { Id = "flyer", Cat = AchievementCategory.Travel, Icon = "✈️", Name = "Frequent flyer", Short = "Finish 10 trips", How = "Finish 10 trip games, win or lose." },
    new AchievementDef { Id = "jet", Cat = AchievementCategory.Travel, Icon = "🧳", Name = "Jet-setter", Short = "Finish a trip in every deck", How = "Finish a trip in each of the destination decks." },
    new AchievementDef { Id = "city", Cat = AchievementCategory.Travel, Icon = "🏙️", Name = "City break", Short = "Win a city trip", How = "Win a trip in a city deck, such as Tokyo or Rome." },
    new AchievementDef { Id = "country", Cat = AchievementCategory.Travel, Icon = "🗺️", Name = "Country road", Short = "Win a country trip", How = "Win a trip in a country deck, such as Peru or Iceland." },
    new AchievementDef { Id = "full", Cat = AchievementCategory.Travel, Icon = "📕", Name = "Full passport", Short = "Collect every stamp", How = "Finish a game in every deck: all 6 border chains and every trip." },

    new AchievementDef { Id = "local", Cat = AchievementCategory.Turf, Icon = "🏡", Name = "Local", Need = 3, Short = "3 games in a row on one deck", How = TierRule(3) },
    new AchievementDef { Id = "resident", Cat = AchievementCategory.Turf, Icon = "🗝️", Name = "Resident", Need = 5, Short = "5 games in a row on one deck", How = TierRule(5) },
    new AchievementDef { Id = "native", Cat = AchievementCategory.Turf, Icon = "🏛️", Name = "Native", Need = 10, Short = "10 games in a row on one deck", How = TierRule(10) },
    new AchievementDef {
      Id = "citizen",
      Cat = AchievementCategory.Turf,
      Icon = "🌐",
      Name = "Citizen of the world",
      Short = "Local on 10 decks",
      How = "Become a Local (3 games in a row) on 10 different decks. Jet-setter is for trying every trip; this is for settling in on many decks.",
    },

    new AchievementDef {
      Id = "triple",
      Cat = AchievementCategory.Trails,
      Icon = "👑",
      Name = "Triple Crown",
      Short = "Win all three long US trails",
      How = "Win a game on the Appalachian Trail, the Pacific Crest Trail and the Continental Divide Trail. Each is its own trail deck in the Grand Tour, opened from New York, Los Angeles and the USA.",
    },

    new AchievementDef { Id = "clean", Cat = AchievementCategory.Skill, Icon = "🧼", Name = "Clean sweep", Short = "Win without taking a discard", How = "Win a game in which you never took a tile from a discard pile." },
    new AchievementDef { Id = "scav", Cat = AchievementCategory.Skill, Icon = "🦝", Name = "Scavenger", Short = "Win with 5 tiles from the discards", How = "Win a game in which you took at least 5 tiles from discard piles." },
    new AchievementDef {
      Id = "express",
      Cat = AchievementCategory.Skill,
      Icon = "⚡",
      Name = "Express route",
      Short = "Win fast once your route is full",
      How = "Win within 8 of your turns after your route filled up (12 for a trip). The turns spent filling your route don't count: the deal decides those.",
    },
    new AchievementDef {
      Id = "comeback",
      Cat = AchievementCategory.Skill,
      Icon = "🔄",
      Name = "Comeback",
      Short = "Win from 3 links behind",
      How = "Win after trailing the leader by at least a third of a full route: 3 links in a border chain, 4 or 5 in a trip. Checked after each of your turns once every route is full.",
    },
    new AchievementDef { Id = "photo", Cat = AchievementCategory.Skill, Icon = "📸", Name = "Photo finish", Short = "Win when a rival was 1 link away", How = "Win while another player needed just one more link." },
    new AchievementDef { Id = "house", Cat = AchievementCategory.Skill, Icon = "🏠", Name = "Full house", Short = "Win a game with 4 people", How = "Win a game with 4 people in it. Bots don't count." },
    new AchievementDef { Id = "roll", Cat = AchievementCategory.Skill, Icon = "🔥", Name = "On a roll", Short = "Win 3 games in a row", How = "Win 3 finished games in a row. Games you left don't break the run." },

    new AchievementDef { Id = "early", Cat = AchievementCategory.Trip, Icon = "🌅", Name = "Early bird", Sq = true, Short = "Win with 2 morning-only places", How = "Win a trip with at least 2 places that fit only a morning, like a dawn market or a sunrise hike." },
    new AchievementDef { Id = "owl", Cat = AchievementCategory.Trip, Icon = "🦉", Name = "Night owl", Sq = true, Short = "Win with 2 evening-only places", How = "Win a trip with at least 2 places that fit only an afternoon or evening, like a night market or a show." },
    new AchievementDef { Id = "dawn", Cat = AchievementCategory.Trip, Icon = "🌗", Name = "Dawn to dusk", Sq = true, Short = "A sunrise and a sunset on one day", How = "Win a trip with a morning-only place and an evening-only place on the same day." },
    new AchievementDef { Id = "tmpl", Cat = AchievementCategory.Trip, Icon = "🗓️", Name = "Template master", Sq = true, Short = "Win with templates A, B and C", How = "Win a trip with each of the three itinerary templates." },

    new AchievementDef { Id = "island", Cat = AchievementCategory.Geo, Icon = "⛴️", Name = "Island hopper", Short = "Win using 3 sea or transport links", How = "Win a border chain whose route uses at least 3 sea or transport links." },
    new AchievementDef { Id = "big", Cat = AchievementCategory.Geo, Icon = "🧭", Name = "Crossroads", Short = "Route through a country with 8+ borders", How = "Win a border chain with a country of 8 or more land borders in it, such as Germany or Brazil." },
    new AchievementDef { Id = "land", Cat = AchievementCategory.Geo, Icon = "⛰️", Name = "Landlocked", Short = "Win without touching the sea", How = "Win a border chain in which every country is landlocked." },
    new AchievementDef {
      Id = "offbeat",
      Cat = AchievementCategory.Geo,
      Icon = "🛤️",
      Name = "Off the beaten track",
      PerDeck = true,
      Short = "Win through a lone, little-linked place",
      How = "Win a game, border chain or trip, with a place on your route that has only one copy in the deck and 3 or fewer links. Transport links don't count as places. Earned once for each deck.",
    },

    new AchievementDef {
      Id = "thenandnow",
      Cat = AchievementCategory.Past,
      Icon = "🕰️",
      Name = "Then and now",
      Short = "Win a place then and now",
      How = "Win a history deck and the deck of today's Grand Tour for the same place, in either order: Edo and Tokyo, Londinium and London, or Tenochtitlan and Mexico City.",
    },
    new AchievementDef {
      Id = "timetraveller",
      Cat = AchievementCategory.Past,
      Icon = "⏳",
      Name = "Time traveller",
      Short = "Win a history deck in every era",
      How = "Win a history deck in each of the timeline's 6 eras, from before 500 BC to 1750–1950.",
    },
    new AchievementDef {
      Id = "whereexactly",
      Cat = AchievementCategory.Past,
      Icon = "❓",
      Name = "Where exactly?",
      Short = "Win with 3 places no one can pin down",
      How = "Win with at least 3 places on your route whose location historians still debate, such as Hannibal's pass over the Alps or the mountain where Xenophon's Greeks first saw the sea.",
    },

    new AchievementDef { Id = "host", Cat = AchievementCategory.Social, Icon = "🎟️", Name = "Host", Short = "Host 5 games that finish", How = "Start 5 Grand Tour games with at least one other person that are played to the end. Games with only bots don't count." },
    new AchievementDef { Id = "regular", Cat = AchievementCategory.Social, Icon = "📅", Name = "Regular", Short = "Play on 7 different days", How = "Finish games on 7 different days." },
    new AchievementDef { Id = "rival", Cat = AchievementCategory.Social, Icon = "🤝", Name = "Rival", Short = "Finish 5 games with the same player", How = "Finish 5 games against the same signed-up player. Guests and bots don't count: a guest's id is never shown." },

    new AchievementDef { Id = "bridge", Cat = AchievementCategory.Hidden, Icon = "🌉", Name = "Bridge to nowhere", Secret = true, Short = "Discard the tile that would have won", How = "Discard the one tile that would have completed your route." },
    new AchievementDef { Id = "snowedin", Cat = AchievementCategory.Hidden, Icon = "❄️", Name = "Snowed in", Secret = true, Short = "Win through the weather", How = "Win a trail or journey in which a weather tile locked a day." },
    new AchievementDef { Id = "vatican", Cat = AchievementCategory.Hidden, Icon = "⛪", Name = "Small world", Secret = true, Short = "Win through San Marino or Vatican City", How = "Win a border chain with San Marino or Vatican City in it." },
  ];

  public static readonly IReadOnlyDictionary<string, AchievementDef> AchievementById = All.ToDictionary(a => a.Id, a => a);

  public static readonly IReadOnlyList<AchievementDef> Tiers = All.Where(a => a.Need is not (null or 0)).ToList();

  public static Categories CategoryOf(AchievementDef a) => Categories.FirstOrDefault(c => c.Id == a.Cat)!;

  /// <summary>The Triple Crown's trails, by Grand Tour id, as AchievementBook.TripleCrown.</summary>
  public static readonly IReadOnlyList<TripleCrownInfo> TripleCrown = [
    new TripleCrownInfo { Id = "appalachian", Icon = "🌲", Name = "Appalachian Trail" },
    new TripleCrownInfo { Id = "pct", Icon = "🌵", Name = "Pacific Crest Trail" },
    new TripleCrownInfo { Id = "cdt", Icon = "⛰️", Name = "Continental Divide Trail" },
  ];
}
