namespace GeographyGame.Client.Play.Geography;

public sealed record Subregion {
  public required string Name { get; init; }
  public required string Color { get; init; }
  /// <summary>Zooms the locator to [west, south, east, north] for crowded subregions (the Caribbean).</summary>
  public Box? Frame { get; init; }
}

/// <summary>
/// A sea or ocean tile's outline. It is drawn over the map and masked by the land outline, so its edges can run loosely
/// inland; where the deck has no land (the far shore of the Mediterranean in Europe), the outline itself is the coast.
/// </summary>
public sealed record Water {
  public required IReadOnlyList<IReadOnlyList<LonLat>> Rings { get; init; }
  /// <summary>Drawn over the land instead of masked by it: seas the rough land outline covers (the Baltic, the Caspian).</summary>
  public bool Over { get; init; }
}

public sealed record DeckGeo {
  public required IReadOnlyList<IReadOnlyList<LonLat>> Outline { get; init; }
  public required IReadOnlyDictionary<string, Subregion> Subregions { get; init; }
  public required IReadOnlyDictionary<string, (string name, string subregion, double? lon, double? lat)> Places { get; init; }
  /// <summary>Outlines of the seas and oceans that are transport tiles, keyed by code.</summary>
  public IReadOnlyDictionary<string, Water>? Waters { get; init; }
  /// <summary>Longitudes below this are moved east by 360°, so Pacific islands sit east of Australia instead of off the far west.</summary>
  public double? WrapBelow { get; init; }
}

public static class DeckMaps {
  public static readonly Subregion LinkSubregion = new Subregion { Name = "Transport link", Color = "#4f7cac" };

