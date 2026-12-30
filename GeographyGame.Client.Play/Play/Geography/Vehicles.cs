namespace GeographyGame.Client.Play.Geography;

public enum Vehicle { Jet, Seaplane, Cruise, Freighter, Riverboat, Steam, Diesel, HighSpeed, Car, Truck, OffRoad }

public static class Vehicles {
  /// <summary>
  /// Vehicles for the transport tiles that are routes rather than water: a flat, outlined side view of the typical way to
  /// travel it, on its road, track or water. Static SVG markup (no user data) drawn in an 80×50 box, the shape of a tile's
  /// map area. Seas and oceans show their outline on the map instead (deckGeo `waters`).
  /// </summary>
  public const string VehicleViewbox = "0 0 80 50";

  /// <summary>By tile code: a code means the same kind of route in every deck.</summary>
  public static readonly IReadOnlyDictionary<string, Vehicle> VehicleByCode = new Dictionary<string, Vehicle> {
    ["$FL"] = Vehicle.Jet, // Low-cost, Gulf Hub, Pan-African and Pacific Flights
    ["$IH"] = Vehicle.Seaplane, // Island Hopper Flights
    ["$AM"] = Vehicle.Riverboat, // Amazon
    ["$DR"] = Vehicle.Riverboat, // Danube
    ["$MK"] = Vehicle.Riverboat, // Mekong
    ["$NL"] = Vehicle.Riverboat, // Nile
    ["$OE"] = Vehicle.Steam, // Orient Express
    ["$TE"] = Vehicle.Diesel, // Trans-Europ Express
    ["$TR"] = Vehicle.Diesel, // Trans-Siberian Railway
    ["$BR"] = Vehicle.Diesel, // Benguela Railway
    ["$TA"] = Vehicle.Diesel, // Trans-Andean Railway
    ["$PH"] = Vehicle.Car, // Pan-American Highway
    ["$OH"] = Vehicle.Truck, // Interoceanic Highway
    ["$SR"] = Vehicle.Truck, // Silk Road Highway
    ["$TH"] = Vehicle.Truck, // Trans-Sahara Highway
    ["$CC"] = Vehicle.OffRoad, // Cape to Cairo Road
  };

  public static Vehicle? VehicleFor(string iso) => VehicleByCode.TryGetValue(iso, out var vehicle) ? vehicle : null;

  public const string Ink = "#59637a";

  public const string White = "#f6f7f9";

  public const string Glass = "#d5dee9";

  public const string Blue = "#7d98b8";

  public const string Navy = "#66809f";

  public const string Coral = "#c98f7d";

  public const string Amber = "#d9bf86";

  public const string Green = "#7fa794";

  public const string Steel = "#b9c4d1";

  /// <summary>Every vehicle shares one outline style.</summary>
  public static string Outlined(string body) => $"<g stroke=\"{Ink}\" stroke-width=\"1.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\">{body}</g>";

  public static string Row(int n, double x0, double step, Func<double, string> draw) => string.Join("", Enumerable.Range(0, n).Select(i => draw(x0 + i * step)));

  public static readonly string Water = "<path d=\"M0 41.5q5-2.2 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0V50H0z\" fill=\"#8ea9c7\" stroke=\"none\"/>"
    + $"<path d=\"M6 46.5h7M30 47.5h9M58 46.5h8\" stroke=\"{Blue}\" stroke-width=\"1.2\" fill=\"none\"/>";

  public static readonly string Road = "<rect y=\"40\" width=\"80\" height=\"10\" fill=\"#a2a9b5\" stroke=\"none\"/>"
    + $"<path d=\"M3 45h9M23 45h9M43 45h9M63 45h9\" stroke=\"{White}\" stroke-width=\"1.3\"/>";

  public static readonly string Dirt = "<path d=\"M0 41q40-3.5 80 0V50H0z\" fill=\"#d8ccb2\" stroke=\"none\"/>"
    + "<path d=\"M8 46.5h6M30 47.5h8M55 46h7\" stroke=\"#b9a88a\" stroke-width=\"1.2\"/>";

  public static readonly string Track = Row(14, 2, 6, x => $"<path d=\"M{x} 42.5v4\" stroke=\"#a08977\" stroke-width=\"1.6\"/>")
    + $"<path d=\"M0 43.5h80\" stroke=\"{Ink}\" stroke-width=\"1.6\"/>";

  public static string Wheel(double x, double y, double r, string hub = Steel) => $"<circle cx=\"{x}\" cy=\"{y}\" r=\"{r}\" fill=\"{Ink}\"/><circle cx=\"{x}\" cy=\"{y}\" r=\"{(r * 0.4).ToFixed(1)}\" fill=\"{hub}\" stroke=\"none\"/>";

