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
        new("abudhabi", "Abu Dhabi", TourDeckKind.City, ["uae"], TileSet.AbuDhabi),
        new("accra", "Accra", TourDeckKind.City, ["ghana"], TileSet.Accra),
        new("addisababa", "Addis Ababa", TourDeckKind.City, ["ethiopia"], TileSet.AddisAbaba),
        new("agra", "Agra", TourDeckKind.City, ["northindia"], TileSet.Agra),
        new("almaty", "Almaty", TourDeckKind.City, ["kazakhstan"], TileSet.Almaty),
        new("amsterdam", "Amsterdam", TourDeckKind.City, ["netherlands"], TileSet.Amsterdam),
        new("anchorage", "Anchorage", TourDeckKind.City, ["usa"], TileSet.Anchorage),
        new("argentina", "Argentina", TourDeckKind.Country, ["sa"], TileSet.Argentina),
        new("australia", "Australia", TourDeckKind.Country, ["oc"], TileSet.Australia),
        new("austria", "Austria", TourDeckKind.Country, ["eu"], TileSet.Austria),
        new("cancun", "Cancún", TourDeckKind.City, ["mexico"], TileSet.Cancun),
        new("colombia", "Colombia", TourDeckKind.Country, ["sa"], TileSet.Colombia),
        new("fiji", "Fiji", TourDeckKind.Country, ["oc"], TileSet.Fiji),
        new("france", "France", TourDeckKind.Country, ["eu"], TileSet.France),
        new("germany", "Germany", TourDeckKind.Country, ["eu"], TileSet.Germany),
        new("kathmandu", "Kathmandu", TourDeckKind.City, ["nepal"], TileSet.Kathmandu),
        new("kazakhstan", "Kazakhstan", TourDeckKind.Country, ["as"], TileSet.Kazakhstan),
        new("malaysia", "Malaysia", TourDeckKind.Country, ["as"], TileSet.Malaysia),
        new("mendoza", "Mendoza", TourDeckKind.City, ["argentina"], TileSet.Mendoza),
        new("athens", "Athens", TourDeckKind.City, ["greece"], TileSet.Athens),
        new("auckland", "Auckland", TourDeckKind.City, ["newzealand"], TileSet.Auckland),
        new("bahamas", "Bahamas", TourDeckKind.Country, ["na"], TileSet.Bahamas),
        new("banff", "Banff", TourDeckKind.City, ["canada"], TileSet.Banff),
        new("bangkok", "Bangkok", TourDeckKind.City, ["thailand"], TileSet.Bangkok),
        new("beijing", "Beijing", TourDeckKind.City, ["china"], TileSet.Beijing),
        new("bolivia", "Bolivia", TourDeckKind.Country, ["sa"], TileSet.Bolivia),
        new("botswana", "Botswana", TourDeckKind.Country, ["af"], TileSet.Botswana),
        new("brazil", "Brazil", TourDeckKind.Country, ["sa"], TileSet.Brazil),
        new("busan", "Busan", TourDeckKind.City, ["southkorea"], TileSet.Busan),
        new("cairns", "Cairns", TourDeckKind.City, ["australia"], TileSet.Cairns),
        new("cambodia", "Cambodia", TourDeckKind.Country, ["as"], TileSet.Cambodia),
        new("canada", "Canada", TourDeckKind.Country, ["na"], TileSet.Canada),
        new("chamonix", "Chamonix", TourDeckKind.City, ["france"], TileSet.Chamonix),
        new("chiangmai", "Chiang Mai", TourDeckKind.City, ["thailand"], TileSet.ChiangMai),
        new("chicago", "Chicago", TourDeckKind.City, ["usa"], TileSet.Chicago),
        new("chile", "Chile", TourDeckKind.Country, ["sa"], TileSet.Chile),
        new("china", "China", TourDeckKind.Country, ["as"], TileSet.China),
        new("costarica", "Costa Rica", TourDeckKind.Country, ["na"], TileSet.CostaRica),
        new("croatia", "Croatia", TourDeckKind.Country, ["eu"], TileSet.Croatia),
        new("cuba", "Cuba", TourDeckKind.Country, ["na"], TileSet.Cuba),
        new("czechia", "Czechia", TourDeckKind.Country, ["eu"], TileSet.Czechia),
        new("darwin", "Darwin", TourDeckKind.City, ["australia"], TileSet.Darwin),
        new("dubai", "Dubai", TourDeckKind.City, ["uae"], TileSet.Dubai),
        new("dublin", "Dublin", TourDeckKind.City, ["ireland"], TileSet.Dublin),
        new("dubrovnik", "Dubrovnik", TourDeckKind.City, ["croatia"], TileSet.Dubrovnik),
        new("ecuador", "Ecuador", TourDeckKind.Country, ["sa"], TileSet.Ecuador),
        new("egypt", "Egypt", TourDeckKind.Country, ["af"], TileSet.Egypt),
        new("ethiopia", "Ethiopia", TourDeckKind.Country, ["af"], TileSet.Ethiopia),
        new("finland", "Finland", TourDeckKind.Country, ["eu"], TileSet.Finland),
        new("georgia", "Georgia", TourDeckKind.Country, ["as"], TileSet.Georgia),
        new("ghana", "Ghana", TourDeckKind.Country, ["af"], TileSet.Ghana),
        new("guatemala", "Guatemala", TourDeckKind.Country, ["na"], TileSet.Guatemala),
        new("greece", "Greece", TourDeckKind.Country, ["eu"], TileSet.Greece),
        new("hoian", "Hoi An", TourDeckKind.City, ["vietnam"], TileSet.HoiAn),
        new("hongkong", "Hong Kong", TourDeckKind.City, ["china"], TileSet.HongKong),
        new("jamaica", "Jamaica", TourDeckKind.Country, ["na"], TileSet.Jamaica),
        new("ireland", "Ireland", TourDeckKind.Country, ["eu"], TileSet.Ireland),
        new("irkutsk", "Irkutsk", TourDeckKind.City, ["russia"], TileSet.Irkutsk),
        new("italy", "Italy", TourDeckKind.Country, ["eu"], TileSet.Italy),
        new("jakarta", "Jakarta", TourDeckKind.City, ["indonesia"], TileSet.Jakarta),
        new("japan", "Japan", TourDeckKind.Country, ["as"], TileSet.Japan),
        new("jordan", "Jordan", TourDeckKind.Country, ["as"], TileSet.Jordan),
        new("kenya", "Kenya", TourDeckKind.Country, ["af"], TileSet.Kenya),
        new("kochi", "Kochi", TourDeckKind.City, ["southindia"], TileSet.Kochi),
        new("lagos", "Lagos", TourDeckKind.City, ["nigeria"], TileSet.Lagos),
        new("lima", "Lima", TourDeckKind.City, ["peru"], TileSet.Lima),
        new("madagascar", "Madagascar", TourDeckKind.Country, ["af"], TileSet.Madagascar),
        new("maldives", "Maldives", TourDeckKind.Country, ["as"], TileSet.Maldives),
        new("manaus", "Manaus", TourDeckKind.City, ["brazil"], TileSet.Manaus),
        new("marrakech", "Marrakech", TourDeckKind.City, ["morocco"], TileSet.Marrakech),
        new("medellin", "Medellín", TourDeckKind.City, ["colombia"], TileSet.Medellin),
        new("mexico", "Mexico", TourDeckKind.Country, ["na"], TileSet.Mexico),
        new("mombasa", "Mombasa", TourDeckKind.City, ["kenya"], TileSet.Mombasa),
        new("nepal", "Nepal", TourDeckKind.Country, ["as"], TileSet.Nepal),
        new("netherlands", "Netherlands", TourDeckKind.Country, ["eu"], TileSet.Netherlands),
        new("lisbon", "Lisbon", TourDeckKind.City, ["portugal"], TileSet.Lisbon),
        new("mauritius", "Mauritius", TourDeckKind.Country, ["af"], TileSet.Mauritius),
        new("montreal", "Montreal", TourDeckKind.City, ["canada"], TileSet.Montreal),
        new("namibia", "Namibia", TourDeckKind.Country, ["af"], TileSet.Namibia),
        new("oman", "Oman", TourDeckKind.Country, ["as"], TileSet.Oman),
        new("oslo", "Oslo", TourDeckKind.City, ["norway"], TileSet.Oslo),
        new("munich", "Munich", TourDeckKind.City, ["germany"], TileSet.Munich),
        new("newyork", "New York", TourDeckKind.City, ["usa"], TileSet.NewYork),
        new("nice", "Nice", TourDeckKind.City, ["france"], TileSet.Nice),
        new("nigeria", "Nigeria", TourDeckKind.Country, ["af"], TileSet.Nigeria),
        new("norway", "Norway", TourDeckKind.Country, ["eu"], TileSet.Norway),
        new("oaxaca", "Oaxaca", TourDeckKind.City, ["mexico"], TileSet.Oaxaca),
        new("panama", "Panama", TourDeckKind.Country, ["na"], TileSet.Panama),
        new("patagonia", "Puerto Natales", TourDeckKind.City, ["chile"], TileSet.PuertoNatales),
        new("philippines", "Philippines", TourDeckKind.Country, ["as"], TileSet.Philippines),
        new("poland", "Poland", TourDeckKind.Country, ["eu"], TileSet.Poland),
        new("perth", "Perth", TourDeckKind.City, ["australia"], TileSet.Perth),
        new("quito", "Quito", TourDeckKind.City, ["ecuador"], TileSet.Quito),
        new("rio", "Rio de Janeiro", TourDeckKind.City, ["brazil"], TileSet.RioDeJaneiro),
        new("russia", "Russia", TourDeckKind.Country, ["eu"], TileSet.Russia),
        new("rwanda", "Rwanda", TourDeckKind.Country, ["af"], TileSet.Rwanda),
        new("samarkand", "Samarkand", TourDeckKind.City, ["uzbekistan"], TileSet.Samarkand),
        new("samoa", "Samoa", TourDeckKind.Country, ["oc"], TileSet.Samoa),
        new("southafrica", "South Africa", TourDeckKind.Country, ["af"], TileSet.SouthAfrica),
        new("southindia", "South India", TourDeckKind.Country, ["as"], TileSet.SouthIndia),
        new("salvador", "Salvador", TourDeckKind.City, ["brazil"], TileSet.Salvador),
        new("seoul", "Seoul", TourDeckKind.City, ["southkorea"], TileSet.Seoul),
        new("sweden", "Sweden", TourDeckKind.Country, ["eu"], TileSet.Sweden),
        new("tonga", "Tonga", TourDeckKind.Country, ["oc"], TileSet.Tonga),
        new("saopaulo", "São Paulo", TourDeckKind.City, ["brazil"], TileSet.SaoPaulo),
        new("shanghai", "Shanghai", TourDeckKind.City, ["china"], TileSet.Shanghai),
        new("siemreap", "Siem Reap", TourDeckKind.City, ["cambodia"], TileSet.SiemReap),
        new("southkorea", "South Korea", TourDeckKind.Country, ["as"], TileSet.SouthKorea),
        new("srilanka", "Sri Lanka", TourDeckKind.Country, ["as"], TileSet.SriLanka),
        new("switzerland", "Switzerland", TourDeckKind.Country, ["eu"], TileSet.Switzerland),
        new("taiwan", "Taiwan", TourDeckKind.Country, ["as"], TileSet.Taiwan),
        new("tanzania", "Tanzania", TourDeckKind.Country, ["af"], TileSet.Tanzania),
        new("thailand", "Thailand", TourDeckKind.Country, ["as"], TileSet.Thailand),
        new("tunisia", "Tunisia", TourDeckKind.Country, ["af"], TileSet.Tunisia),
        new("uae", "United Arab Emirates", TourDeckKind.Country, ["as"], TileSet.UnitedArabEmirates),
        new("usa", "USA", TourDeckKind.Country, ["na"], TileSet.USA),
        new("ushuaia", "Ushuaia", TourDeckKind.City, ["argentina"], TileSet.Ushuaia),
        new("uzbekistan", "Uzbekistan", TourDeckKind.Country, ["as"], TileSet.Uzbekistan),
        new("vancouver", "Vancouver", TourDeckKind.City, ["canada"], TileSet.Vancouver),
        new("vanuatu", "Vanuatu", TourDeckKind.Country, ["oc"], TileSet.Vanuatu),
        new("tunis", "Tunis", TourDeckKind.City, ["tunisia"], TileSet.Tunis),
        new("uk", "United Kingdom", TourDeckKind.Country, ["eu"], TileSet.UnitedKingdom),
        new("uruguay", "Uruguay", TourDeckKind.Country, ["sa"], TileSet.Uruguay),
        new("venice", "Venice", TourDeckKind.City, ["italy"], TileSet.Venice),
        new("victoriafalls", "Victoria Falls", TourDeckKind.City, ["zimbabwe"], TileSet.VictoriaFalls),
        new("vienna", "Vienna", TourDeckKind.City, ["austria"], TileSet.Vienna),
        new("vladivostok", "Vladivostok", TourDeckKind.City, ["russia"], TileSet.Vladivostok),
        new("wellington", "Wellington", TourDeckKind.City, ["newzealand"], TileSet.Wellington),
        new("xian", "Xi'an", TourDeckKind.City, ["china"], TileSet.Xian),
        new("yogyakarta", "Yogyakarta", TourDeckKind.City, ["indonesia"], TileSet.Yogyakarta),
        new("zanzibar", "Zanzibar City", TourDeckKind.City, ["tanzania"], TileSet.ZanzibarCity),
        new("zimbabwe", "Zimbabwe", TourDeckKind.Country, ["af"], TileSet.Zimbabwe),
        new("washingtondc", "Washington, D.C.", TourDeckKind.City, ["usa"], TileSet.WashingtonDC),
        new("montevideo", "Montevideo", TourDeckKind.City, ["uruguay"], TileSet.Montevideo),
        new("panamacity", "Panama City", TourDeckKind.City, ["panama"], TileSet.PanamaCity),
        new("portugal", "Portugal", TourDeckKind.Country, ["eu"], TileSet.Portugal),
        new("queenstown", "Queenstown", TourDeckKind.City, ["newzealand"], TileSet.Queenstown),
        new("senegal", "Senegal", TourDeckKind.Country, ["af"], TileSet.Senegal),
        new("windhoek", "Windhoek", TourDeckKind.City, ["namibia"], TileSet.Windhoek),
        new("alicesprings", "Alice Springs", TourDeckKind.City, ["australia"], TileSet.AliceSprings),
        new("barcelona", "Barcelona", TourDeckKind.City, ["spain"], TileSet.Barcelona),
        new("brisbane", "Brisbane", TourDeckKind.City, ["australia"], TileSet.Brisbane),
        new("budapest", "Budapest", TourDeckKind.City, ["hungary"], TileSet.Budapest),
        new("buenosaires", "Buenos Aires", TourDeckKind.City, ["argentina"], TileSet.BuenosAires),
        new("cameroon", "Cameroon", TourDeckKind.Country, ["af"], TileSet.Cameroon),
        new("cartagena", "Cartagena", TourDeckKind.City, ["colombia"], TileSet.Cartagena),
        new("chengdu", "Chengdu", TourDeckKind.City, ["china"], TileSet.Chengdu),
        new("copenhagen", "Copenhagen", TourDeckKind.City, ["denmark"], TileSet.Copenhagen),
        new("dakar", "Dakar", TourDeckKind.City, ["senegal"], TileSet.Dakar),
        new("delhi", "Delhi", TourDeckKind.City, ["northindia"], TileSet.Delhi),
        new("denmark", "Denmark", TourDeckKind.Country, ["eu"], TileSet.Denmark),
        new("edinburgh", "Edinburgh", TourDeckKind.City, ["uk"], TileSet.Edinburgh),
        new("fes", "Fes", TourDeckKind.City, ["morocco"], TileSet.Fes),
        new("florence", "Florence", TourDeckKind.City, ["italy"], TileSet.Florence),
        new("hanoi", "Hanoi", TourDeckKind.City, ["vietnam"], TileSet.Hanoi),
        new("havana", "Havana", TourDeckKind.City, ["cuba"], TileSet.Havana),
        new("hiroshima", "Hiroshima", TourDeckKind.City, ["japan"], TileSet.Hiroshima),
        new("hochiminh", "Ho Chi Minh City", TourDeckKind.City, ["vietnam"], TileSet.HoChiMinhCity),
        new("honolulu", "Honolulu", TourDeckKind.City, ["usa"], TileSet.Honolulu),
        new("hungary", "Hungary", TourDeckKind.Country, ["eu"], TileSet.Hungary),
        new("jaipur", "Jaipur", TourDeckKind.City, ["northindia"], TileSet.Jaipur),
        new("johannesburg", "Johannesburg", TourDeckKind.City, ["southafrica"], TileSet.Johannesburg),
        new("kigali", "Kigali", TourDeckKind.City, ["rwanda"], TileSet.Kigali),
        new("krakow", "Kraków", TourDeckKind.City, ["poland"], TileSet.Krakow),
        new("kualalumpur", "Kuala Lumpur", TourDeckKind.City, ["malaysia"], TileSet.KualaLumpur),
        new("kyoto", "Kyoto", TourDeckKind.City, ["japan"], TileSet.Kyoto),
        new("lapaz", "La Paz", TourDeckKind.City, ["bolivia"], TileSet.LaPaz),
        new("london", "London", TourDeckKind.City, ["uk"], TileSet.London),
        new("luxor", "Luxor", TourDeckKind.City, ["egypt"], TileSet.Luxor),
        new("madrid", "Madrid", TourDeckKind.City, ["spain"], TileSet.Madrid),
        new("manila", "Manila", TourDeckKind.City, ["philippines"], TileSet.Manila),
        new("melbourne", "Melbourne", TourDeckKind.City, ["australia"], TileSet.Melbourne),
        new("mongolia", "Mongolia", TourDeckKind.Country, ["as"], TileSet.Mongolia),
        new("moscow", "Moscow", TourDeckKind.City, ["russia"], TileSet.Moscow),
        new("mumbai", "Mumbai", TourDeckKind.City, ["southindia"], TileSet.Mumbai),
        new("neworleans", "New Orleans", TourDeckKind.City, ["usa"], TileSet.NewOrleans),
        new("papuanewguinea", "Papua New Guinea", TourDeckKind.Country, ["oc"], TileSet.PapuaNewGuinea),
        new("paris", "Paris", TourDeckKind.City, ["france"], TileSet.Paris),
        new("prague", "Prague", TourDeckKind.City, ["czechia"], TileSet.Prague),
        new("sanfrancisco", "San Francisco", TourDeckKind.City, ["usa"], TileSet.SanFrancisco),
        new("santiago", "Santiago", TourDeckKind.City, ["chile"], TileSet.Santiago),
        new("seville", "Seville", TourDeckKind.City, ["spain"], TileSet.Seville),
        new("singapore", "Singapore", TourDeckKind.City, ["as"], TileSet.Singapore),
        new("stockholm", "Stockholm", TourDeckKind.City, ["sweden"], TileSet.Stockholm),
        new("stpetersburg", "St Petersburg", TourDeckKind.City, ["russia"], TileSet.StPetersburg),
        new("taipei", "Taipei", TourDeckKind.City, ["taiwan"], TileSet.Taipei),
        new("tbilisi", "Tbilisi", TourDeckKind.City, ["georgia"], TileSet.Tbilisi),
        new("toronto", "Toronto", TourDeckKind.City, ["canada"], TileSet.Toronto),
        new("uganda", "Uganda", TourDeckKind.Country, ["af"], TileSet.Uganda),
        new("ulaanbaatar", "Ulaanbaatar", TourDeckKind.City, ["mongolia"], TileSet.Ulaanbaatar),
        new("varanasi", "Varanasi", TourDeckKind.City, ["northindia"], TileSet.Varanasi),
        // planned: the full fix, filling the map, covering the world
        // planned: trails (opened by one deck) and journeys (a win on every city on the route)
        new("incatrail", "Inca Trail", TourDeckKind.Trail, ["cusco"], TileSet.IncaTrail),
        new("wtrek", "W Trek", TourDeckKind.Trail, ["patagonia"], TileSet.WTrek),
        new("appalachian", "Appalachian Trail", TourDeckKind.Trail, ["newyork"], TileSet.AppalachianTrail),
        new("pct", "Pacific Crest Trail", TourDeckKind.Trail, ["losangeles"], TileSet.PacificCrestTrail),
        new("cdt", "Continental Divide Trail", TourDeckKind.Trail, ["usa"], TileSet.ContinentalDivideTrail),
        new("rimtorim", "Grand Canyon Rim to Rim", TourDeckKind.Trail, ["losangeles"], TileSet.RimToRim),
        new("camino", "Camino de Santiago", TourDeckKind.Trail, ["spain"], TileSet.Camino),
        new("tmb", "Tour du Mont Blanc", TourDeckKind.Trail, ["chamonix"], TileSet.TourDuMontBlanc),
        new("laugavegur", "Laugavegur", TourDeckKind.Trail, ["iceland"], TileSet.Laugavegur),
        new("kilimanjaro", "Kilimanjaro (Machame)", TourDeckKind.Trail, ["tanzania"], TileSet.Kilimanjaro),
        new("everest", "Everest Base Camp", TourDeckKind.Trail, ["kathmandu"], TileSet.EverestBaseCamp),
        new("kumanokodo", "Kumano Kodo", TourDeckKind.Trail, ["kyoto"], TileSet.KumanoKodo),
        new("milford", "Milford Track", TourDeckKind.Trail, ["queenstown"], TileSet.MilfordTrack),
        new("overland", "Overland Track", TourDeckKind.Trail, ["melbourne"], TileSet.OverlandTrack),
        new("silkroad", "Silk Road", TourDeckKind.Journey, ["istanbul", "samarkand", "xian"], TileSet.SilkRoad),
        new("transsiberian", "Trans-Siberian", TourDeckKind.Journey, ["moscow", "irkutsk", "ulaanbaatar", "beijing"], TileSet.TransSiberian),
        new("orientexpress", "Orient Express", TourDeckKind.Journey, ["paris", "venice", "vienna", "istanbul"], TileSet.OrientExpress),
        new("grandtoureu", "Grand Tour of Europe", TourDeckKind.Journey, ["london", "paris", "rome", "athens"], TileSet.GrandTourOfEurope),
        new("capetocairo", "Cape to Cairo", TourDeckKind.Journey, ["capetown", "victoriafalls", "nairobi", "cairo"], TileSet.CapeToCairo),
        new("spiceroute", "Spice Route", TourDeckKind.Journey, ["zanzibar", "kochi", "kualalumpur"], TileSet.SpiceRoute),
        new("andes", "Spine of the Andes", TourDeckKind.Journey, ["quito", "cusco", "lapaz", "patagonia"], TileSet.SpineOfTheAndes),
        new("panamerican", "Pan-American Highway", TourDeckKind.Journey, ["anchorage", "mexicocity", "panamacity", "ushuaia"], TileSet.PanAmerican),
        new("route66", "Route 66", TourDeckKind.Journey, ["chicago", "losangeles"], TileSet.Route66),
        new("westernparks", "Western National Parks", TourDeckKind.Journey, ["sanfrancisco", "losangeles", "rimtorim"], TileSet.WesternParks),
        new("reunification", "Reunification Express", TourDeckKind.Journey, ["hanoi", "hoian", "hochiminh"], TileSet.Reunification),
        new("goldentriangle", "Golden Triangle and the Ganges", TourDeckKind.Journey, ["delhi", "agra", "jaipur", "varanasi"], TileSet.GoldenTriangle),
        new("eastcoast", "East Coast Australia", TourDeckKind.Journey, ["sydney", "brisbane", "cairns"], TileSet.EastCoastAustralia),
        new("pacifichop", "Pacific Hop", TourDeckKind.Journey, ["sydney", "fiji", "samoa", "honolulu"], TileSet.PacificHop)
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