  public static readonly DeckGeo NorthAmerica = new DeckGeo {
    Outline = [
      [(-168, 65), (-160, 70), (-140, 70), (-120, 70), (-95, 72), (-80, 72), (-75, 62), (-62, 58), (-56, 52), (-60, 47), (-66, 44), (-70, 42), (-74, 40), (-76, 35), (-81, 31), (-80, 25.3), (-81.5, 25.5), (-82.7, 28), (-84, 30), (-89, 30.2), (-94, 29.5), (-97, 26), (-97.5, 22), (-95.5, 18.8), (-91.5, 18.5), (-90.4, 21.2), (-87, 21.5), (-87.6, 18.3), (-88.3, 15.9), (-84, 15.8), (-83.3, 12), (-83.6, 10.8), (-81.5, 9), (-79, 9.5), (-77.4, 8.6), (-78.5, 7.5), (-80.5, 7.3), (-85.5, 9.8), (-87.5, 13), (-91.5, 14), (-94.5, 16.2), (-97, 15.8), (-105, 20), (-110, 24), (-112, 29), (-115, 30), (-117, 33), (-121, 35), (-124, 40), (-124, 47), (-130, 55), (-140, 60), (-150, 61), (-158, 57), (-165, 60)],
      [(-55, 60), (-43, 60), (-35, 66), (-20, 70), (-18, 77), (-30, 83), (-55, 82), (-70, 78), (-60, 70)],
      [(-84.9, 21.9), (-82, 23.1), (-77.3, 22.3), (-74.2, 20.3), (-77.7, 19.9), (-80.5, 22)],
      [(-74.4, 19.9), (-71.7, 19.8), (-68.4, 18.6), (-70, 18.2), (-71.4, 17.7), (-74.4, 18.4)],
      [(-78.4, 18.5), (-76.2, 18.4), (-76.3, 17.9), (-78.3, 18.2)],
      [(-67.2, 18.5), (-65.6, 18.4), (-65.7, 18), (-67.2, 18)],
      [(-77.5, 8.6), (-75.5, 10.5), (-72, 12.2), (-68.5, 11.2), (-64.5, 10.6), (-61.6, 10.2), (-60.5, 8.5), (-62, 6), (-75, 6)],
    ],
    Subregions = new Dictionary<string, Subregion> {
      ["north"] = new Subregion { Name = "Northern America", Color = "#4f7fd1" },
      ["central"] = new Subregion { Name = "Central America", Color = "#e9a03b" },
      ["caribbean"] = new Subregion { Name = "Caribbean", Color = "#2a9d8f", Frame = (-88.5, 8.5, -58.5, 27.5) },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$AO"] = ("Atlantic Ocean", "link", null, null), ["$PO"] = ("Pacific Ocean", "link", null, null), ["$CS"] = ("Caribbean Sea", "link", null, null), ["$GM"] = ("Gulf of Mexico", "link", null, null),
      ["$PH"] = ("Pan-American Highway", "link", null, null), ["$IH"] = ("Island Hopper Flights", "link", null, null),
      ["AIA"] = ("Anguilla", "caribbean", -63.05, 18.22), ["ATG"] = ("Antigua and Barbuda", "caribbean", -61.8, 17.1), ["ABW"] = ("Aruba", "caribbean", -70, 12.5),
      ["BHS"] = ("Bahamas", "caribbean", -77.4, 24.3), ["BRB"] = ("Barbados", "caribbean", -59.5, 13.2), ["BLZ"] = ("Belize", "central", -88.6, 17.2),
      ["BMU"] = ("Bermuda", "north", -64.75, 32.3), ["BQ-BO"] = ("Bonaire", "caribbean", -68.25, 12.2), ["VGB"] = ("British Virgin Islands", "caribbean", -64.6, 18.45),
      ["CAN"] = ("Canada", "north", -106, 58), ["CYM"] = ("Cayman Islands", "caribbean", -81.2, 19.3), ["CRI"] = ("Costa Rica", "central", -84, 9.9),
      ["CUB"] = ("Cuba", "caribbean", -79.5, 21.9), ["CUW"] = ("Curaçao", "caribbean", -69, 12.2), ["DMA"] = ("Dominica", "caribbean", -61.37, 15.42),
      ["DOM"] = ("Dominican Republic", "caribbean", -70.5, 18.8), ["SLV"] = ("El Salvador", "central", -88.9, 13.8), ["GRL"] = ("Greenland", "north", -42, 73),
      ["GRD"] = ("Grenada", "caribbean", -61.68, 12.12), ["GLP"] = ("Guadeloupe", "caribbean", -61.55, 16.25), ["GTM"] = ("Guatemala", "central", -90.3, 15.7),
      ["HTI"] = ("Haiti", "caribbean", -72.6, 19), ["HND"] = ("Honduras", "central", -86.6, 14.8), ["JAM"] = ("Jamaica", "caribbean", -77.3, 18.1),
      ["MTQ"] = ("Martinique", "caribbean", -61.02, 14.65), ["MEX"] = ("Mexico", "central", -102, 23.6), ["MSR"] = ("Montserrat", "caribbean", -62.19, 16.74),
      ["NIC"] = ("Nicaragua", "central", -85.2, 12.9), ["PAN"] = ("Panama", "central", -80.1, 8.5), ["PRI"] = ("Puerto Rico", "caribbean", -66.5, 18.2),
      ["BLM"] = ("Saint Barthélemy", "caribbean", -62.83, 17.9), ["KNA"] = ("Saint Kitts and Nevis", "caribbean", -62.75, 17.33),
      ["LCA"] = ("Saint Lucia", "caribbean", -60.98, 13.9), ["MAF"] = ("Saint Martin", "caribbean", -63.07, 18.08),
      ["SPM"] = ("Saint Pierre and Miquelon", "north", -56.3, 46.9), ["VCT"] = ("Saint Vincent and the Grenadines", "caribbean", -61.2, 13.25),
      ["SXM"] = ("Sint Maarten", "caribbean", -63.05, 18.03), ["TTO"] = ("Trinidad and Tobago", "caribbean", -61.25, 10.7),
      ["TCA"] = ("Turks and Caicos Islands", "caribbean", -71.8, 21.7), ["USA"] = ("United States of America", "north", -98, 39),
      ["VIR"] = ("United States Virgin Islands", "caribbean", -64.8, 18.33),
    },
    Waters = new Dictionary<string, Water> {
      ["$AO"] = new Water { Rings = [[(-81, 24.5), (-81, 27), (-79, 33), (-75.5, 38), (-70, 43), (-64, 46), (-59, 50), (-62, 56), (-66, 59), (-55, 66), (-45, 61), (-38, 65), (-25, 71), (-15, 86), (10, 86), (10, 0), (-60, 0), (-60, 9), (-60, 15), (-61.5, 17), (-63, 18.7), (-66, 19), (-70, 20.2), (-73.5, 20.8), (-77, 23.5)]] },
      ["$PO"] = new Water { Rings = [[(-200, 0), (-200, 63), (-166, 63), (-164, 60), (-156, 58.5), (-149, 62), (-140, 61), (-131, 56), (-123, 48), (-123, 40), (-119, 35), (-115, 31.5), (-113, 30), (-111, 27), (-109, 24), (-104, 20), (-97, 16.5), (-92, 15), (-87, 13.5), (-85, 10.5), (-81, 8.5), (-78, 7.8), (-77, 0)]] },
      ["$CS"] = new Water { Rings = [[(-88.5, 15.5), (-84, 15), (-84, 11), (-82, 9), (-79, 9), (-77, 8), (-75, 10), (-72, 11.5), (-68.5, 10.8), (-64.5, 10), (-61.6, 9.8), (-60, 9), (-60, 15), (-61.5, 17), (-63, 18.7), (-66, 17.8), (-70, 18), (-74.5, 18), (-78.4, 18), (-80, 21.8), (-84.5, 21.7), (-87, 21.5), (-87.5, 18)]] },
      ["$GM"] = new Water { Rings = [[(-97.5, 22), (-97.5, 26), (-94, 30), (-89, 30.6), (-84, 30.5), (-82.3, 28), (-81, 25.3), (-81, 24.4), (-84.5, 22), (-87, 21.5), (-90.4, 21.2), (-91.5, 18.5), (-95.5, 18.5)]] },
    },
  };