  public static readonly IReadOnlyDictionary<Vehicle, string> Svg = new Dictionary<Vehicle, string> {
    [Vehicle.Jet] = Outlined($"<path d=\"M3 40l13-5M9 46l12-5\" stroke=\"{Steel}\" stroke-dasharray=\"3 3\" fill=\"none\"/>"
        + "<g transform=\"rotate(-9 40 27)\">"
        + $"<path d=\"M41 24.5L34 13h5l13 11.5z\" fill=\"{Steel}\"/>"
        + $"<path d=\"M15 25L10 11h6l10 12.5z\" fill=\"{Coral}\"/>"
        + $"<path d=\"M11 27c0-3 3-4.5 7-4.5h44c7 0 12 2 13.5 4.5-1.5 2.5-6.5 4.5-13.5 4.5H18c-4 0-7-1.5-7-4.5z\" fill=\"{White}\"/>"
        + $"<path d=\"M66.5 24.6c3 .2 5.3 1 6.6 2.1h-6.6z\" fill=\"{Ink}\"/>"
        + Row(8, 25, 5, x => $"<circle cx=\"{x}\" cy=\"25.8\" r=\"1\" fill=\"{Blue}\" stroke=\"none\"/>")
        + $"<path d=\"M13 29h56\" stroke=\"{Blue}\" stroke-width=\"1.2\"/>"
        + $"<path d=\"M39 29.5L28 43h6.5l17-13.5z\" fill=\"{Glass}\"/>"
        + $"<rect x=\"37\" y=\"31.5\" width=\"9\" height=\"4.4\" rx=\"2.2\" fill=\"{Steel}\"/>"
        + "</g>"),
    [Vehicle.Seaplane] = Outlined(Water
        + "<path d=\"M28 33.5l-1.5 5M52 33.5l1.5 5\" fill=\"none\"/>"
        + $"<path d=\"M21 38.5h40l-3.5 3.5H24z\" fill=\"{Amber}\"/>"
        + $"<path d=\"M17 24l-5-11h6l8 10z\" fill=\"{Green}\"/>"
        + $"<path d=\"M15 26c0-2.5 3-4 7-4h37c5 0 8.5 2 8.5 5.5S64 33 59 33H22c-4 0-7-1.5-7-4z\" fill=\"{White}\"/>"
        + Row(5, 32, 5.5, x => $"<rect x=\"{x}\" y=\"24.5\" width=\"3.6\" height=\"3\" rx=\".8\" fill=\"{Blue}\" stroke=\"none\"/>")
        + $"<path d=\"M58.5 24.5h4.5l2.5 3h-7z\" fill=\"{Ink}\"/>"
        + $"<rect x=\"27\" y=\"16.5\" width=\"30\" height=\"4\" rx=\"2\" fill=\"{Green}\"/>"
        + "<path d=\"M42 20.5l4 12\" fill=\"none\"/>"
        + $"<circle cx=\"68.5\" cy=\"27.5\" r=\"2\" fill=\"{Amber}\"/>"
        + $"<ellipse cx=\"70\" cy=\"27.5\" rx=\"1.5\" ry=\"10\" fill=\"{Steel}\" opacity=\".65\" stroke=\"none\"/>"),
    [Vehicle.Cruise] = Outlined(Water
        + $"<path d=\"M5 30h72l-7 12H12z\" fill=\"{Navy}\"/>"
        + $"<path d=\"M8.5 35h65\" stroke=\"{White}\" stroke-width=\"1.3\"/>"
        + $"<rect x=\"12\" y=\"23\" width=\"56\" height=\"7\" fill=\"{White}\"/>"
        + $"<rect x=\"17\" y=\"17\" width=\"44\" height=\"6\" fill=\"{White}\"/>"
        + $"<rect x=\"45\" y=\"12\" width=\"15\" height=\"5\" fill=\"{White}\"/>"
        + $"<path d=\"M26 17l1.2-9h8l-1.2 9z\" fill=\"{Coral}\"/>"
        + $"<path d=\"M27.2 8h8l-.35 2.6h-8z\" fill=\"{Ink}\" stroke=\"none\"/>"
        + Row(13, 15.5, 4, x => $"<circle cx=\"{x}\" cy=\"26.5\" r=\"1\" fill=\"{Blue}\" stroke=\"none\"/>")
        + Row(9, 21, 4.5, x => $"<circle cx=\"{x}\" cy=\"20\" r=\"1\" fill=\"{Blue}\" stroke=\"none\"/>")
        + $"<rect x=\"47.5\" y=\"13.6\" width=\"10\" height=\"1.8\" fill=\"{Blue}\" stroke=\"none\"/>"),
    [Vehicle.Freighter] = Outlined(Water
        + "<path d=\"M4 31h72l-4 11H9z\" fill=\"#a97f76\"/>"
        + $"<path d=\"M4.6 31H76l-1 3H5.6z\" fill=\"{Ink}\"/>"
        + $"<rect x=\"8\" y=\"14\" width=\"11\" height=\"17\" fill=\"{White}\"/>"
        + $"<rect x=\"9.6\" y=\"16.5\" width=\"7.8\" height=\"2.6\" fill=\"{Blue}\" stroke=\"none\"/>"
        + $"<rect x=\"11\" y=\"9\" width=\"4\" height=\"5\" fill=\"{Amber}\"/>"
        + string.Join("", new List<string> { Amber, Coral, Green, Blue, Coral, Amber }.Select((c, i) => $"<rect x=\"{22 + i * 8}\" y=\"25\" width=\"8\" height=\"6\" fill=\"{c}\"/>"))
        + string.Join("", new List<string> { Blue, Amber, Green, Coral }.Select((c, i) => $"<rect x=\"{30 + i * 8}\" y=\"19\" width=\"8\" height=\"6\" fill=\"{c}\"/>"))),
    [Vehicle.Riverboat] = Outlined("<path d=\"M0 33q8-6 17-2.5V38H0zM80 32q-9-5-16-1v7h16z\" fill=\"#bccab0\" stroke=\"none\"/>"
        + $"<path d=\"M5 31.5v-5M8 31v-6.5M74 30.5v-5M71 30.5v-4\" stroke=\"{Green}\" stroke-width=\"1.2\" fill=\"none\"/>"
        + Water
        + "<path d=\"M9 34h63l-6 7.5H15z\" fill=\"#a08977\"/>"
        + $"<rect x=\"18\" y=\"26\" width=\"40\" height=\"8\" fill=\"{White}\"/>"
        + Row(6, 21, 6.2, x => $"<rect x=\"{x}\" y=\"28\" width=\"3.8\" height=\"3.2\" rx=\".6\" fill=\"{Blue}\" stroke=\"none\"/>")
        + $"<path d=\"M14 26h48l-3-5H17z\" fill=\"{Green}\"/>"
        + "<path d=\"M61.5 26v8\" fill=\"none\"/>"
        + $"<path d=\"M17 21v-7l6 2.2-6 2.2\" fill=\"{Amber}\"/>"),
    [Vehicle.Steam] = Outlined(Track
        + $"<circle cx=\"60\" cy=\"9\" r=\"3\" fill=\"{White}\" stroke=\"{Steel}\"/><circle cx=\"66.5\" cy=\"5.5\" r=\"4\" fill=\"{White}\" stroke=\"{Steel}\"/><circle cx=\"74.5\" cy=\"4.5\" r=\"3.2\" fill=\"{White}\" stroke=\"{Steel}\"/>"
        + $"<rect x=\"4\" y=\"21\" width=\"16\" height=\"13\" fill=\"{Coral}\"/>"
        + $"<rect x=\"22\" y=\"14\" width=\"13\" height=\"20\" fill=\"{Coral}\"/>"
        + $"<path d=\"M20 14h17v-2.5H20z\" fill=\"{Ink}\"/>"
        + $"<rect x=\"25\" y=\"17\" width=\"7\" height=\"6\" fill=\"{Glass}\"/>"
        + "<path d=\"M35 21h27q3 0 3 3v10H35z\" fill=\"#6f7889\"/>"
        + $"<path d=\"M44 21v13M53 21v13\" stroke=\"{Amber}\" stroke-width=\"1.2\"/>"
        + "<path d=\"M56 21l-1-8h7l-1 8z\" fill=\"#6f7889\"/>"
        + $"<path d=\"M45.5 21q0-4 3-4t3 4z\" fill=\"{Amber}\"/>"
        + $"<path d=\"M65 34l7 6h-7z\" fill=\"{Coral}\"/>"
        + $"<rect x=\"4\" y=\"34\" width=\"62\" height=\"3\" fill=\"{Ink}\"/>"
        + Wheel(40, 38.5, 4.5, Coral) + Wheel(51, 38.5, 4.5, Coral)
        + Wheel(60.5, 40.5, 2.5) + Wheel(29, 40.5, 2.5) + Wheel(9, 40.5, 2.5) + Wheel(16, 40.5, 2.5)),
    [Vehicle.Diesel] = Outlined(Track
        + $"<rect x=\"3\" y=\"16\" width=\"38\" height=\"21\" rx=\"2\" fill=\"{Blue}\"/>"
        + Row(4, 7, 8.5, x => $"<rect x=\"{x}\" y=\"20\" width=\"6\" height=\"6\" rx=\"1\" fill=\"{Glass}\"/>")
        + $"<path d=\"M3 30h38\" stroke=\"{White}\" stroke-width=\"1.3\"/>"
        + $"<path d=\"M44 16h24q7 0 8.5 8l.5 13H44z\" fill=\"{Amber}\"/>"
        + $"<path d=\"M66 19h5q3 0 3.6 5H66z\" fill=\"{Ink}\"/>"
        + $"<rect x=\"44\" y=\"29\" width=\"33\" height=\"3\" fill=\"{Coral}\" stroke=\"none\"/>"
        + $"<rect x=\"41\" y=\"27\" width=\"3\" height=\"5\" fill=\"{Ink}\"/>"
        + string.Join("", new List<int> { 9, 15, 29, 35, 50, 56, 66, 72 }.Select(x => Wheel(x, 40.5, 2.5)))),
    [Vehicle.HighSpeed] = Outlined(Track
        + "<path d=\"M30 17.5l4-6h5\" fill=\"none\"/>"
        + $"<path d=\"M-2 18h50c12 0 22 6 29 16v3H-2z\" fill=\"{White}\"/>"
        + $"<path d=\"M52 19.6c7 .5 13 3.4 17 7.4H55z\" fill=\"{Ink}\"/>"
        + $"<path d=\"M-2 30h74l3 3H-2z\" fill=\"{Amber}\" stroke=\"none\"/>"
        + $"<path d=\"M-2 33h77\" stroke=\"{Navy}\" stroke-width=\"1.4\"/>"
        + Row(6, 4, 7.5, x => $"<rect x=\"{x}\" y=\"22\" width=\"5\" height=\"4\" rx=\"1\" fill=\"{Blue}\" stroke=\"none\"/>")
        + $"<rect x=\"8\" y=\"37\" width=\"14\" height=\"3.5\" rx=\"1\" fill=\"{Ink}\"/><rect x=\"50\" y=\"37\" width=\"14\" height=\"3.5\" rx=\"1\" fill=\"{Ink}\"/>"),
    [Vehicle.Car] = Outlined(Road
        + $"<path d=\"M12 38v-7q0-3 4-3.5l10-1.5 7-7q2-1.5 5-1.5h14q3 0 5 2l6 6.5 6 1q4 1 4 4v7z\" fill=\"{Coral}\"/>"
        + $"<path d=\"M28.5 26l6-5.8h9V26zM46.5 26v-5.8H53q1.5 0 2.5 1.3l4 4.5z\" fill=\"{Glass}\"/>"
        + $"<rect x=\"70\" y=\"29.5\" width=\"3\" height=\"2\" fill=\"{Amber}\" stroke=\"none\"/>"
        + Wheel(24, 38.5, 5) + Wheel(61, 38.5, 5)),
    [Vehicle.Truck] = Outlined(Road
        + $"<rect x=\"5\" y=\"15\" width=\"44\" height=\"22\" rx=\"1.5\" fill=\"{Amber}\"/>"
        + $"<path d=\"M9 20h36\" stroke=\"{Coral}\" stroke-width=\"1.6\"/>"
        + $"<path d=\"M51 37V21q0-2 2-2h10q3 0 4.5 3l4.5 7q2 1 2 4v4z\" fill=\"{Blue}\"/>"
        + $"<path d=\"M56 22h7.5l4 6.5H56z\" fill=\"{Glass}\"/>"
        + $"<rect x=\"5\" y=\"37\" width=\"69\" height=\"2.5\" fill=\"{Ink}\"/>"
        + Wheel(14, 40, 4) + Wheel(24, 40, 4) + Wheel(63, 40, 4)),
    [Vehicle.OffRoad] = Outlined(Dirt
        + $"<circle cx=\"9\" cy=\"28\" r=\"4.2\" fill=\"{Ink}\"/>"
        + "<path d=\"M14 18v-3h34v3\" fill=\"none\"/>"
        + $"<rect x=\"18\" y=\"10.5\" width=\"7\" height=\"4.5\" fill=\"{Coral}\"/><rect x=\"28\" y=\"10.5\" width=\"11\" height=\"4.5\" fill=\"{Amber}\"/>"
        + $"<path d=\"M10 37V22q0-4 4-4h36l6 7h10q4 0 4 4v8z\" fill=\"{Green}\"/>"
        + $"<path d=\"M15 21h12v6H15zM30 21h15v6H30zM48 21h2l4.5 6H48z\" fill=\"{Glass}\"/>"
        + $"<rect x=\"66\" y=\"28\" width=\"4\" height=\"2.5\" fill=\"{Amber}\" stroke=\"none\"/>"
        + Wheel(22, 38.5, 5) + Wheel(58, 38.5, 5)),
  };

  public static string VehicleSvg(Vehicle vehicle) => Svg[vehicle];
}
