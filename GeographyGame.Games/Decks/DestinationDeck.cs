namespace GeographyGame.Games.Decks;

/// <summary>
/// A playable destination deck (design/half-day-rules.md): the trip length, the three itinerary templates and which
/// places are full days or fit only a morning or an afternoon. The generated <c>*Deck</c> classes hold the data;
/// this wraps one of them so the game can treat every destination the same way.
/// </summary>
/// <param name="Country">ISO 3166 alpha-3 code of the country the destination is in, for framing the map.</param>
public sealed record DestinationDeck(
    TileSet TileSet,
    string Title,
    string Country,
    int TripDays,
    IReadOnlyList<int[]> Templates,
    IReadOnlyList<Tile> DistinctTiles,
    IReadOnlySet<string> FullDayCodes,
    IReadOnlySet<string> AmOnlyCodes,
    IReadOnlySet<string> PmOnlyCodes)
{
    /// <summary>Full days in every template; the templates differ only in where they fall.</summary>
    public int FullDays => Templates[0].Length;

    /// <summary>Slots in a route: one per full day, two (AM and PM) per split day. The same for every template.</summary>
    public int RouteLength => FullDays + 2 * (TripDays - FullDays);

    public bool IsFullDay(Tile tile) => FullDayCodes.Contains(tile.ISO);

    /// <summary>Full tiles go in full days; half tiles go in AM or PM slots they are not barred from.</summary>
    public bool FitsSlot(Tile tile, DaySlot slot) => slot switch
    {
        DaySlot.Full => IsFullDay(tile),
        DaySlot.Am => !IsFullDay(tile) && !PmOnlyCodes.Contains(tile.ISO),
        DaySlot.Pm => !IsFullDay(tile) && !AmOnlyCodes.Contains(tile.ISO),
        _ => false,
    };

    /// <summary>The route's slots in play order for a template: day 1 AM, day 1 PM, day 2 full, ...</summary>
    public DaySlot[] SlotsFor(int template)
    {
        if (template < 0 || template >= Templates.Count)
        {
            throw new GameRuleException($"Pick template A to {(char)('A' + Templates.Count - 1)}");
        }

        var full = Templates[template];
        return [.. Enumerable.Range(0, TripDays).SelectMany(day => full.Contains(day) ? [DaySlot.Full] : new[] { DaySlot.Am, DaySlot.Pm })];
    }

    /// <summary>Every copy of every place, shuffled.</summary>
    public List<Tile> NewDeck() => [.. DistinctTiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}

/// <summary>The destination decks the game can be played with, by <see cref="TileSet"/>.</summary>
public static class DestinationDecks
{
    public static IReadOnlyList<DestinationDeck> All { get; } =
    [
        new(TileSet.Peru, "Peru", "PER", PeruDeck.TripDays, PeruDeck.Templates, PeruDeck.DistinctTiles, PeruDeck.FullDayCodes, PeruDeck.AmOnlyCodes, PeruDeck.PmOnlyCodes),
        new(TileSet.Spain, "Spain", "ESP", SpainDeck.TripDays, SpainDeck.Templates, SpainDeck.DistinctTiles, SpainDeck.FullDayCodes, SpainDeck.AmOnlyCodes, SpainDeck.PmOnlyCodes),
        new(TileSet.Indonesia, "Indonesia", "IDN", IndonesiaDeck.TripDays, IndonesiaDeck.Templates, IndonesiaDeck.DistinctTiles, IndonesiaDeck.FullDayCodes, IndonesiaDeck.AmOnlyCodes, IndonesiaDeck.PmOnlyCodes),
        new(TileSet.LosAngeles, "Los Angeles", "USA", LosAngelesDeck.TripDays, LosAngelesDeck.Templates, LosAngelesDeck.DistinctTiles, LosAngelesDeck.FullDayCodes, LosAngelesDeck.AmOnlyCodes, LosAngelesDeck.PmOnlyCodes),
        new(TileSet.Cusco, "Cusco", "PER", CuscoDeck.TripDays, CuscoDeck.Templates, CuscoDeck.DistinctTiles, CuscoDeck.FullDayCodes, CuscoDeck.AmOnlyCodes, CuscoDeck.PmOnlyCodes),
        new(TileSet.Tokyo, "Tokyo", "JPN", TokyoDeck.TripDays, TokyoDeck.Templates, TokyoDeck.DistinctTiles, TokyoDeck.FullDayCodes, TokyoDeck.AmOnlyCodes, TokyoDeck.PmOnlyCodes),
        new(TileSet.Berlin, "Berlin", "DEU", BerlinDeck.TripDays, BerlinDeck.Templates, BerlinDeck.DistinctTiles, BerlinDeck.FullDayCodes, BerlinDeck.AmOnlyCodes, BerlinDeck.PmOnlyCodes),
        new(TileSet.Nairobi, "Nairobi", "KEN", NairobiDeck.TripDays, NairobiDeck.Templates, NairobiDeck.DistinctTiles, NairobiDeck.FullDayCodes, NairobiDeck.AmOnlyCodes, NairobiDeck.PmOnlyCodes),
        new(TileSet.NewZealand, "New Zealand", "NZL", NewZealandDeck.TripDays, NewZealandDeck.Templates, NewZealandDeck.DistinctTiles, NewZealandDeck.FullDayCodes, NewZealandDeck.AmOnlyCodes, NewZealandDeck.PmOnlyCodes),
        new(TileSet.Morocco, "Morocco", "MAR", MoroccoDeck.TripDays, MoroccoDeck.Templates, MoroccoDeck.DistinctTiles, MoroccoDeck.FullDayCodes, MoroccoDeck.AmOnlyCodes, MoroccoDeck.PmOnlyCodes),
        new(TileSet.NorthIndia, "North India", "IND", NorthIndiaDeck.TripDays, NorthIndiaDeck.Templates, NorthIndiaDeck.DistinctTiles, NorthIndiaDeck.FullDayCodes, NorthIndiaDeck.AmOnlyCodes, NorthIndiaDeck.PmOnlyCodes),
        new(TileSet.Iceland, "Iceland", "ISL", IcelandDeck.TripDays, IcelandDeck.Templates, IcelandDeck.DistinctTiles, IcelandDeck.FullDayCodes, IcelandDeck.AmOnlyCodes, IcelandDeck.PmOnlyCodes),
        new(TileSet.Vietnam, "Vietnam", "VNM", VietnamDeck.TripDays, VietnamDeck.Templates, VietnamDeck.DistinctTiles, VietnamDeck.FullDayCodes, VietnamDeck.AmOnlyCodes, VietnamDeck.PmOnlyCodes),
        new(TileSet.Istanbul, "Istanbul", "TUR", IstanbulDeck.TripDays, IstanbulDeck.Templates, IstanbulDeck.DistinctTiles, IstanbulDeck.FullDayCodes, IstanbulDeck.AmOnlyCodes, IstanbulDeck.PmOnlyCodes),
        new(TileSet.Cairo, "Cairo", "EGY", CairoDeck.TripDays, CairoDeck.Templates, CairoDeck.DistinctTiles, CairoDeck.FullDayCodes, CairoDeck.AmOnlyCodes, CairoDeck.PmOnlyCodes),
        new(TileSet.Rome, "Rome", "ITA", RomeDeck.TripDays, RomeDeck.Templates, RomeDeck.DistinctTiles, RomeDeck.FullDayCodes, RomeDeck.AmOnlyCodes, RomeDeck.PmOnlyCodes),
        new(TileSet.Sydney, "Sydney", "AUS", SydneyDeck.TripDays, SydneyDeck.Templates, SydneyDeck.DistinctTiles, SydneyDeck.FullDayCodes, SydneyDeck.AmOnlyCodes, SydneyDeck.PmOnlyCodes),
        new(TileSet.MexicoCity, "Mexico City", "MEX", MexicoCityDeck.TripDays, MexicoCityDeck.Templates, MexicoCityDeck.DistinctTiles, MexicoCityDeck.FullDayCodes, MexicoCityDeck.AmOnlyCodes, MexicoCityDeck.PmOnlyCodes),
        new(TileSet.CapeTown, "Cape Town", "ZAF", CapeTownDeck.TripDays, CapeTownDeck.Templates, CapeTownDeck.DistinctTiles, CapeTownDeck.FullDayCodes, CapeTownDeck.AmOnlyCodes, CapeTownDeck.PmOnlyCodes),
        new(TileSet.AbuDhabi, "Abu Dhabi", "ARE", AbudhabiDeck.TripDays, AbudhabiDeck.Templates, AbudhabiDeck.DistinctTiles, AbudhabiDeck.FullDayCodes, AbudhabiDeck.AmOnlyCodes, AbudhabiDeck.PmOnlyCodes),
        new(TileSet.Accra, "Accra", "GHA", AccraDeck.TripDays, AccraDeck.Templates, AccraDeck.DistinctTiles, AccraDeck.FullDayCodes, AccraDeck.AmOnlyCodes, AccraDeck.PmOnlyCodes),
        new(TileSet.AddisAbaba, "Addis Ababa", "ETH", AddisababaDeck.TripDays, AddisababaDeck.Templates, AddisababaDeck.DistinctTiles, AddisababaDeck.FullDayCodes, AddisababaDeck.AmOnlyCodes, AddisababaDeck.PmOnlyCodes),
        new(TileSet.Agra, "Agra", "IND", AgraDeck.TripDays, AgraDeck.Templates, AgraDeck.DistinctTiles, AgraDeck.FullDayCodes, AgraDeck.AmOnlyCodes, AgraDeck.PmOnlyCodes),
        new(TileSet.Almaty, "Almaty", "KAZ", AlmatyDeck.TripDays, AlmatyDeck.Templates, AlmatyDeck.DistinctTiles, AlmatyDeck.FullDayCodes, AlmatyDeck.AmOnlyCodes, AlmatyDeck.PmOnlyCodes),
        new(TileSet.Amsterdam, "Amsterdam", "NLD", AmsterdamDeck.TripDays, AmsterdamDeck.Templates, AmsterdamDeck.DistinctTiles, AmsterdamDeck.FullDayCodes, AmsterdamDeck.AmOnlyCodes, AmsterdamDeck.PmOnlyCodes),
        new(TileSet.Anchorage, "Anchorage", "USA", AnchorageDeck.TripDays, AnchorageDeck.Templates, AnchorageDeck.DistinctTiles, AnchorageDeck.FullDayCodes, AnchorageDeck.AmOnlyCodes, AnchorageDeck.PmOnlyCodes),
        new(TileSet.Argentina, "Argentina", "ARG", ArgentinaDeck.TripDays, ArgentinaDeck.Templates, ArgentinaDeck.DistinctTiles, ArgentinaDeck.FullDayCodes, ArgentinaDeck.AmOnlyCodes, ArgentinaDeck.PmOnlyCodes),
        new(TileSet.Australia, "Australia", "AUS", AustraliaDeck.TripDays, AustraliaDeck.Templates, AustraliaDeck.DistinctTiles, AustraliaDeck.FullDayCodes, AustraliaDeck.AmOnlyCodes, AustraliaDeck.PmOnlyCodes),
        new(TileSet.Austria, "Austria", "AUT", AustriaDeck.TripDays, AustriaDeck.Templates, AustriaDeck.DistinctTiles, AustriaDeck.FullDayCodes, AustriaDeck.AmOnlyCodes, AustriaDeck.PmOnlyCodes),
        new(TileSet.Cancun, "Cancún", "MEX", CancunDeck.TripDays, CancunDeck.Templates, CancunDeck.DistinctTiles, CancunDeck.FullDayCodes, CancunDeck.AmOnlyCodes, CancunDeck.PmOnlyCodes),
        new(TileSet.Colombia, "Colombia", "COL", ColombiaDeck.TripDays, ColombiaDeck.Templates, ColombiaDeck.DistinctTiles, ColombiaDeck.FullDayCodes, ColombiaDeck.AmOnlyCodes, ColombiaDeck.PmOnlyCodes),
        new(TileSet.Fiji, "Fiji", "FJI", FijiDeck.TripDays, FijiDeck.Templates, FijiDeck.DistinctTiles, FijiDeck.FullDayCodes, FijiDeck.AmOnlyCodes, FijiDeck.PmOnlyCodes),
        new(TileSet.France, "France", "FRA", FranceDeck.TripDays, FranceDeck.Templates, FranceDeck.DistinctTiles, FranceDeck.FullDayCodes, FranceDeck.AmOnlyCodes, FranceDeck.PmOnlyCodes),
        new(TileSet.Germany, "Germany", "DEU", GermanyDeck.TripDays, GermanyDeck.Templates, GermanyDeck.DistinctTiles, GermanyDeck.FullDayCodes, GermanyDeck.AmOnlyCodes, GermanyDeck.PmOnlyCodes),
        new(TileSet.Kathmandu, "Kathmandu", "NPL", KathmanduDeck.TripDays, KathmanduDeck.Templates, KathmanduDeck.DistinctTiles, KathmanduDeck.FullDayCodes, KathmanduDeck.AmOnlyCodes, KathmanduDeck.PmOnlyCodes),
        new(TileSet.Kazakhstan, "Kazakhstan", "KAZ", KazakhstanDeck.TripDays, KazakhstanDeck.Templates, KazakhstanDeck.DistinctTiles, KazakhstanDeck.FullDayCodes, KazakhstanDeck.AmOnlyCodes, KazakhstanDeck.PmOnlyCodes),
        new(TileSet.Malaysia, "Malaysia", "MYS", MalaysiaDeck.TripDays, MalaysiaDeck.Templates, MalaysiaDeck.DistinctTiles, MalaysiaDeck.FullDayCodes, MalaysiaDeck.AmOnlyCodes, MalaysiaDeck.PmOnlyCodes),
        new(TileSet.Mendoza, "Mendoza", "ARG", MendozaDeck.TripDays, MendozaDeck.Templates, MendozaDeck.DistinctTiles, MendozaDeck.FullDayCodes, MendozaDeck.AmOnlyCodes, MendozaDeck.PmOnlyCodes),
        new(TileSet.Athens, "Athens", "GRC", AthensDeck.TripDays, AthensDeck.Templates, AthensDeck.DistinctTiles, AthensDeck.FullDayCodes, AthensDeck.AmOnlyCodes, AthensDeck.PmOnlyCodes),
        new(TileSet.Auckland, "Auckland", "NZL", AucklandDeck.TripDays, AucklandDeck.Templates, AucklandDeck.DistinctTiles, AucklandDeck.FullDayCodes, AucklandDeck.AmOnlyCodes, AucklandDeck.PmOnlyCodes),
        new(TileSet.Bahamas, "Bahamas", "BHS", BahamasDeck.TripDays, BahamasDeck.Templates, BahamasDeck.DistinctTiles, BahamasDeck.FullDayCodes, BahamasDeck.AmOnlyCodes, BahamasDeck.PmOnlyCodes),
        new(TileSet.Banff, "Banff", "CAN", BanffDeck.TripDays, BanffDeck.Templates, BanffDeck.DistinctTiles, BanffDeck.FullDayCodes, BanffDeck.AmOnlyCodes, BanffDeck.PmOnlyCodes),
        new(TileSet.Bangkok, "Bangkok", "THA", BangkokDeck.TripDays, BangkokDeck.Templates, BangkokDeck.DistinctTiles, BangkokDeck.FullDayCodes, BangkokDeck.AmOnlyCodes, BangkokDeck.PmOnlyCodes),
        new(TileSet.Beijing, "Beijing", "CHN", BeijingDeck.TripDays, BeijingDeck.Templates, BeijingDeck.DistinctTiles, BeijingDeck.FullDayCodes, BeijingDeck.AmOnlyCodes, BeijingDeck.PmOnlyCodes),
        new(TileSet.Bolivia, "Bolivia", "BOL", BoliviaDeck.TripDays, BoliviaDeck.Templates, BoliviaDeck.DistinctTiles, BoliviaDeck.FullDayCodes, BoliviaDeck.AmOnlyCodes, BoliviaDeck.PmOnlyCodes),
        new(TileSet.Botswana, "Botswana", "BWA", BotswanaDeck.TripDays, BotswanaDeck.Templates, BotswanaDeck.DistinctTiles, BotswanaDeck.FullDayCodes, BotswanaDeck.AmOnlyCodes, BotswanaDeck.PmOnlyCodes),
        new(TileSet.Brazil, "Brazil", "BRA", BrazilDeck.TripDays, BrazilDeck.Templates, BrazilDeck.DistinctTiles, BrazilDeck.FullDayCodes, BrazilDeck.AmOnlyCodes, BrazilDeck.PmOnlyCodes),
        new(TileSet.Busan, "Busan", "KOR", BusanDeck.TripDays, BusanDeck.Templates, BusanDeck.DistinctTiles, BusanDeck.FullDayCodes, BusanDeck.AmOnlyCodes, BusanDeck.PmOnlyCodes),
        new(TileSet.Cairns, "Cairns", "AUS", CairnsDeck.TripDays, CairnsDeck.Templates, CairnsDeck.DistinctTiles, CairnsDeck.FullDayCodes, CairnsDeck.AmOnlyCodes, CairnsDeck.PmOnlyCodes),
        new(TileSet.Cambodia, "Cambodia", "KHM", CambodiaDeck.TripDays, CambodiaDeck.Templates, CambodiaDeck.DistinctTiles, CambodiaDeck.FullDayCodes, CambodiaDeck.AmOnlyCodes, CambodiaDeck.PmOnlyCodes),
        new(TileSet.Canada, "Canada", "CAN", CanadaDeck.TripDays, CanadaDeck.Templates, CanadaDeck.DistinctTiles, CanadaDeck.FullDayCodes, CanadaDeck.AmOnlyCodes, CanadaDeck.PmOnlyCodes),
        new(TileSet.Chamonix, "Chamonix", "FRA", ChamonixDeck.TripDays, ChamonixDeck.Templates, ChamonixDeck.DistinctTiles, ChamonixDeck.FullDayCodes, ChamonixDeck.AmOnlyCodes, ChamonixDeck.PmOnlyCodes),
        new(TileSet.ChiangMai, "Chiang Mai", "THA", ChiangmaiDeck.TripDays, ChiangmaiDeck.Templates, ChiangmaiDeck.DistinctTiles, ChiangmaiDeck.FullDayCodes, ChiangmaiDeck.AmOnlyCodes, ChiangmaiDeck.PmOnlyCodes),
        new(TileSet.Chicago, "Chicago", "USA", ChicagoDeck.TripDays, ChicagoDeck.Templates, ChicagoDeck.DistinctTiles, ChicagoDeck.FullDayCodes, ChicagoDeck.AmOnlyCodes, ChicagoDeck.PmOnlyCodes),
        new(TileSet.Chile, "Chile", "CHL", ChileDeck.TripDays, ChileDeck.Templates, ChileDeck.DistinctTiles, ChileDeck.FullDayCodes, ChileDeck.AmOnlyCodes, ChileDeck.PmOnlyCodes),
        new(TileSet.China, "China", "CHN", ChinaDeck.TripDays, ChinaDeck.Templates, ChinaDeck.DistinctTiles, ChinaDeck.FullDayCodes, ChinaDeck.AmOnlyCodes, ChinaDeck.PmOnlyCodes),
        new(TileSet.CostaRica, "Costa Rica", "CRI", CostaricaDeck.TripDays, CostaricaDeck.Templates, CostaricaDeck.DistinctTiles, CostaricaDeck.FullDayCodes, CostaricaDeck.AmOnlyCodes, CostaricaDeck.PmOnlyCodes),
        new(TileSet.Croatia, "Croatia", "HRV", CroatiaDeck.TripDays, CroatiaDeck.Templates, CroatiaDeck.DistinctTiles, CroatiaDeck.FullDayCodes, CroatiaDeck.AmOnlyCodes, CroatiaDeck.PmOnlyCodes),
        new(TileSet.Cuba, "Cuba", "CUB", CubaDeck.TripDays, CubaDeck.Templates, CubaDeck.DistinctTiles, CubaDeck.FullDayCodes, CubaDeck.AmOnlyCodes, CubaDeck.PmOnlyCodes),
        new(TileSet.Czechia, "Czechia", "CZE", CzechiaDeck.TripDays, CzechiaDeck.Templates, CzechiaDeck.DistinctTiles, CzechiaDeck.FullDayCodes, CzechiaDeck.AmOnlyCodes, CzechiaDeck.PmOnlyCodes),
        new(TileSet.Darwin, "Darwin", "AUS", DarwinDeck.TripDays, DarwinDeck.Templates, DarwinDeck.DistinctTiles, DarwinDeck.FullDayCodes, DarwinDeck.AmOnlyCodes, DarwinDeck.PmOnlyCodes),
        new(TileSet.Dubai, "Dubai", "ARE", DubaiDeck.TripDays, DubaiDeck.Templates, DubaiDeck.DistinctTiles, DubaiDeck.FullDayCodes, DubaiDeck.AmOnlyCodes, DubaiDeck.PmOnlyCodes),
        new(TileSet.Dublin, "Dublin", "IRL", DublinDeck.TripDays, DublinDeck.Templates, DublinDeck.DistinctTiles, DublinDeck.FullDayCodes, DublinDeck.AmOnlyCodes, DublinDeck.PmOnlyCodes),
        new(TileSet.Dubrovnik, "Dubrovnik", "HRV", DubrovnikDeck.TripDays, DubrovnikDeck.Templates, DubrovnikDeck.DistinctTiles, DubrovnikDeck.FullDayCodes, DubrovnikDeck.AmOnlyCodes, DubrovnikDeck.PmOnlyCodes),
        new(TileSet.Ecuador, "Ecuador", "ECU", EcuadorDeck.TripDays, EcuadorDeck.Templates, EcuadorDeck.DistinctTiles, EcuadorDeck.FullDayCodes, EcuadorDeck.AmOnlyCodes, EcuadorDeck.PmOnlyCodes),
        new(TileSet.Egypt, "Egypt", "EGY", EgyptDeck.TripDays, EgyptDeck.Templates, EgyptDeck.DistinctTiles, EgyptDeck.FullDayCodes, EgyptDeck.AmOnlyCodes, EgyptDeck.PmOnlyCodes),
        new(TileSet.Ethiopia, "Ethiopia", "ETH", EthiopiaDeck.TripDays, EthiopiaDeck.Templates, EthiopiaDeck.DistinctTiles, EthiopiaDeck.FullDayCodes, EthiopiaDeck.AmOnlyCodes, EthiopiaDeck.PmOnlyCodes),
        new(TileSet.Finland, "Finland", "FIN", FinlandDeck.TripDays, FinlandDeck.Templates, FinlandDeck.DistinctTiles, FinlandDeck.FullDayCodes, FinlandDeck.AmOnlyCodes, FinlandDeck.PmOnlyCodes),
        new(TileSet.Georgia, "Georgia", "GEO", GeorgiaDeck.TripDays, GeorgiaDeck.Templates, GeorgiaDeck.DistinctTiles, GeorgiaDeck.FullDayCodes, GeorgiaDeck.AmOnlyCodes, GeorgiaDeck.PmOnlyCodes),
        new(TileSet.Ghana, "Ghana", "GHA", GhanaDeck.TripDays, GhanaDeck.Templates, GhanaDeck.DistinctTiles, GhanaDeck.FullDayCodes, GhanaDeck.AmOnlyCodes, GhanaDeck.PmOnlyCodes),
        new(TileSet.Guatemala, "Guatemala", "GTM", GuatemalaDeck.TripDays, GuatemalaDeck.Templates, GuatemalaDeck.DistinctTiles, GuatemalaDeck.FullDayCodes, GuatemalaDeck.AmOnlyCodes, GuatemalaDeck.PmOnlyCodes),
        new(TileSet.Greece, "Greece", "GRC", GreeceDeck.TripDays, GreeceDeck.Templates, GreeceDeck.DistinctTiles, GreeceDeck.FullDayCodes, GreeceDeck.AmOnlyCodes, GreeceDeck.PmOnlyCodes),
        new(TileSet.HoiAn, "Hoi An", "VNM", HoianDeck.TripDays, HoianDeck.Templates, HoianDeck.DistinctTiles, HoianDeck.FullDayCodes, HoianDeck.AmOnlyCodes, HoianDeck.PmOnlyCodes),
        new(TileSet.HongKong, "Hong Kong", "CHN", HongkongDeck.TripDays, HongkongDeck.Templates, HongkongDeck.DistinctTiles, HongkongDeck.FullDayCodes, HongkongDeck.AmOnlyCodes, HongkongDeck.PmOnlyCodes),
        new(TileSet.Jamaica, "Jamaica", "JAM", JamaicaDeck.TripDays, JamaicaDeck.Templates, JamaicaDeck.DistinctTiles, JamaicaDeck.FullDayCodes, JamaicaDeck.AmOnlyCodes, JamaicaDeck.PmOnlyCodes),
        new(TileSet.Ireland, "Ireland", "IRL", IrelandDeck.TripDays, IrelandDeck.Templates, IrelandDeck.DistinctTiles, IrelandDeck.FullDayCodes, IrelandDeck.AmOnlyCodes, IrelandDeck.PmOnlyCodes),
        new(TileSet.Irkutsk, "Irkutsk", "RUS", IrkutskDeck.TripDays, IrkutskDeck.Templates, IrkutskDeck.DistinctTiles, IrkutskDeck.FullDayCodes, IrkutskDeck.AmOnlyCodes, IrkutskDeck.PmOnlyCodes),
        new(TileSet.Italy, "Italy", "ITA", ItalyDeck.TripDays, ItalyDeck.Templates, ItalyDeck.DistinctTiles, ItalyDeck.FullDayCodes, ItalyDeck.AmOnlyCodes, ItalyDeck.PmOnlyCodes),
        new(TileSet.Jakarta, "Jakarta", "IDN", JakartaDeck.TripDays, JakartaDeck.Templates, JakartaDeck.DistinctTiles, JakartaDeck.FullDayCodes, JakartaDeck.AmOnlyCodes, JakartaDeck.PmOnlyCodes),
        new(TileSet.Japan, "Japan", "JPN", JapanDeck.TripDays, JapanDeck.Templates, JapanDeck.DistinctTiles, JapanDeck.FullDayCodes, JapanDeck.AmOnlyCodes, JapanDeck.PmOnlyCodes),
        new(TileSet.Jordan, "Jordan", "JOR", JordanDeck.TripDays, JordanDeck.Templates, JordanDeck.DistinctTiles, JordanDeck.FullDayCodes, JordanDeck.AmOnlyCodes, JordanDeck.PmOnlyCodes),
        new(TileSet.Kenya, "Kenya", "KEN", KenyaDeck.TripDays, KenyaDeck.Templates, KenyaDeck.DistinctTiles, KenyaDeck.FullDayCodes, KenyaDeck.AmOnlyCodes, KenyaDeck.PmOnlyCodes),
        new(TileSet.Kochi, "Kochi", "IND", KochiDeck.TripDays, KochiDeck.Templates, KochiDeck.DistinctTiles, KochiDeck.FullDayCodes, KochiDeck.AmOnlyCodes, KochiDeck.PmOnlyCodes),
        new(TileSet.Lagos, "Lagos", "NGA", LagosDeck.TripDays, LagosDeck.Templates, LagosDeck.DistinctTiles, LagosDeck.FullDayCodes, LagosDeck.AmOnlyCodes, LagosDeck.PmOnlyCodes),
        new(TileSet.Lima, "Lima", "PER", LimaDeck.TripDays, LimaDeck.Templates, LimaDeck.DistinctTiles, LimaDeck.FullDayCodes, LimaDeck.AmOnlyCodes, LimaDeck.PmOnlyCodes),
        new(TileSet.Madagascar, "Madagascar", "MDG", MadagascarDeck.TripDays, MadagascarDeck.Templates, MadagascarDeck.DistinctTiles, MadagascarDeck.FullDayCodes, MadagascarDeck.AmOnlyCodes, MadagascarDeck.PmOnlyCodes),
        new(TileSet.Maldives, "Maldives", "MDV", MaldivesDeck.TripDays, MaldivesDeck.Templates, MaldivesDeck.DistinctTiles, MaldivesDeck.FullDayCodes, MaldivesDeck.AmOnlyCodes, MaldivesDeck.PmOnlyCodes),
        new(TileSet.Manaus, "Manaus", "BRA", ManausDeck.TripDays, ManausDeck.Templates, ManausDeck.DistinctTiles, ManausDeck.FullDayCodes, ManausDeck.AmOnlyCodes, ManausDeck.PmOnlyCodes),
        new(TileSet.Marrakech, "Marrakech", "MAR", MarrakechDeck.TripDays, MarrakechDeck.Templates, MarrakechDeck.DistinctTiles, MarrakechDeck.FullDayCodes, MarrakechDeck.AmOnlyCodes, MarrakechDeck.PmOnlyCodes),
        new(TileSet.Medellin, "Medellín", "COL", MedellinDeck.TripDays, MedellinDeck.Templates, MedellinDeck.DistinctTiles, MedellinDeck.FullDayCodes, MedellinDeck.AmOnlyCodes, MedellinDeck.PmOnlyCodes),
        new(TileSet.Mexico, "Mexico", "MEX", MexicoDeck.TripDays, MexicoDeck.Templates, MexicoDeck.DistinctTiles, MexicoDeck.FullDayCodes, MexicoDeck.AmOnlyCodes, MexicoDeck.PmOnlyCodes),
        new(TileSet.Mombasa, "Mombasa", "KEN", MombasaDeck.TripDays, MombasaDeck.Templates, MombasaDeck.DistinctTiles, MombasaDeck.FullDayCodes, MombasaDeck.AmOnlyCodes, MombasaDeck.PmOnlyCodes),
        new(TileSet.Nepal, "Nepal", "NPL", NepalDeck.TripDays, NepalDeck.Templates, NepalDeck.DistinctTiles, NepalDeck.FullDayCodes, NepalDeck.AmOnlyCodes, NepalDeck.PmOnlyCodes),
        new(TileSet.Netherlands, "Netherlands", "NLD", NetherlandsDeck.TripDays, NetherlandsDeck.Templates, NetherlandsDeck.DistinctTiles, NetherlandsDeck.FullDayCodes, NetherlandsDeck.AmOnlyCodes, NetherlandsDeck.PmOnlyCodes),
        new(TileSet.Lisbon, "Lisbon", "PRT", LisbonDeck.TripDays, LisbonDeck.Templates, LisbonDeck.DistinctTiles, LisbonDeck.FullDayCodes, LisbonDeck.AmOnlyCodes, LisbonDeck.PmOnlyCodes),
        new(TileSet.Mauritius, "Mauritius", "MUS", MauritiusDeck.TripDays, MauritiusDeck.Templates, MauritiusDeck.DistinctTiles, MauritiusDeck.FullDayCodes, MauritiusDeck.AmOnlyCodes, MauritiusDeck.PmOnlyCodes),
        new(TileSet.Montreal, "Montreal", "CAN", MontrealDeck.TripDays, MontrealDeck.Templates, MontrealDeck.DistinctTiles, MontrealDeck.FullDayCodes, MontrealDeck.AmOnlyCodes, MontrealDeck.PmOnlyCodes),
        new(TileSet.Namibia, "Namibia", "NAM", NamibiaDeck.TripDays, NamibiaDeck.Templates, NamibiaDeck.DistinctTiles, NamibiaDeck.FullDayCodes, NamibiaDeck.AmOnlyCodes, NamibiaDeck.PmOnlyCodes),
        new(TileSet.Oman, "Oman", "OMN", OmanDeck.TripDays, OmanDeck.Templates, OmanDeck.DistinctTiles, OmanDeck.FullDayCodes, OmanDeck.AmOnlyCodes, OmanDeck.PmOnlyCodes),
        new(TileSet.Oslo, "Oslo", "NOR", OsloDeck.TripDays, OsloDeck.Templates, OsloDeck.DistinctTiles, OsloDeck.FullDayCodes, OsloDeck.AmOnlyCodes, OsloDeck.PmOnlyCodes),
        new(TileSet.Munich, "Munich", "DEU", MunichDeck.TripDays, MunichDeck.Templates, MunichDeck.DistinctTiles, MunichDeck.FullDayCodes, MunichDeck.AmOnlyCodes, MunichDeck.PmOnlyCodes),
        new(TileSet.NewYork, "New York", "USA", NewyorkDeck.TripDays, NewyorkDeck.Templates, NewyorkDeck.DistinctTiles, NewyorkDeck.FullDayCodes, NewyorkDeck.AmOnlyCodes, NewyorkDeck.PmOnlyCodes),
        new(TileSet.Nice, "Nice", "FRA", NiceDeck.TripDays, NiceDeck.Templates, NiceDeck.DistinctTiles, NiceDeck.FullDayCodes, NiceDeck.AmOnlyCodes, NiceDeck.PmOnlyCodes),
        new(TileSet.Nigeria, "Nigeria", "NGA", NigeriaDeck.TripDays, NigeriaDeck.Templates, NigeriaDeck.DistinctTiles, NigeriaDeck.FullDayCodes, NigeriaDeck.AmOnlyCodes, NigeriaDeck.PmOnlyCodes),
        new(TileSet.Norway, "Norway", "NOR", NorwayDeck.TripDays, NorwayDeck.Templates, NorwayDeck.DistinctTiles, NorwayDeck.FullDayCodes, NorwayDeck.AmOnlyCodes, NorwayDeck.PmOnlyCodes),
        new(TileSet.Oaxaca, "Oaxaca", "MEX", OaxacaDeck.TripDays, OaxacaDeck.Templates, OaxacaDeck.DistinctTiles, OaxacaDeck.FullDayCodes, OaxacaDeck.AmOnlyCodes, OaxacaDeck.PmOnlyCodes),
        new(TileSet.Panama, "Panama", "PAN", PanamaDeck.TripDays, PanamaDeck.Templates, PanamaDeck.DistinctTiles, PanamaDeck.FullDayCodes, PanamaDeck.AmOnlyCodes, PanamaDeck.PmOnlyCodes),
        new(TileSet.PuertoNatales, "Puerto Natales", "CHL", PatagoniaDeck.TripDays, PatagoniaDeck.Templates, PatagoniaDeck.DistinctTiles, PatagoniaDeck.FullDayCodes, PatagoniaDeck.AmOnlyCodes, PatagoniaDeck.PmOnlyCodes),
        new(TileSet.Philippines, "Philippines", "PHL", PhilippinesDeck.TripDays, PhilippinesDeck.Templates, PhilippinesDeck.DistinctTiles, PhilippinesDeck.FullDayCodes, PhilippinesDeck.AmOnlyCodes, PhilippinesDeck.PmOnlyCodes),
        new(TileSet.Poland, "Poland", "POL", PolandDeck.TripDays, PolandDeck.Templates, PolandDeck.DistinctTiles, PolandDeck.FullDayCodes, PolandDeck.AmOnlyCodes, PolandDeck.PmOnlyCodes),
        new(TileSet.Perth, "Perth", "AUS", PerthDeck.TripDays, PerthDeck.Templates, PerthDeck.DistinctTiles, PerthDeck.FullDayCodes, PerthDeck.AmOnlyCodes, PerthDeck.PmOnlyCodes),
        new(TileSet.Quito, "Quito", "ECU", QuitoDeck.TripDays, QuitoDeck.Templates, QuitoDeck.DistinctTiles, QuitoDeck.FullDayCodes, QuitoDeck.AmOnlyCodes, QuitoDeck.PmOnlyCodes),
        new(TileSet.RioDeJaneiro, "Rio de Janeiro", "BRA", RioDeck.TripDays, RioDeck.Templates, RioDeck.DistinctTiles, RioDeck.FullDayCodes, RioDeck.AmOnlyCodes, RioDeck.PmOnlyCodes),
        new(TileSet.Russia, "Russia", "RUS", RussiaDeck.TripDays, RussiaDeck.Templates, RussiaDeck.DistinctTiles, RussiaDeck.FullDayCodes, RussiaDeck.AmOnlyCodes, RussiaDeck.PmOnlyCodes),
        new(TileSet.Rwanda, "Rwanda", "RWA", RwandaDeck.TripDays, RwandaDeck.Templates, RwandaDeck.DistinctTiles, RwandaDeck.FullDayCodes, RwandaDeck.AmOnlyCodes, RwandaDeck.PmOnlyCodes),
        new(TileSet.Samarkand, "Samarkand", "UZB", SamarkandDeck.TripDays, SamarkandDeck.Templates, SamarkandDeck.DistinctTiles, SamarkandDeck.FullDayCodes, SamarkandDeck.AmOnlyCodes, SamarkandDeck.PmOnlyCodes),
        new(TileSet.Samoa, "Samoa", "WSM", SamoaDeck.TripDays, SamoaDeck.Templates, SamoaDeck.DistinctTiles, SamoaDeck.FullDayCodes, SamoaDeck.AmOnlyCodes, SamoaDeck.PmOnlyCodes),
        new(TileSet.SouthAfrica, "South Africa", "ZAF", SouthafricaDeck.TripDays, SouthafricaDeck.Templates, SouthafricaDeck.DistinctTiles, SouthafricaDeck.FullDayCodes, SouthafricaDeck.AmOnlyCodes, SouthafricaDeck.PmOnlyCodes),
        new(TileSet.SouthIndia, "South India", "IND", SouthindiaDeck.TripDays, SouthindiaDeck.Templates, SouthindiaDeck.DistinctTiles, SouthindiaDeck.FullDayCodes, SouthindiaDeck.AmOnlyCodes, SouthindiaDeck.PmOnlyCodes),
        new(TileSet.Salvador, "Salvador", "BRA", SalvadorDeck.TripDays, SalvadorDeck.Templates, SalvadorDeck.DistinctTiles, SalvadorDeck.FullDayCodes, SalvadorDeck.AmOnlyCodes, SalvadorDeck.PmOnlyCodes),
        new(TileSet.Seoul, "Seoul", "KOR", SeoulDeck.TripDays, SeoulDeck.Templates, SeoulDeck.DistinctTiles, SeoulDeck.FullDayCodes, SeoulDeck.AmOnlyCodes, SeoulDeck.PmOnlyCodes),
        new(TileSet.Sweden, "Sweden", "SWE", SwedenDeck.TripDays, SwedenDeck.Templates, SwedenDeck.DistinctTiles, SwedenDeck.FullDayCodes, SwedenDeck.AmOnlyCodes, SwedenDeck.PmOnlyCodes),
        new(TileSet.Tonga, "Tonga", "TON", TongaDeck.TripDays, TongaDeck.Templates, TongaDeck.DistinctTiles, TongaDeck.FullDayCodes, TongaDeck.AmOnlyCodes, TongaDeck.PmOnlyCodes),
        new(TileSet.SaoPaulo, "São Paulo", "BRA", SaopauloDeck.TripDays, SaopauloDeck.Templates, SaopauloDeck.DistinctTiles, SaopauloDeck.FullDayCodes, SaopauloDeck.AmOnlyCodes, SaopauloDeck.PmOnlyCodes),
        new(TileSet.Shanghai, "Shanghai", "CHN", ShanghaiDeck.TripDays, ShanghaiDeck.Templates, ShanghaiDeck.DistinctTiles, ShanghaiDeck.FullDayCodes, ShanghaiDeck.AmOnlyCodes, ShanghaiDeck.PmOnlyCodes),
        new(TileSet.SiemReap, "Siem Reap", "KHM", SiemreapDeck.TripDays, SiemreapDeck.Templates, SiemreapDeck.DistinctTiles, SiemreapDeck.FullDayCodes, SiemreapDeck.AmOnlyCodes, SiemreapDeck.PmOnlyCodes),
        new(TileSet.SouthKorea, "South Korea", "KOR", SouthkoreaDeck.TripDays, SouthkoreaDeck.Templates, SouthkoreaDeck.DistinctTiles, SouthkoreaDeck.FullDayCodes, SouthkoreaDeck.AmOnlyCodes, SouthkoreaDeck.PmOnlyCodes),
        new(TileSet.SriLanka, "Sri Lanka", "LKA", SrilankaDeck.TripDays, SrilankaDeck.Templates, SrilankaDeck.DistinctTiles, SrilankaDeck.FullDayCodes, SrilankaDeck.AmOnlyCodes, SrilankaDeck.PmOnlyCodes),
        new(TileSet.Switzerland, "Switzerland", "CHE", SwitzerlandDeck.TripDays, SwitzerlandDeck.Templates, SwitzerlandDeck.DistinctTiles, SwitzerlandDeck.FullDayCodes, SwitzerlandDeck.AmOnlyCodes, SwitzerlandDeck.PmOnlyCodes),
        new(TileSet.Taiwan, "Taiwan", "TWN", TaiwanDeck.TripDays, TaiwanDeck.Templates, TaiwanDeck.DistinctTiles, TaiwanDeck.FullDayCodes, TaiwanDeck.AmOnlyCodes, TaiwanDeck.PmOnlyCodes),
        new(TileSet.Tanzania, "Tanzania", "TZA", TanzaniaDeck.TripDays, TanzaniaDeck.Templates, TanzaniaDeck.DistinctTiles, TanzaniaDeck.FullDayCodes, TanzaniaDeck.AmOnlyCodes, TanzaniaDeck.PmOnlyCodes),
        new(TileSet.Thailand, "Thailand", "THA", ThailandDeck.TripDays, ThailandDeck.Templates, ThailandDeck.DistinctTiles, ThailandDeck.FullDayCodes, ThailandDeck.AmOnlyCodes, ThailandDeck.PmOnlyCodes),
        new(TileSet.Tunisia, "Tunisia", "TUN", TunisiaDeck.TripDays, TunisiaDeck.Templates, TunisiaDeck.DistinctTiles, TunisiaDeck.FullDayCodes, TunisiaDeck.AmOnlyCodes, TunisiaDeck.PmOnlyCodes),
        new(TileSet.UnitedArabEmirates, "United Arab Emirates", "ARE", UaeDeck.TripDays, UaeDeck.Templates, UaeDeck.DistinctTiles, UaeDeck.FullDayCodes, UaeDeck.AmOnlyCodes, UaeDeck.PmOnlyCodes),
        new(TileSet.USA, "USA", "USA", UsaDeck.TripDays, UsaDeck.Templates, UsaDeck.DistinctTiles, UsaDeck.FullDayCodes, UsaDeck.AmOnlyCodes, UsaDeck.PmOnlyCodes),
        new(TileSet.Ushuaia, "Ushuaia", "ARG", UshuaiaDeck.TripDays, UshuaiaDeck.Templates, UshuaiaDeck.DistinctTiles, UshuaiaDeck.FullDayCodes, UshuaiaDeck.AmOnlyCodes, UshuaiaDeck.PmOnlyCodes),
        new(TileSet.Uzbekistan, "Uzbekistan", "UZB", UzbekistanDeck.TripDays, UzbekistanDeck.Templates, UzbekistanDeck.DistinctTiles, UzbekistanDeck.FullDayCodes, UzbekistanDeck.AmOnlyCodes, UzbekistanDeck.PmOnlyCodes),
        new(TileSet.Vancouver, "Vancouver", "CAN", VancouverDeck.TripDays, VancouverDeck.Templates, VancouverDeck.DistinctTiles, VancouverDeck.FullDayCodes, VancouverDeck.AmOnlyCodes, VancouverDeck.PmOnlyCodes),
        new(TileSet.Vanuatu, "Vanuatu", "VUT", VanuatuDeck.TripDays, VanuatuDeck.Templates, VanuatuDeck.DistinctTiles, VanuatuDeck.FullDayCodes, VanuatuDeck.AmOnlyCodes, VanuatuDeck.PmOnlyCodes),
        new(TileSet.Tunis, "Tunis", "TUN", TunisDeck.TripDays, TunisDeck.Templates, TunisDeck.DistinctTiles, TunisDeck.FullDayCodes, TunisDeck.AmOnlyCodes, TunisDeck.PmOnlyCodes),
        new(TileSet.UnitedKingdom, "United Kingdom", "GBR", UkDeck.TripDays, UkDeck.Templates, UkDeck.DistinctTiles, UkDeck.FullDayCodes, UkDeck.AmOnlyCodes, UkDeck.PmOnlyCodes),
        new(TileSet.Uruguay, "Uruguay", "URY", UruguayDeck.TripDays, UruguayDeck.Templates, UruguayDeck.DistinctTiles, UruguayDeck.FullDayCodes, UruguayDeck.AmOnlyCodes, UruguayDeck.PmOnlyCodes),
        new(TileSet.Venice, "Venice", "ITA", VeniceDeck.TripDays, VeniceDeck.Templates, VeniceDeck.DistinctTiles, VeniceDeck.FullDayCodes, VeniceDeck.AmOnlyCodes, VeniceDeck.PmOnlyCodes),
        new(TileSet.VictoriaFalls, "Victoria Falls", "ZWE", VictoriafallsDeck.TripDays, VictoriafallsDeck.Templates, VictoriafallsDeck.DistinctTiles, VictoriafallsDeck.FullDayCodes, VictoriafallsDeck.AmOnlyCodes, VictoriafallsDeck.PmOnlyCodes),
        new(TileSet.Vienna, "Vienna", "AUT", ViennaDeck.TripDays, ViennaDeck.Templates, ViennaDeck.DistinctTiles, ViennaDeck.FullDayCodes, ViennaDeck.AmOnlyCodes, ViennaDeck.PmOnlyCodes),
        new(TileSet.Vladivostok, "Vladivostok", "RUS", VladivostokDeck.TripDays, VladivostokDeck.Templates, VladivostokDeck.DistinctTiles, VladivostokDeck.FullDayCodes, VladivostokDeck.AmOnlyCodes, VladivostokDeck.PmOnlyCodes),
        new(TileSet.Wellington, "Wellington", "NZL", WellingtonDeck.TripDays, WellingtonDeck.Templates, WellingtonDeck.DistinctTiles, WellingtonDeck.FullDayCodes, WellingtonDeck.AmOnlyCodes, WellingtonDeck.PmOnlyCodes),
        new(TileSet.Xian, "Xi'an", "CHN", XianDeck.TripDays, XianDeck.Templates, XianDeck.DistinctTiles, XianDeck.FullDayCodes, XianDeck.AmOnlyCodes, XianDeck.PmOnlyCodes),
        new(TileSet.Yogyakarta, "Yogyakarta", "IDN", YogyakartaDeck.TripDays, YogyakartaDeck.Templates, YogyakartaDeck.DistinctTiles, YogyakartaDeck.FullDayCodes, YogyakartaDeck.AmOnlyCodes, YogyakartaDeck.PmOnlyCodes),
        new(TileSet.ZanzibarCity, "Zanzibar City", "TZA", ZanzibarDeck.TripDays, ZanzibarDeck.Templates, ZanzibarDeck.DistinctTiles, ZanzibarDeck.FullDayCodes, ZanzibarDeck.AmOnlyCodes, ZanzibarDeck.PmOnlyCodes),
        new(TileSet.Zimbabwe, "Zimbabwe", "ZWE", ZimbabweDeck.TripDays, ZimbabweDeck.Templates, ZimbabweDeck.DistinctTiles, ZimbabweDeck.FullDayCodes, ZimbabweDeck.AmOnlyCodes, ZimbabweDeck.PmOnlyCodes),
        new(TileSet.WashingtonDC, "Washington, D.C.", "USA", WashingtondcDeck.TripDays, WashingtondcDeck.Templates, WashingtondcDeck.DistinctTiles, WashingtondcDeck.FullDayCodes, WashingtondcDeck.AmOnlyCodes, WashingtondcDeck.PmOnlyCodes),
        new(TileSet.Montevideo, "Montevideo", "URY", MontevideoDeck.TripDays, MontevideoDeck.Templates, MontevideoDeck.DistinctTiles, MontevideoDeck.FullDayCodes, MontevideoDeck.AmOnlyCodes, MontevideoDeck.PmOnlyCodes),
        new(TileSet.PanamaCity, "Panama City", "PAN", PanamacityDeck.TripDays, PanamacityDeck.Templates, PanamacityDeck.DistinctTiles, PanamacityDeck.FullDayCodes, PanamacityDeck.AmOnlyCodes, PanamacityDeck.PmOnlyCodes),
        new(TileSet.Portugal, "Portugal", "PRT", PortugalDeck.TripDays, PortugalDeck.Templates, PortugalDeck.DistinctTiles, PortugalDeck.FullDayCodes, PortugalDeck.AmOnlyCodes, PortugalDeck.PmOnlyCodes),
        new(TileSet.Queenstown, "Queenstown", "NZL", QueenstownDeck.TripDays, QueenstownDeck.Templates, QueenstownDeck.DistinctTiles, QueenstownDeck.FullDayCodes, QueenstownDeck.AmOnlyCodes, QueenstownDeck.PmOnlyCodes),
        new(TileSet.Senegal, "Senegal", "SEN", SenegalDeck.TripDays, SenegalDeck.Templates, SenegalDeck.DistinctTiles, SenegalDeck.FullDayCodes, SenegalDeck.AmOnlyCodes, SenegalDeck.PmOnlyCodes),
        new(TileSet.Windhoek, "Windhoek", "NAM", WindhoekDeck.TripDays, WindhoekDeck.Templates, WindhoekDeck.DistinctTiles, WindhoekDeck.FullDayCodes, WindhoekDeck.AmOnlyCodes, WindhoekDeck.PmOnlyCodes),
    ];

    private static readonly Dictionary<TileSet, DestinationDeck> byTileSet = All.ToDictionary(d => d.TileSet);

    /// <summary>The destination deck for a tile set, or null for a continent deck.</summary>
    public static DestinationDeck? For(TileSet tileSet) => byTileSet.GetValueOrDefault(tileSet);
}