  public static readonly DeckGeo SouthAmerica = new DeckGeo {
    Outline = [
      [(-77, 8), (-72, 12), (-62, 10), (-52, 5), (-50, 0), (-44, -2), (-35, -7), (-39, -15), (-41, -22), (-48, -26), (-53, -34), (-58, -38), (-65, -42), (-68, -50), (-69, -55), (-74, -50), (-73, -40), (-71, -30), (-70, -18), (-76, -14), (-81, -5), (-80, 0), (-78, 4)],
      [(-61.5, -51), (-57.7, -51.3), (-58.5, -52.3), (-61, -52.2)],
      [(-61.9, 10.8), (-60.9, 10.9), (-61, 10.1), (-61.9, 10.1)],
    ],
    Subregions = new Dictionary<string, Subregion> {
      ["andes"] = new Subregion { Name = "Andes", Color = "#d65a5a" },
      ["cone"] = new Subregion { Name = "Southern Cone", Color = "#4f7fd1" },
      ["atlantic"] = new Subregion { Name = "Brazil and the Guianas", Color = "#2f9e72" },
      ["caribbean"] = new Subregion { Name = "Caribbean", Color = "#2a9d8f" },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$AO"] = ("Atlantic Ocean", "link", null, null), ["$PO"] = ("Pacific Ocean", "link", null, null), ["$CS"] = ("Caribbean Sea", "link", null, null), ["$PH"] = ("Pan-American Highway", "link", null, null),
      ["$MG"] = ("Strait of Magellan", "link", null, null),
      ["$OH"] = ("Interoceanic Highway", "link", null, null), ["$TA"] = ("Trans-Andean Railway", "link", null, null), ["$AM"] = ("Amazon River", "link", null, null),
      ["ARG"] = ("Argentina", "cone", -64, -34), ["BOL"] = ("Bolivia", "andes", -64.7, -16.3), ["BRA"] = ("Brazil", "atlantic", -51.9, -10),
      ["CHL"] = ("Chile", "andes", -71, -33), ["COL"] = ("Colombia", "andes", -73.3, 4), ["ECU"] = ("Ecuador", "andes", -78.2, -1.5),
      ["FLK"] = ("Falkland Islands", "cone", -59.5, -51.8), ["GUF"] = ("French Guiana", "atlantic", -53.1, 4), ["GUY"] = ("Guyana", "atlantic", -58.9, 4.9),
      ["PRY"] = ("Paraguay", "cone", -58.4, -23.4), ["PER"] = ("Peru", "andes", -75, -9.2), ["SUR"] = ("Suriname", "atlantic", -56, 4),
      ["TTO"] = ("Trinidad and Tobago", "caribbean", -61.25, 10.5), ["URY"] = ("Uruguay", "cone", -55.8, -32.5), ["VEN"] = ("Venezuela", "andes", -66.6, 7.1),
    },
    Waters = new Dictionary<string, Water> {
      ["$AO"] = new Water { Rings = [[(-60, 16), (-62, 8), (-55, 4), (-52, 1), (-46, -4), (-38, -8), (-42, -20), (-50, -28), (-56, -36), (-66, -42), (-70, -52), (-67, -62), (-20, -62), (-20, 16)]] },
      ["$PO"] = new Water { Rings = [[(-95, 16), (-76, 8), (-77, 4), (-78, 0), (-79, -5), (-74, -14), (-69, -18), (-70, -30), (-72, -40), (-73, -50), (-69, -55), (-67, -62), (-95, -62)]] },
      ["$CS"] = new Water { Rings = [[(-85, 16), (-85, 9), (-76, 7), (-72, 10), (-66, 9), (-62, 9.5), (-60.5, 10.5), (-61, 16)]] },
      // the strait between the mainland and Tierra del Fuego, joining the two oceans
      ["$MG"] = new Water { Rings = [[(-75, -52.3), (-71, -52.3), (-68.3, -52.2), (-68.3, -53), (-70.5, -54), (-73, -54), (-75, -53.2)]] },
    },
  };

