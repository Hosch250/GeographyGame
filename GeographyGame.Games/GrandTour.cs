namespace GeographyGame.Games;

public enum TourDeckKind
{
    Continent = 0,
    Country = 1,
    City = 2,
    Trail = 3,
    Journey = 4,
}

/// <summary>
/// A deck in the Grand Tour tree. <paramref name="Parents"/> give its visa; <paramref name="TileSet"/> is null for a
/// planned deck that isn't built yet.
/// </summary>
public sealed record TourDeck(string Id, string Name, TourDeckKind Kind, string[] Parents, TileSet? TileSet)
{
    public bool Planned => TileSet is null;
}

/// <summary>
/// The Grand Tour: progression over the decks (design/grand-tour-mockup.html). The six continents are open to everyone.
/// Every other deck needs a visa from each of its parents, and a parent gives its visa once the player has won a
/// Grand Tour game on it. A planned parent can't be won yet, so until it's built the decks under it keep the visa it
/// would need itself: Los Angeles sits under the planned USA, so a win on North America opens it.
/// </summary>
public static class GrandTour
{
    /// <summary>Every deck in display order: continents, built decks, planned decks, then trails and journeys.</summary>
    public static IReadOnlyList<TourDeck> Decks { get; } = [
        new("na", "North America", TourDeckKind.Continent, [], TileSet.NorthAmerica),
        new("sa", "South America", TourDeckKind.Continent, [], TileSet.SouthAmerica),
        new("af", "Africa", TourDeckKind.Continent, [], TileSet.Africa),
        new("eu", "Europe", TourDeckKind.Continent, [], TileSet.Europe),
        new("as", "Asia", TourDeckKind.Continent, [], TileSet.Asia),
        new("oc", "Oceania", TourDeckKind.Continent, [], TileSet.Oceania),
        // built decks; today's cities sit under the countries planned for them
        new("mexicocity", "Mexico City", TourDeckKind.City, ["mexico"], TileSet.MexicoCity),
        new("losangeles", "Los Angeles", TourDeckKind.City, ["usa"], TileSet.LosAngeles),
        new("peru", "Peru", TourDeckKind.Country, ["sa"], TileSet.Peru),
        new("cusco", "Cusco", TourDeckKind.City, ["peru"], TileSet.Cusco),
        new("morocco", "Morocco", TourDeckKind.Country, ["af"], TileSet.Morocco),
        new("cairo", "Cairo", TourDeckKind.City, ["egypt"], TileSet.Cairo),
        new("nairobi", "Nairobi", TourDeckKind.City, ["kenya"], TileSet.Nairobi),
        new("capetown", "Cape Town", TourDeckKind.City, ["southafrica"], TileSet.CapeTown),
        new("spain", "Spain", TourDeckKind.Country, ["eu"], TileSet.Spain),
        new("iceland", "Iceland", TourDeckKind.Country, ["eu"], TileSet.Iceland),
        new("berlin", "Berlin", TourDeckKind.City, ["germany"], TileSet.Berlin),
        new("rome", "Rome", TourDeckKind.City, ["italy"], TileSet.Rome),
        new("istanbul", "Istanbul", TourDeckKind.City, ["eu", "as"], TileSet.Istanbul),
        new("northindia", "North India", TourDeckKind.Country, ["as"], TileSet.NorthIndia),
        new("vietnam", "Vietnam", TourDeckKind.Country, ["as"], TileSet.Vietnam),
        new("indonesia", "Indonesia", TourDeckKind.Country, ["as"], TileSet.Indonesia),
        new("tokyo", "Tokyo", TourDeckKind.City, ["japan"], TileSet.Tokyo),
        new("newzealand", "New Zealand", TourDeckKind.Country, ["oc"], TileSet.NewZealand),
        new("sydney", "Sydney", TourDeckKind.City, ["australia"], TileSet.Sydney),
        // planned: the full fix, filling the map, covering the world
        new("usa", "USA", TourDeckKind.Country, ["na"], null),
        new("newyork", "New York", TourDeckKind.City, ["usa"], null),
        new("mexico", "Mexico", TourDeckKind.Country, ["na"], null),
        new("brazil", "Brazil", TourDeckKind.Country, ["sa"], null),
        new("rio", "Rio de Janeiro", TourDeckKind.City, ["brazil"], null),
        new("argentina", "Argentina", TourDeckKind.Country, ["sa"], null),
        new("buenosaires", "Buenos Aires", TourDeckKind.City, ["argentina"], null),
        new("egypt", "Egypt", TourDeckKind.Country, ["af"], null),
        new("southafrica", "South Africa", TourDeckKind.Country, ["af"], null),
        new("kenya", "Kenya", TourDeckKind.Country, ["af"], null),
        new("marrakech", "Marrakech", TourDeckKind.City, ["morocco"], null),
        new("italy", "Italy", TourDeckKind.Country, ["eu"], null),
        new("germany", "Germany", TourDeckKind.Country, ["eu"], null),
        new("barcelona", "Barcelona", TourDeckKind.City, ["spain"], null),
        new("japan", "Japan", TourDeckKind.Country, ["as"], null),
        new("delhi", "Delhi", TourDeckKind.City, ["northindia"], null),
        new("hanoi", "Hanoi", TourDeckKind.City, ["vietnam"], null),
        new("china", "China", TourDeckKind.Country, ["as"], null),
        new("beijing", "Beijing", TourDeckKind.City, ["china"], null),
        new("australia", "Australia", TourDeckKind.Country, ["oc"], null),
        new("queenstown", "Queenstown", TourDeckKind.City, ["newzealand"], null),
        new("canada", "Canada", TourDeckKind.Country, ["na"], null),
        new("vancouver", "Vancouver", TourDeckKind.City, ["canada"], null),
        new("cuba", "Cuba", TourDeckKind.Country, ["na"], null),
        new("havana", "Havana", TourDeckKind.City, ["cuba"], null),
        new("costarica", "Costa Rica", TourDeckKind.Country, ["na"], null),
        new("chile", "Chile", TourDeckKind.Country, ["sa"], null),
        new("santiago", "Santiago", TourDeckKind.City, ["chile"], null),
        new("colombia", "Colombia", TourDeckKind.Country, ["sa"], null),
        new("cartagena", "Cartagena", TourDeckKind.City, ["colombia"], null),
        new("ecuador", "Ecuador", TourDeckKind.Country, ["sa"], null),
        new("tanzania", "Tanzania", TourDeckKind.Country, ["af"], null),
        new("zanzibar", "Zanzibar City", TourDeckKind.City, ["tanzania"], null),
        new("ethiopia", "Ethiopia", TourDeckKind.Country, ["af"], null),
        new("addisababa", "Addis Ababa", TourDeckKind.City, ["ethiopia"], null),
        new("ghana", "Ghana", TourDeckKind.Country, ["af"], null),
        new("accra", "Accra", TourDeckKind.City, ["ghana"], null),
        new("madagascar", "Madagascar", TourDeckKind.Country, ["af"], null),
        new("france", "France", TourDeckKind.Country, ["eu"], null),
        new("paris", "Paris", TourDeckKind.City, ["france"], null),
        new("uk", "United Kingdom", TourDeckKind.Country, ["eu"], null),
        new("london", "London", TourDeckKind.City, ["uk"], null),
        new("greece", "Greece", TourDeckKind.Country, ["eu"], null),
        new("athens", "Athens", TourDeckKind.City, ["greece"], null),
        new("portugal", "Portugal", TourDeckKind.Country, ["eu"], null),
        new("lisbon", "Lisbon", TourDeckKind.City, ["portugal"], null),
        new("netherlands", "Netherlands", TourDeckKind.Country, ["eu"], null),
        new("amsterdam", "Amsterdam", TourDeckKind.City, ["netherlands"], null),
        new("norway", "Norway", TourDeckKind.Country, ["eu"], null),
        new("thailand", "Thailand", TourDeckKind.Country, ["as"], null),
        new("bangkok", "Bangkok", TourDeckKind.City, ["thailand"], null),
        new("southkorea", "South Korea", TourDeckKind.Country, ["as"], null),
        new("seoul", "Seoul", TourDeckKind.City, ["southkorea"], null),
        new("nepal", "Nepal", TourDeckKind.Country, ["as"], null),
        new("jordan", "Jordan", TourDeckKind.Country, ["as"], null),
        new("uae", "United Arab Emirates", TourDeckKind.Country, ["as"], null),
        new("dubai", "Dubai", TourDeckKind.City, ["uae"], null),
        new("kyoto", "Kyoto", TourDeckKind.City, ["japan"], null),
        new("singapore", "Singapore", TourDeckKind.City, ["as"], null),
        new("fiji", "Fiji", TourDeckKind.Country, ["oc"], null),
        new("melbourne", "Melbourne", TourDeckKind.City, ["australia"], null),
        new("auckland", "Auckland", TourDeckKind.City, ["newzealand"], null),
        new("chicago", "Chicago", TourDeckKind.City, ["usa"], null),
        new("sanfrancisco", "San Francisco", TourDeckKind.City, ["usa"], null),
        new("neworleans", "New Orleans", TourDeckKind.City, ["usa"], null),
        new("washingtondc", "Washington, D.C.", TourDeckKind.City, ["usa"], null),
        new("honolulu", "Honolulu", TourDeckKind.City, ["usa"], null),
        new("anchorage", "Anchorage", TourDeckKind.City, ["usa"], null),
        new("toronto", "Toronto", TourDeckKind.City, ["canada"], null),
        new("montreal", "Montreal", TourDeckKind.City, ["canada"], null),
        new("banff", "Banff", TourDeckKind.City, ["canada"], null),
        new("cancun", "Cancún", TourDeckKind.City, ["mexico"], null),
        new("oaxaca", "Oaxaca", TourDeckKind.City, ["mexico"], null),
        new("guatemala", "Guatemala", TourDeckKind.Country, ["na"], null),
        new("panama", "Panama", TourDeckKind.Country, ["na"], null),
        new("panamacity", "Panama City", TourDeckKind.City, ["panama"], null),
        new("jamaica", "Jamaica", TourDeckKind.Country, ["na"], null),
        new("bahamas", "Bahamas", TourDeckKind.Country, ["na"], null),
        new("lima", "Lima", TourDeckKind.City, ["peru"], null),
        new("saopaulo", "São Paulo", TourDeckKind.City, ["brazil"], null),
        new("salvador", "Salvador", TourDeckKind.City, ["brazil"], null),
        new("manaus", "Manaus", TourDeckKind.City, ["brazil"], null),
        new("mendoza", "Mendoza", TourDeckKind.City, ["argentina"], null),
        new("ushuaia", "Ushuaia", TourDeckKind.City, ["argentina"], null),
        new("medellin", "Medellín", TourDeckKind.City, ["colombia"], null),
        new("quito", "Quito", TourDeckKind.City, ["ecuador"], null),
        new("bolivia", "Bolivia", TourDeckKind.Country, ["sa"], null),
        new("lapaz", "La Paz", TourDeckKind.City, ["bolivia"], null),
        new("uruguay", "Uruguay", TourDeckKind.Country, ["sa"], null),
        new("montevideo", "Montevideo", TourDeckKind.City, ["uruguay"], null),
        new("patagonia", "Puerto Natales", TourDeckKind.City, ["chile"], null),
        new("luxor", "Luxor", TourDeckKind.City, ["egypt"], null),
        new("fes", "Fes", TourDeckKind.City, ["morocco"], null),
        new("tunisia", "Tunisia", TourDeckKind.Country, ["af"], null),
        new("tunis", "Tunis", TourDeckKind.City, ["tunisia"], null),
        new("senegal", "Senegal", TourDeckKind.Country, ["af"], null),
        new("dakar", "Dakar", TourDeckKind.City, ["senegal"], null),
        new("nigeria", "Nigeria", TourDeckKind.Country, ["af"], null),
        new("lagos", "Lagos", TourDeckKind.City, ["nigeria"], null),
        new("namibia", "Namibia", TourDeckKind.Country, ["af"], null),
        new("windhoek", "Windhoek", TourDeckKind.City, ["namibia"], null),
        new("botswana", "Botswana", TourDeckKind.Country, ["af"], null),
        new("zimbabwe", "Zimbabwe", TourDeckKind.Country, ["af"], null),
        new("victoriafalls", "Victoria Falls", TourDeckKind.City, ["zimbabwe"], null),
        new("rwanda", "Rwanda", TourDeckKind.Country, ["af"], null),
        new("kigali", "Kigali", TourDeckKind.City, ["rwanda"], null),
        new("uganda", "Uganda", TourDeckKind.Country, ["af"], null),
        new("johannesburg", "Johannesburg", TourDeckKind.City, ["southafrica"], null),
        new("mombasa", "Mombasa", TourDeckKind.City, ["kenya"], null),
        new("mauritius", "Mauritius", TourDeckKind.Country, ["af"], null),
        new("cameroon", "Cameroon", TourDeckKind.Country, ["af"], null),
        new("russia", "Russia", TourDeckKind.Country, ["eu"], null),
        new("moscow", "Moscow", TourDeckKind.City, ["russia"], null),
        new("stpetersburg", "St Petersburg", TourDeckKind.City, ["russia"], null),
        new("irkutsk", "Irkutsk", TourDeckKind.City, ["russia"], null),
        new("vladivostok", "Vladivostok", TourDeckKind.City, ["russia"], null),
        new("poland", "Poland", TourDeckKind.Country, ["eu"], null),
        new("krakow", "Kraków", TourDeckKind.City, ["poland"], null),
        new("czechia", "Czechia", TourDeckKind.Country, ["eu"], null),
        new("prague", "Prague", TourDeckKind.City, ["czechia"], null),
        new("austria", "Austria", TourDeckKind.Country, ["eu"], null),
        new("vienna", "Vienna", TourDeckKind.City, ["austria"], null),
        new("switzerland", "Switzerland", TourDeckKind.Country, ["eu"], null),
        new("hungary", "Hungary", TourDeckKind.Country, ["eu"], null),
        new("budapest", "Budapest", TourDeckKind.City, ["hungary"], null),
        new("croatia", "Croatia", TourDeckKind.Country, ["eu"], null),
        new("dubrovnik", "Dubrovnik", TourDeckKind.City, ["croatia"], null),
        new("ireland", "Ireland", TourDeckKind.Country, ["eu"], null),
        new("dublin", "Dublin", TourDeckKind.City, ["ireland"], null),
        new("sweden", "Sweden", TourDeckKind.Country, ["eu"], null),
        new("stockholm", "Stockholm", TourDeckKind.City, ["sweden"], null),
        new("denmark", "Denmark", TourDeckKind.Country, ["eu"], null),
        new("copenhagen", "Copenhagen", TourDeckKind.City, ["denmark"], null),
        new("finland", "Finland", TourDeckKind.Country, ["eu"], null),
        new("edinburgh", "Edinburgh", TourDeckKind.City, ["uk"], null),
        new("nice", "Nice", TourDeckKind.City, ["france"], null),
        new("chamonix", "Chamonix", TourDeckKind.City, ["france"], null),
        new("madrid", "Madrid", TourDeckKind.City, ["spain"], null),
        new("seville", "Seville", TourDeckKind.City, ["spain"], null),
        new("venice", "Venice", TourDeckKind.City, ["italy"], null),
        new("florence", "Florence", TourDeckKind.City, ["italy"], null),
        new("munich", "Munich", TourDeckKind.City, ["germany"], null),
        new("oslo", "Oslo", TourDeckKind.City, ["norway"], null),
        new("shanghai", "Shanghai", TourDeckKind.City, ["china"], null),
        new("xian", "Xi'an", TourDeckKind.City, ["china"], null),
        new("hongkong", "Hong Kong", TourDeckKind.City, ["china"], null),
        new("chengdu", "Chengdu", TourDeckKind.City, ["china"], null),
        new("hiroshima", "Hiroshima", TourDeckKind.City, ["japan"], null),
        new("southindia", "South India", TourDeckKind.Country, ["as"], null),
        new("mumbai", "Mumbai", TourDeckKind.City, ["southindia"], null),
        new("kochi", "Kochi", TourDeckKind.City, ["southindia"], null),
        new("jaipur", "Jaipur", TourDeckKind.City, ["northindia"], null),
        new("agra", "Agra", TourDeckKind.City, ["northindia"], null),
        new("varanasi", "Varanasi", TourDeckKind.City, ["northindia"], null),
        new("srilanka", "Sri Lanka", TourDeckKind.Country, ["as"], null),
        new("kathmandu", "Kathmandu", TourDeckKind.City, ["nepal"], null),
        new("mongolia", "Mongolia", TourDeckKind.Country, ["as"], null),
        new("ulaanbaatar", "Ulaanbaatar", TourDeckKind.City, ["mongolia"], null),
        new("kazakhstan", "Kazakhstan", TourDeckKind.Country, ["as"], null),
        new("almaty", "Almaty", TourDeckKind.City, ["kazakhstan"], null),
        new("uzbekistan", "Uzbekistan", TourDeckKind.Country, ["as"], null),
        new("samarkand", "Samarkand", TourDeckKind.City, ["uzbekistan"], null),
        new("philippines", "Philippines", TourDeckKind.Country, ["as"], null),
        new("manila", "Manila", TourDeckKind.City, ["philippines"], null),
        new("malaysia", "Malaysia", TourDeckKind.Country, ["as"], null),
        new("kualalumpur", "Kuala Lumpur", TourDeckKind.City, ["malaysia"], null),
        new("cambodia", "Cambodia", TourDeckKind.Country, ["as"], null),
        new("siemreap", "Siem Reap", TourDeckKind.City, ["cambodia"], null),
        new("jakarta", "Jakarta", TourDeckKind.City, ["indonesia"], null),
        new("yogyakarta", "Yogyakarta", TourDeckKind.City, ["indonesia"], null),
        new("hochiminh", "Ho Chi Minh City", TourDeckKind.City, ["vietnam"], null),
        new("hoian", "Hoi An", TourDeckKind.City, ["vietnam"], null),
        new("chiangmai", "Chiang Mai", TourDeckKind.City, ["thailand"], null),
        new("busan", "Busan", TourDeckKind.City, ["southkorea"], null),
        new("taiwan", "Taiwan", TourDeckKind.Country, ["as"], null),
        new("taipei", "Taipei", TourDeckKind.City, ["taiwan"], null),
        new("georgia", "Georgia", TourDeckKind.Country, ["as"], null),
        new("tbilisi", "Tbilisi", TourDeckKind.City, ["georgia"], null),
        new("oman", "Oman", TourDeckKind.Country, ["as"], null),
        new("maldives", "Maldives", TourDeckKind.Country, ["as"], null),
        new("abudhabi", "Abu Dhabi", TourDeckKind.City, ["uae"], null),
        new("perth", "Perth", TourDeckKind.City, ["australia"], null),
        new("cairns", "Cairns", TourDeckKind.City, ["australia"], null),
        new("darwin", "Darwin", TourDeckKind.City, ["australia"], null),
        new("brisbane", "Brisbane", TourDeckKind.City, ["australia"], null),
        new("alicesprings", "Alice Springs", TourDeckKind.City, ["australia"], null),
        new("wellington", "Wellington", TourDeckKind.City, ["newzealand"], null),
        new("papuanewguinea", "Papua New Guinea", TourDeckKind.Country, ["oc"], null),
        new("samoa", "Samoa", TourDeckKind.Country, ["oc"], null),
        new("vanuatu", "Vanuatu", TourDeckKind.Country, ["oc"], null),
        new("tonga", "Tonga", TourDeckKind.Country, ["oc"], null),
        // planned: trails (opened by one deck) and journeys (a win on every city on the route)
        new("incatrail", "Inca Trail", TourDeckKind.Trail, ["cusco"], null),
        new("wtrek", "W Trek", TourDeckKind.Trail, ["patagonia"], null),
        new("appalachian", "Appalachian Trail", TourDeckKind.Trail, ["newyork"], null),
        new("pct", "Pacific Crest Trail", TourDeckKind.Trail, ["losangeles"], null),
        new("cdt", "Continental Divide Trail", TourDeckKind.Trail, ["usa"], null),
        new("rimtorim", "Grand Canyon Rim to Rim", TourDeckKind.Trail, ["losangeles"], null),
        new("camino", "Camino de Santiago", TourDeckKind.Trail, ["spain"], null),
        new("tmb", "Tour du Mont Blanc", TourDeckKind.Trail, ["chamonix"], null),
        new("laugavegur", "Laugavegur", TourDeckKind.Trail, ["iceland"], null),
        new("kilimanjaro", "Kilimanjaro (Machame)", TourDeckKind.Trail, ["tanzania"], null),
        new("everest", "Everest Base Camp", TourDeckKind.Trail, ["kathmandu"], null),
        new("kumanokodo", "Kumano Kodo", TourDeckKind.Trail, ["kyoto"], null),
        new("milford", "Milford Track", TourDeckKind.Trail, ["queenstown"], null),
        new("overland", "Overland Track", TourDeckKind.Trail, ["melbourne"], null),
        new("silkroad", "Silk Road", TourDeckKind.Journey, ["istanbul", "samarkand", "xian"], null),
        new("transsiberian", "Trans-Siberian", TourDeckKind.Journey, ["moscow", "irkutsk", "ulaanbaatar", "beijing"], null),
        new("orientexpress", "Orient Express", TourDeckKind.Journey, ["paris", "venice", "vienna", "istanbul"], null),
        new("grandtoureu", "Grand Tour of Europe", TourDeckKind.Journey, ["london", "paris", "rome", "athens"], null),
        new("capetocairo", "Cape to Cairo", TourDeckKind.Journey, ["capetown", "victoriafalls", "nairobi", "cairo"], null),
        new("spiceroute", "Spice Route", TourDeckKind.Journey, ["zanzibar", "kochi", "kualalumpur"], null),
        new("andes", "Spine of the Andes", TourDeckKind.Journey, ["quito", "cusco", "lapaz", "patagonia"], null),
        new("panamerican", "Pan-American Highway", TourDeckKind.Journey, ["anchorage", "mexicocity", "panamacity", "ushuaia"], null),
        new("route66", "Route 66", TourDeckKind.Journey, ["chicago", "losangeles"], null),
        new("westernparks", "Western National Parks", TourDeckKind.Journey, ["sanfrancisco", "losangeles", "rimtorim"], null),
        new("reunification", "Reunification Express", TourDeckKind.Journey, ["hanoi", "hoian", "hochiminh"], null),
        new("goldentriangle", "Golden Triangle and the Ganges", TourDeckKind.Journey, ["delhi", "agra", "jaipur", "varanasi"], null),
        new("eastcoast", "East Coast Australia", TourDeckKind.Journey, ["sydney", "brisbane", "cairns"], null),
        new("pacifichop", "Pacific Hop", TourDeckKind.Journey, ["sydney", "fiji", "samoa", "honolulu"], null)
    ];