  public static readonly DeckGeo Europe = new DeckGeo {
    Outline = [
      [(-10, 36), (-9, 43), (-2, 44), (-4, 48), (2, 51), (8, 54), (9, 57), (5, 62), (15, 69), (25, 71), (40, 67), (50, 68), (60, 68), (60, 55), (50, 47), (40, 46), (37, 45), (30, 45), (28, 41), (26, 40), (23, 36), (20, 40), (18, 40), (15, 38), (16, 41), (12, 44), (8, 44), (3, 43), (-1, 37), (-6, 36)],
      [(-5, 50), (1, 51), (2, 53), (-1, 55), (-2, 57), (-5, 58), (-6, 56), (-3, 54), (-5, 52)],
      [(-10, 52), (-6, 52), (-6, 55), (-8, 55)],
      [(-24, 64), (-14, 64), (-14, 66), (-22, 66)],
      [(26, 40), (30, 41), (36, 41.5), (41, 41), (44, 39), (42, 37), (36, 36), (30, 36.5), (27, 37)],
      [(32.3, 35.1), (34.6, 35.7), (33.9, 34.7), (32.6, 34.7)],
    ],
    Subregions = new Dictionary<string, Subregion> {
      ["north"] = new Subregion { Name = "Northern Europe", Color = "#4f7fd1" },
      ["west"] = new Subregion { Name = "Western Europe", Color = "#2a9d8f" },
      ["south"] = new Subregion { Name = "Southern Europe", Color = "#2f9e72" },
      ["east"] = new Subregion { Name = "Eastern Europe", Color = "#8a6bd1" },
      ["anatolia"] = new Subregion { Name = "Western Asia", Color = "#d65a5a" },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$AO"] = ("Atlantic Ocean", "link", null, null), ["$NS"] = ("North Sea", "link", null, null), ["$BS"] = ("Baltic Sea", "link", null, null), ["$MS"] = ("Mediterranean Sea", "link", null, null),
      ["$BK"] = ("Black Sea", "link", null, null), ["$TE"] = ("Trans-Europ Express", "link", null, null), ["$OE"] = ("Orient Express", "link", null, null), ["$FL"] = ("Low-cost Flights", "link", null, null), ["$DR"] = ("Danube River", "link", null, null),
      ["ALB"] = ("Albania", "south", 20, 41.1), ["AND"] = ("Andorra", "south", 1.6, 42.5), ["AUT"] = ("Austria", "west", 14.5, 47.5), ["BLR"] = ("Belarus", "east", 28, 53.5),
      ["BEL"] = ("Belgium", "west", 4.6, 50.6), ["BIH"] = ("Bosnia and Herzegovina", "south", 17.8, 44.2), ["BGR"] = ("Bulgaria", "east", 25.3, 42.7),
      ["HRV"] = ("Croatia", "south", 15.6, 45.2), ["CYP"] = ("Cyprus", "south", 33.2, 35.1), ["CZE"] = ("Czechia", "east", 15.4, 49.8), ["DNK"] = ("Denmark", "north", 9.5, 56),
      ["EST"] = ("Estonia", "north", 25.5, 58.7), ["FIN"] = ("Finland", "north", 26, 64), ["FRA"] = ("France", "west", 2.4, 46.6), ["DEU"] = ("Germany", "west", 10.4, 51.1),
      ["GRC"] = ("Greece", "south", 22, 39.3), ["HUN"] = ("Hungary", "east", 19.4, 47.2), ["ISL"] = ("Iceland", "north", -18.6, 64.9), ["IRL"] = ("Ireland", "north", -8, 53.3),
      ["ITA"] = ("Italy", "south", 12.6, 42.8), ["XKX"] = ("Kosovo", "south", 20.9, 42.6), ["LVA"] = ("Latvia", "north", 24.9, 56.9), ["LIE"] = ("Liechtenstein", "west", 9.55, 47.15),
      ["LTU"] = ("Lithuania", "north", 23.9, 55.3), ["LUX"] = ("Luxembourg", "west", 6.1, 49.8), ["MLT"] = ("Malta", "south", 14.4, 35.9), ["MDA"] = ("Moldova", "east", 28.5, 47.2),
      ["MCO"] = ("Monaco", "west", 7.42, 43.74), ["MNE"] = ("Montenegro", "south", 19.3, 42.8), ["NLD"] = ("Netherlands", "west", 5.3, 52.2),
      ["MKD"] = ("North Macedonia", "south", 21.7, 41.6), ["NOR"] = ("Norway", "north", 9, 61), ["POL"] = ("Poland", "east", 19.4, 52), ["PRT"] = ("Portugal", "south", -8.2, 39.6),
      ["ROU"] = ("Romania", "east", 25, 45.9), ["RUS"] = ("Russia", "east", 40, 56), ["SMR"] = ("San Marino", "south", 12.45, 43.94), ["SRB"] = ("Serbia", "south", 20.9, 44),
      ["SVK"] = ("Slovakia", "east", 19.5, 48.7), ["SVN"] = ("Slovenia", "south", 14.9, 46.1), ["ESP"] = ("Spain", "south", -3.7, 40.3), ["SWE"] = ("Sweden", "north", 15, 62),
      ["CHE"] = ("Switzerland", "west", 8.2, 46.8), ["TUR"] = ("Turkey", "anatolia", 34, 39), ["UKR"] = ("Ukraine", "east", 31, 49), ["GBR"] = ("United Kingdom", "north", -2, 53.5),
      ["VAT"] = ("Vatican City", "south", 12.45, 41.9),
    },
    Waters = new Dictionary<string, Water> {
      ["$AO"] = new Water { Rings = [[(-40, 30), (-40, 75), (20, 75), (20, 69.5), (8, 64), (6, 62), (-4, 58), (-5, 57), (-4, 55), (-4, 52.5), (-4.5, 50.5), (1, 51.2), (1.8, 50.8), (-1, 48), (-2, 44.5), (-2, 43.5), (-8, 42.5), (-8.5, 39), (-6, 36.5), (-5.6, 35.9), (-6, 30)]] },
      ["$NS"] = new Water { Rings = [[(-4, 58), (6, 62), (10, 58), (10, 54), (5, 52.3), (3, 50.8), (1.8, 50.8), (1, 51.2), (0.5, 52.5), (-1, 54.5), (-2.5, 56.5), (-3, 57.2)]] },
      ["$BS"] = new Water { Over = true, Rings = [[(10.5, 54.2), (14, 54), (18.5, 54.6), (21, 55), (21.2, 57), (23.5, 57.5), (24, 59.4), (28, 60), (23, 60.2), (21.5, 61), (21.5, 63.5), (25, 65.5), (22, 65.8), (19, 63.5), (17.5, 62.3), (17.3, 60.7), (18.8, 59.5), (16.5, 57), (14.3, 55.5), (12.5, 56), (10.8, 55.5)]] },
      ["$MS"] = new Water { Rings = [[(-5.6, 35.9), (-5.5, 35), (10, 36.8), (11, 33), (20, 30.5), (31, 31), (35.5, 32), (36.5, 36.6), (30, 38), (26, 39), (24, 40.5), (20, 41), (16, 42), (12, 45.5), (8, 45), (3, 44), (-1, 38.2), (-4.5, 37)]] },
      ["$BK"] = new Water { Over = true, Rings = [[(28, 41.3), (28.5, 43.5), (29.7, 45.3), (31, 46.6), (33.5, 46), (33.2, 45), (35.5, 45.2), (37.5, 44.8), (39.8, 43.6), (41.6, 42), (41.5, 41.4), (38, 40.9), (35, 42), (33, 41.8), (30, 41.2)]] },
    },
  };