    private static readonly Dictionary<string, TourDeck> byId = Decks.ToDictionary(d => d.Id);
    private static readonly Dictionary<TileSet, TourDeck> byTileSet = Decks.Where(d => d.TileSet is not null).ToDictionary(d => d.TileSet!.Value);

    /// <summary>The six continents, always open.</summary>
    public static IReadOnlyList<TourDeck> Continents { get; } = [.. Decks.Where(d => d.Kind == TourDeckKind.Continent)];

    public static TourDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);

    public static TourDeck? For(string id) => byId.GetValueOrDefault(id);

    /// <summary>Whether the player holds a visa for the deck, given whether they have won on each built deck.</summary>
    public static bool HasVisa(TourDeck deck, Func<TileSet, bool> won) =>
        deck.Kind == TourDeckKind.Continent || deck.Parents.All(p => OpensChildren(byId[p], won));

    private static bool OpensChildren(TourDeck deck, Func<TileSet, bool> won) =>
        deck.TileSet is { } tileSet ? won(tileSet) : HasVisa(deck, won);

    /// <summary>
    /// The built decks a player must win on to get the deck's visa, a planned parent standing in for its own
    /// requirement. Empty for a continent.
    /// </summary>
    public static IReadOnlyList<TourDeck> Requirement(TourDeck deck) =>
        deck.Kind == TourDeckKind.Continent
            ? []
            : [.. deck.Parents.Select(p => byId[p]).SelectMany(p => p.Planned ? Requirement(p) : [p]).Distinct()];

    /// <summary>
    /// Whether a Grand Tour game on the deck may be started or joined: with a visa, or on a deck the player has already
    /// played (a visa, once used, is never taken away).
    /// </summary>
    public static bool CanPlay(TileSet tileSet, Func<TileSet, bool> won, Func<TileSet, bool> played) =>
        played(tileSet) || For(tileSet) is not { } deck || HasVisa(deck, won);

    /// <summary>Why a Grand Tour game on the deck can't be played: "Win a game on Peru to get a visa for Cusco."</summary>
    public static string VisaNeeded(TileSet tileSet, Func<TileSet, bool> won)
    {
        var deck = For(tileSet)!;
        var missing = Requirement(deck).Where(p => !won(p.TileSet!.Value)).Select(p => p.Name).ToList();
        var names = missing.Count > 1 ? $"{string.Join(", ", missing[..^1])} and {missing[^1]}" : missing.FirstOrDefault() ?? "its parent deck";
        return $"Win a game on {names} to get a visa for {deck.Name}.";
    }
}