  public static readonly DeckGeo Africa = new DeckGeo {
    Outline = [
      [(-17, 15), (-17, 21), (-10, 30), (-6, 36), (10, 37), (11, 33), (20, 31), (31, 31), (34, 28), (38, 18), (43, 12), (51, 11), (42, -1), (40, -15), (35, -24), (32, -29), (20, -35), (17, -29), (12, -17), (13, -5), (9, 4), (-8, 5), (-13, 8)],
      [(44, -25), (47, -25), (50, -15), (49, -12), (44, -17)],
    ],
    Subregions = new Dictionary<string, Subregion> {
      ["north"] = new Subregion { Name = "North Africa", Color = "#c99a2e" },
      ["west"] = new Subregion { Name = "West Africa", Color = "#d0743a" },
      ["middle"] = new Subregion { Name = "Middle Africa", Color = "#2f9e72" },
      ["east"] = new Subregion { Name = "East Africa", Color = "#4f7fd1" },
      ["south"] = new Subregion { Name = "Southern Africa", Color = "#8a6bd1" },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$AO"] = ("Atlantic Ocean", "link", null, null), ["$IO"] = ("Indian Ocean", "link", null, null), ["$MS"] = ("Mediterranean Sea", "link", null, null), ["$RS"] = ("Red Sea", "link", null, null),
      ["$CC"] = ("Cape to Cairo Road", "link", null, null), ["$TH"] = ("Trans-Sahara Highway", "link", null, null), ["$BR"] = ("Benguela Railway", "link", null, null),
      ["$FL"] = ("Pan-African Flights", "link", null, null), ["$NL"] = ("Nile River", "link", null, null),
      ["DZA"] = ("Algeria", "north", 2.6, 28), ["AGO"] = ("Angola", "middle", 17.5, -12.3), ["BEN"] = ("Benin", "west", 2.3, 9.3), ["BWA"] = ("Botswana", "south", 24, -22.3),
      ["BFA"] = ("Burkina Faso", "west", -1.6, 12.3), ["BDI"] = ("Burundi", "east", 29.9, -3.4), ["CPV"] = ("Cabo Verde", "west", -24, 16),
      ["CMR"] = ("Cameroon", "middle", 12.5, 5.7), ["CAF"] = ("Central African Republic", "middle", 20.9, 6.6), ["TCD"] = ("Chad", "middle", 18.7, 15.4),
      ["COM"] = ("Comoros", "east", 43.3, -11.9), ["COG"] = ("Congo", "middle", 15.2, -0.7), ["CIV"] = ("Côte d'Ivoire", "west", -5.5, 7.5),
      ["DJI"] = ("Djibouti", "east", 42.6, 11.8), ["COD"] = ("DR Congo", "middle", 23.6, -2.9), ["EGY"] = ("Egypt", "north", 30, 26.5),
      ["GNQ"] = ("Equatorial Guinea", "middle", 10.5, 1.6), ["ERI"] = ("Eritrea", "east", 39, 15.2), ["SWZ"] = ("Eswatini", "south", 31.5, -26.5),
      ["ETH"] = ("Ethiopia", "east", 39.6, 8.6), ["GAB"] = ("Gabon", "middle", 11.6, -0.8), ["GMB"] = ("Gambia", "west", -15.4, 13.4), ["GHA"] = ("Ghana", "west", -1, 7.9),
      ["GIN"] = ("Guinea", "west", -10.9, 10.4), ["GNB"] = ("Guinea-Bissau", "west", -15, 12), ["KEN"] = ("Kenya", "east", 37.9, 0.5), ["LSO"] = ("Lesotho", "south", 28.2, -29.6),
      ["LBR"] = ("Liberia", "west", -9.4, 6.4), ["LBY"] = ("Libya", "north", 17, 27), ["MDG"] = ("Madagascar", "east", 46.7, -19.4), ["MWI"] = ("Malawi", "east", 34.3, -13.2),
      ["MLI"] = ("Mali", "west", -2, 17.6), ["MRT"] = ("Mauritania", "west", -10.9, 20.3), ["MUS"] = ("Mauritius", "east", 57.6, -20.3), ["MAR"] = ("Morocco", "north", -6.3, 31.8),
      ["MOZ"] = ("Mozambique", "east", 35.5, -17.3), ["NAM"] = ("Namibia", "south", 17.2, -22.1), ["NER"] = ("Niger", "west", 9, 17.6), ["NGA"] = ("Nigeria", "west", 8, 9.6),
      ["RWA"] = ("Rwanda", "east", 29.9, -2), ["STP"] = ("São Tomé and Príncipe", "middle", 6.6, 0.3), ["SEN"] = ("Senegal", "west", -14.5, 14.5),
      ["SYC"] = ("Seychelles", "east", 55.5, -4.7), ["SLE"] = ("Sierra Leone", "west", -11.8, 8.5), ["SOM"] = ("Somalia", "east", 46, 5.2),
      ["ZAF"] = ("South Africa", "south", 24.7, -29), ["SSD"] = ("South Sudan", "east", 30.3, 7.3), ["SDN"] = ("Sudan", "north", 30, 15.6),
      ["TZA"] = ("Tanzania", "east", 34.8, -6.4), ["TGO"] = ("Togo", "west", 1, 8.6), ["TUN"] = ("Tunisia", "north", 9.5, 34), ["UGA"] = ("Uganda", "east", 32.4, 1.3),
      ["ESH"] = ("Western Sahara", "north", -12.9, 24.5), ["ZMB"] = ("Zambia", "east", 27.8, -13.5), ["ZWE"] = ("Zimbabwe", "east", 29.9, -19),
    },
    Waters = new Dictionary<string, Water> {
      ["$AO"] = new Water { Rings = [[(-40, 45), (-5.5, 45), (-5.5, 35.8), (-5, 35), (-9, 30), (-15, 21), (-15, 15), (-12, 9), (-7, 6), (0, 7), (8, 6), (11, 2), (14, -5), (14, -12), (14, -18), (19, -29), (20, -33), (20, -60), (-40, -60)]] },
      ["$IO"] = new Water { Rings = [[(20, -33), (25, -32), (31, -28), (34, -24), (39, -16), (40, -10), (41, -2), (44, 4), (48, 9), (49, 11.2), (44, 11), (43.3, 12.6), (45, 13), (52, 16), (58, 21), (60, 23), (85, 23), (85, -60), (20, -60)]] },
      ["$MS"] = new Water { Rings = [[(-5.5, 35.9), (-5, 34.5), (0, 35), (10, 36.5), (10.5, 33.5), (20, 30), (31, 30.5), (34.5, 30.5), (36, 34), (36.5, 36.7), (30, 37), (27, 38), (26, 40.5), (23, 40.5), (22, 37), (20, 39.5), (19, 40.5), (15.5, 38), (16.5, 41), (13, 44), (12, 45.6), (9, 44.3), (3, 43.5), (-1, 38), (-5, 36.2)]] },
      ["$RS"] = new Water { Rings = [[(32.5, 30), (33, 28), (35.2, 24), (36.8, 20), (38.2, 17.5), (39.7, 15.5), (43.3, 12.6), (43.6, 12.8), (42.8, 15), (41, 19), (39, 22), (37.3, 25), (35, 28), (34.8, 29.5)]] },
    },
  };

  public static readonly DeckGeo Asia = new DeckGeo {
    Outline = [
      [(60, 68), (80, 73), (100, 78), (120, 73), (140, 72), (160, 70), (180, 68), (180, 62), (163, 60), (156, 51), (142, 54), (140, 48), (131, 43), (127, 39), (122, 40), (121, 31), (117, 24), (108, 21), (106, 11), (100, 13), (103, 1), (98, 8), (98, 16), (92, 21), (88, 22), (80, 15), (77, 8), (72, 20), (67, 25), (57, 25), (56, 27), (50, 30), (48, 30), (56, 24), (59, 22), (52, 16), (43, 12), (39, 21), (35, 28), (34, 32), (36, 36), (30, 37), (26, 40), (30, 41), (37, 45), (40, 46), (50, 47), (60, 55)],
      [(130, 31), (133, 34), (136, 35), (140, 36), (141, 41), (140, 39), (137, 37), (134, 35)],
      [(95, 5), (106, -6), (114, -8), (104, -6), (95, 3)],
      [(109, 1), (117, 7), (119, 1), (116, -4), (110, -3)],
      [(79.8, 9.8), (81.8, 7.5), (80.6, 5.9), (79.7, 7.5)],
      [(120.2, 22.5), (121.9, 25.2), (121.5, 22)],
      [(120, 18.5), (122.5, 18.4), (124, 12.5), (126.5, 7), (122, 7), (119.5, 10.5)],
    ],
    Subregions = new Dictionary<string, Subregion> {
      ["west"] = new Subregion { Name = "Western Asia", Color = "#c99a2e" },
      ["central"] = new Subregion { Name = "Central Asia", Color = "#d0743a" },
      ["south"] = new Subregion { Name = "South Asia", Color = "#d65a5a" },
      ["east"] = new Subregion { Name = "East Asia", Color = "#4f7fd1" },
      ["southeast"] = new Subregion { Name = "Southeast Asia", Color = "#2f9e72" },
      ["north"] = new Subregion { Name = "North Asia", Color = "#8a6bd1" },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$IO"] = ("Indian Ocean", "link", null, null), ["$PO"] = ("Pacific Ocean", "link", null, null), ["$SC"] = ("South China Sea", "link", null, null), ["$PG"] = ("Persian Gulf", "link", null, null),
      ["$RS"] = ("Red Sea", "link", null, null), ["$MS"] = ("Mediterranean Sea", "link", null, null), ["$CA"] = ("Caspian Sea", "link", null, null), ["$BK"] = ("Black Sea", "link", null, null),
      ["$TR"] = ("Trans-Siberian Railway", "link", null, null), ["$SR"] = ("Silk Road Highway", "link", null, null), ["$FL"] = ("Gulf Hub Flights", "link", null, null), ["$MK"] = ("Mekong River", "link", null, null),
      ["AFG"] = ("Afghanistan", "south", 66, 33.9), ["ARM"] = ("Armenia", "west", 44.9, 40.2), ["AZE"] = ("Azerbaijan", "west", 47.6, 40.3), ["BHR"] = ("Bahrain", "west", 50.6, 26),
      ["BGD"] = ("Bangladesh", "south", 90.3, 23.7), ["BTN"] = ("Bhutan", "south", 90.4, 27.5), ["BRN"] = ("Brunei", "southeast", 114.7, 4.5),
      ["KHM"] = ("Cambodia", "southeast", 104.9, 12.6), ["CHN"] = ("China", "east", 104, 35), ["GEO"] = ("Georgia", "west", 43.4, 42.3), ["IND"] = ("India", "south", 79, 22),
      ["IDN"] = ("Indonesia", "southeast", 113.9, -0.8), ["IRN"] = ("Iran", "south", 53.7, 32.4), ["IRQ"] = ("Iraq", "west", 43.7, 33.2), ["ISR"] = ("Israel", "west", 34.9, 31),
      ["JPN"] = ("Japan", "east", 138.3, 36.2), ["JOR"] = ("Jordan", "west", 36.2, 31.2), ["KAZ"] = ("Kazakhstan", "central", 67, 48), ["KWT"] = ("Kuwait", "west", 47.5, 29.3),
      ["KGZ"] = ("Kyrgyzstan", "central", 74.8, 41.2), ["LAO"] = ("Laos", "southeast", 102.5, 19.9), ["LBN"] = ("Lebanon", "west", 35.9, 33.9),
      ["MYS"] = ("Malaysia", "southeast", 102, 4.2), ["MDV"] = ("Maldives", "south", 73.2, 3.2), ["MNG"] = ("Mongolia", "east", 103.8, 46.9), ["MMR"] = ("Myanmar", "southeast", 96, 21),
      ["NPL"] = ("Nepal", "south", 84.1, 28.4), ["PRK"] = ("North Korea", "east", 127.5, 40.3), ["OMN"] = ("Oman", "west", 57, 21.5), ["PAK"] = ("Pakistan", "south", 69.3, 30.4),
      ["PSE"] = ("Palestine", "west", 35.2, 31.9), ["PHL"] = ("Philippines", "southeast", 122, 12.9), ["QAT"] = ("Qatar", "west", 51.2, 25.3), ["RUS"] = ("Russia", "north", 95, 62),
      ["SAU"] = ("Saudi Arabia", "west", 45, 24), ["SGP"] = ("Singapore", "southeast", 103.8, 1.35), ["KOR"] = ("South Korea", "east", 127.8, 36.5),
      ["LKA"] = ("Sri Lanka", "south", 80.7, 7.9), ["SYR"] = ("Syria", "west", 38.9, 35), ["TWN"] = ("Taiwan", "east", 121, 23.7), ["TJK"] = ("Tajikistan", "central", 71.3, 38.9),
      ["THA"] = ("Thailand", "southeast", 101, 15.9), ["TLS"] = ("Timor-Leste", "southeast", 125.7, -8.9), ["TUR"] = ("Turkey", "west", 35.2, 39),
      ["TKM"] = ("Turkmenistan", "central", 59.6, 39), ["ARE"] = ("United Arab Emirates", "west", 54, 23.4), ["UZB"] = ("Uzbekistan", "central", 64.6, 41.4),
      ["VNM"] = ("Vietnam", "southeast", 106.3, 16), ["YEM"] = ("Yemen", "west", 48.5, 15.6),
    },
    Waters = new Dictionary<string, Water> {
      ["$IO"] = new Water { Rings = [[(35, -35), (35, -25), (40, -15), (42, -1), (51, 11.8), (43.5, 12.4), (44.5, 13), (52, 16.5), (56, 20), (58.5, 22.3), (60.5, 26), (67, 26), (72, 22), (77.5, 10), (79.5, 15.5), (86, 22.5), (91, 23), (94, 20), (99, 15), (99, 9), (100.5, 6), (102.5, 2), (101, -2.2), (114, -8), (125, -9), (132, -12), (132, -35)]] },
      ["$PO"] = new Water { Rings = [[(127, -12), (127, -3), (126.5, 1), (126, 7), (124, 12.5), (122.5, 18), (121.5, 24), (124, 28), (130, 31), (133, 34), (140, 36), (141, 41), (143, 44), (144, 48), (156, 51), (158.5, 55), (163, 60), (180, 62), (195, 62), (195, -12)]] },
      ["$SC"] = new Water { Rings = [[(100, 14), (102.5, 12.8), (105.5, 11.5), (106.5, 16), (106.5, 20.5), (108, 21.8), (111, 22.5), (113.5, 23), (117, 24.5), (120.2, 23.5), (121.3, 22.5), (121, 17.5), (120.5, 14.5), (120.5, 10.5), (118, 8.5), (117, 6), (114, 3.5), (110, 1), (105, 0.5), (102.5, 2.5), (101.5, 5), (101, 7), (100.5, 10)]] },
      ["$PG"] = new Water { Rings = [[(57.5, 25.5), (56.5, 28), (50, 31), (47.5, 30.5), (49.5, 26), (51, 24), (55, 23.5), (56.5, 24.5)]] },
      ["$RS"] = new Water { Rings = [[(32.5, 30), (32.5, 28), (35, 24), (37, 20), (38.5, 16.5), (42.5, 13), (43.5, 12.6), (44, 13), (43, 16), (41, 19), (39.5, 22), (37.5, 25.5), (35.5, 28), (35, 29.5)]] },
      ["$MS"] = new Water { Rings = [[(10, 30.5), (10, 41), (28, 40), (30.5, 37.5), (36.3, 36.8), (36.4, 34), (35.3, 31.5), (34, 31.2), (30, 31.3), (25, 31.8), (20, 30.5)]] },
      ["$CA"] = new Water { Over = true, Rings = [[(47, 45), (49, 46.7), (51.5, 47), (53, 46.8), (53, 45), (51, 44.5), (51, 43), (52.5, 41.5), (53, 40), (54, 38), (54, 37), (51, 36.7), (49, 37.6), (49.2, 40), (48, 41.8), (47.5, 43), (47, 44)]] },
      ["$BK"] = new Water { Over = true, Rings = [[(28, 41.3), (28.5, 43.5), (29.7, 45.3), (31, 46.6), (33.5, 46), (33.2, 45), (35.5, 45.2), (37.5, 44.8), (39.8, 43.6), (41.6, 42), (41.5, 41.4), (38, 40.9), (35, 42), (33, 41.8), (30, 41.2)]] },
    },
  };

  public static readonly DeckGeo Oceania = new DeckGeo {
    Outline = [
      [(114, -22), (122, -18), (130, -12), (137, -12), (142, -11), (146, -19), (153, -25), (150, -37), (140, -38), (131, -31), (115, -34)],
      [(166, -46), (172, -41), (175, -37), (178, -38), (174, -42), (169, -46)],
      [(131, -1), (141, -3), (150, -6), (147, -8), (141, -9), (137, -5)],
      [(146, -42), (148, -41), (148, -43), (146, -43)],
      [(109, 1), (117, 7), (119, 1), (116, -4), (110, -3)],
      [(105, -6), (114, -8), (115, -8.8), (106, -7.5)],
      [(119.5, -5.5), (121, 1), (125, 1.5), (123, -1), (121, -5.5)],
    ],
    WrapBelow = 0,
    Subregions = new Dictionary<string, Subregion> {
      ["aus"] = new Subregion { Name = "Australia and New Zealand", Color = "#c99a2e" },
      ["melanesia"] = new Subregion { Name = "Melanesia", Color = "#2f9e72" },
      ["micronesia"] = new Subregion { Name = "Micronesia", Color = "#4f7fd1" },
      ["polynesia"] = new Subregion { Name = "Polynesia", Color = "#d65a5a" },
      ["asia"] = new Subregion { Name = "Maritime Southeast Asia", Color = "#8a6bd1" },
    },
    Places = new Dictionary<string, (string name, string subregion, double? lon, double? lat)> {
      ["$PO"] = ("Pacific Ocean", "link", null, null), ["$IO"] = ("Indian Ocean", "link", null, null), ["$CO"] = ("Coral Sea", "link", null, null), ["$TS"] = ("Tasman Sea", "link", null, null),
      ["$FL"] = ("Pacific Flights", "link", null, null), ["$IH"] = ("Island Hopper Flights", "link", null, null),
      ["ASM"] = ("American Samoa", "polynesia", -170.7, -14.3), ["AUS"] = ("Australia", "aus", 134, -25), ["COK"] = ("Cook Islands", "polynesia", -159.8, -21.2),
      ["FJI"] = ("Fiji", "melanesia", 178, -17.8), ["PYF"] = ("French Polynesia", "polynesia", -149.4, -17.7), ["GUM"] = ("Guam", "micronesia", 144.8, 13.4),
      ["IDN"] = ("Indonesia", "asia", 117, -1), ["KIR"] = ("Kiribati", "micronesia", 173, 1.4), ["MHL"] = ("Marshall Islands", "micronesia", 171.2, 7.1),
      ["FSM"] = ("Micronesia", "micronesia", 158.2, 6.9), ["NRU"] = ("Nauru", "micronesia", 166.9, -0.5), ["NCL"] = ("New Caledonia", "melanesia", 165.6, -21.3),
      ["NZL"] = ("New Zealand", "aus", 172.5, -41.5), ["NIU"] = ("Niue", "polynesia", -169.9, -19.05), ["PLW"] = ("Palau", "micronesia", 134.6, 7.5),
      ["PNG"] = ("Papua New Guinea", "melanesia", 145, -6.5), ["WSM"] = ("Samoa", "polynesia", -172.1, -13.75), ["SLB"] = ("Solomon Islands", "melanesia", 160, -9.6),
      ["TLS"] = ("Timor-Leste", "asia", 125.7, -8.9), ["TKL"] = ("Tokelau", "polynesia", -171.85, -9.2), ["TON"] = ("Tonga", "polynesia", -175.2, -21.2),
      ["TUV"] = ("Tuvalu", "polynesia", 179.2, -8.5), ["VUT"] = ("Vanuatu", "melanesia", 167.7, -16), ["WLF"] = ("Wallis and Futuna", "polynesia", -176.2, -13.3),
      ["MNP"] = ("Northern Mariana Islands", "micronesia", 145.75, 15.2), ["NFK"] = ("Norfolk Island", "aus", 167.95, -29.03), ["PCN"] = ("Pitcairn Islands", "polynesia", -130.1, -25.07),
      ["CXR"] = ("Christmas Island", "aus", 105.69, -10.45), ["CCK"] = ("Cocos (Keeling) Islands", "aus", 96.87, -12.16),
    },
    Waters = new Dictionary<string, Water> {
      ["$PO"] = new Water { Rings = [[(126, 3), (128, -1), (133, -2), (141, -3.5), (149, -6.5), (156, -7), (165, -10), (165, -28), (172, -30), (175.5, -38.5), (170, -44), (167, -48), (167, -60), (240, -60), (240, 30), (126, 30)]] },
      ["$IO"] = new Water { Rings = [[(80, 0), (100, 0), (106, -7), (114, -8.3), (120, -9), (125, -10), (130, -11.5), (131, -13), (123, -18), (120, -20), (115, -23), (116, -33), (125, -31), (131, -30), (138, -36), (141, -37), (146, -37), (146, -60), (80, -60)]] },
      ["$CO"] = new Water { Rings = [[(142.5, -10.5), (147, -7.5), (150, -10.5), (156, -10), (163, -11), (165, -14), (165, -28), (156, -30), (151, -30), (150, -25), (145, -19), (142.5, -13)]] },
      ["$TS"] = new Water { Rings = [[(151, -30), (156, -30), (165, -28), (172, -30), (175.5, -38.5), (170, -44), (167, -48), (146, -48), (146.5, -43), (147, -39.5), (148, -37), (150, -37), (150.5, -33)]] },
    },
  };

  /// <summary>Keyed by the backend's TileSet value.</summary>
  public static readonly IReadOnlyDictionary<int, DeckGeo> ByTileSet = Everywhere();

  private static Dictionary<int, DeckGeo> Everywhere() {
    DeckGeo[] continents = [NorthAmerica, SouthAmerica, Europe, Africa, Asia, Oceania];
    var maps = continents.Index().ToDictionary(x => x.Index, x => x.Item);
    // the past's empires, on today's coasts
    foreach (var empire in Empires.All) maps[empire.TileSet] = EmpireMaps.Build(empire, continents);
    return maps;
  }
}
