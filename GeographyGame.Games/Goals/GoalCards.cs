using static GeographyGame.Games.Goals.GoalJudges;

namespace GeographyGame.Games.Goals;

/// <summary>The kinds of goal. A player's three offered cards come from three different families.</summary>
public enum GoalFamily { People, Trade, Land, Climate, Holidays, History, Language, Transport }

/// <summary>One setting of a card's knob: the words it puts in the rule, and the judge for that setting.</summary>
public sealed record GoalKnob(string Label, Func<GoalRoute, GoalProgress> Judge);

/// <summary>
/// A goal card (design/guidebook-goal-cards.md): a template whose knob is tuned per deck, so that about 40% of random
/// winning routes meet it. <see cref="Fact"/> groups cards that measure the same fact; an offer holds one per fact.
/// </summary>
/// <param name="Rule">The rule, with {N} where the knob's label goes.</param>
/// <param name="LookIn">The Guidebook section that has the facts.</param>
public sealed record GoalCard(string Id, GoalFamily Family, string Fact, string Icon, string Title, string Rule, string LookIn, GoalKnob[] Knobs)
{
    public string RuleFor(int knob) => Rule.Replace("{N}", Knobs[knob].Label);

    public int KnobIndex(string label) => Array.FindIndex(Knobs, k => k.Label == label);
}

/// <summary>The tuned setting of one card on one deck, and the share of random winning routes that meet it.</summary>
public sealed record GoalTuning(string Knob, double Rate);

/// <summary>A card as it is dealt on one deck: its knob is set.</summary>
public sealed record DeckGoal(GoalCard Card, int Knob, double Rate)
{
    public string Id => Card.Id;
    public string Rule => Card.RuleFor(Knob);
    public GoalProgress Judge(GoalRoute route) => Card.Knobs[Knob].Judge(route);
}

/// <summary>
/// Every goal card. New Flags, Old Realms, Named for Water, Common Tongue and Polyglot are left out until the facts
/// build has clean fields for them (independence year, name origin, main languages). Overland stays in the catalogue
/// but tunes as too rare to be dealt anywhere.
/// </summary>
public static partial class GoalCards
{
    private static string Of(int k, string noun) => k == 1 ? $"1 {noun}" : $"{k} {noun}s";
    private static string Num(double n) => n.ToString("#,0.##", System.Globalization.CultureInfo.InvariantCulture);

    private static GoalKnob[] Knobs<T>(IEnumerable<T> settings, Func<T, string> label, Func<T, Func<GoalRoute, GoalProgress>> judge) =>
        [.. settings.Select(s => new GoalKnob(label(s), judge(s)))];

    private static GoalKnob[] Exporters(string noun, Func<PlaceFacts, bool> exports, params int[] ks) =>
        Knobs(ks, k => Of(k, noun), k => Count(exports, k));

    private static GoalKnob[] Landscape(string theme, string noun, params int[] ks) =>
        Knobs(ks, k => Of(k, noun), k => Count(f => f.Landscapes.Contains(theme), k));

    private static GoalKnob[] Ranked(Func<PlaceFacts, int?> rank) =>
        Knobs([(1, 3), (2, 5), (2, 3), (3, 8), (1, 1), (3, 5)],
            s => s == (1, 1) ? "the top place" : $"{s.Item1} of the top {s.Item2} places",
            s => Count(f => rank(f) <= s.Item2, s.Item1));

    private static bool South(PlaceFacts f) => f.Temperature is { } t && t[0] > t[6] + 2;
    private static bool North(PlaceFacts f) => f.Temperature is { } t && t[6] > t[0] + 2;

    public static IReadOnlyList<GoalCard> All { get; } =
    [
        // People
        new("big-capital", GoalFamily.People, "city", "🏙️", "Big Smoke", "A capital of {N} people or more", "People → Biggest cities",
            Knobs([1, 2, 3, 5, 8, 10, 15, 20], n => $"{n}M", n => Count(f => f.CapitalPopulation >= n * Million, 1))),
        new("megacity", GoalFamily.People, "city", "🌆", "Megacity", "A place whose biggest city tops {N}", "People → Biggest cities",
            Knobs([2, 5, 7, 10, 12, 15, 20, 30], n => $"{n}M", n => Count(f => f.BiggestCity >= n * Million, 1))),
        new("crowds", GoalFamily.People, "population", "👥", "Crowds", "{N} people each", "People → Population",
            Knobs([(2, 20), (3, 20), (2, 50), (3, 50), (2, 100), (3, 100)], s => $"{s.Item1} places of {s.Item2}M+",
                s => Count(f => f.Population >= s.Item2 * Million, s.Item1))),
        new("head-count", GoalFamily.People, "population", "🧮", "Head Count", "Your places add up to {N} people", "People → Population",
            Knobs([20, 50, 100, 200, 300, 400, 600, 800, 1500, 2500, 3500], n => $"{n}M+", n => Total(f => f.Population, n * Million))),
        new("deck-giants", GoalFamily.People, "population-rank", "🐘", "Heavyweights", "{N} by population in this deck", "People → Population rank",
            Ranked(f => f.PopulationRank)),
        new("tiny", GoalFamily.People, "tiny", "🐜", "Pocket Nations", "{N} with under 1 million people", "People → Population",
            Knobs([1, 2, 3, 4, 5, 6, 7], k => Of(k, "place"), k => Count(f => f.Population is > 0 and < 1_000_000, k))),
        new("dense", GoalFamily.People, "density", "🚇", "Elbow to Elbow", "A place with over {N} people per km²", "People → Density",
            Knobs([100, 200, 400, 1000], n => Num(n), n => Count(f => f.Density > n, 1))),
        new("empty", GoalFamily.People, "density-low", "🌾", "Wide Open", "{N} people per km²", "People → Density",
            Knobs([(1, 15), (2, 15), (2, 30), (3, 30), (2, 50), (3, 15), (4, 15), (3, 5)], s => $"{Of(s.Item1, "place")} under {s.Item2}",
                s => Count(f => f.Density > 0 && f.Density < s.Item2, s.Item1))),
        new("urban", GoalFamily.People, "urban", "🌃", "City Lights", "3 places over {N} urban", "People → Urban share",
            Knobs([60, 70, 80, 90], n => $"{n}%", n => Count(f => f.UrbanShare > n, 3))),
        new("rural", GoalFamily.People, "rural", "🐄", "Country Roads", "2 places under {N} urban", "People → Urban share",
            Knobs([20, 30, 40, 50, 60], n => $"{n}%", n => Count(f => f.UrbanShare > 0 && f.UrbanShare < n, 2))),
        new("long-life", GoalFamily.People, "life", "🎂", "Long Life", "3 places with life expectancy over {N}", "People → Life expectancy",
            Knobs([60, 65, 70, 75, 78, 80, 82], n => Num(n), n => Count(f => f.LifeExpectancy > n, 3))),
        new("pop-ladder", GoalFamily.People, "pop-ladder", "📈", "Growing Crowds", "{N} linked stops in a row, each more populous than the last", "People → Population",
            Knobs([3, 4, 5], k => Num(k), k => Ladder(f => f.Population, k))),

        // Trade and money
        new("coffee", GoalFamily.Trade, "coffee", "☕", "Coffee Run", "{N} that export coffee", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("coffee"), 1, 2, 3)),
        new("sweet", GoalFamily.Trade, "sweet", "🍫", "Sweet Tooth", "{N} exporting sugar, cocoa or bananas", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("sugar", "cocoa", "banana"), 1, 2, 3)),
        new("oil", GoalFamily.Trade, "oil", "🛢️", "Oil Road", "{N} exporting crude oil", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("crude petroleum"), 1, 2, 3, 4, 5)),
        new("gas", GoalFamily.Trade, "gas", "🔥", "Pipeline", "{N} exporting natural gas", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("petroleum gas", "natural gas"), 1, 2, 3)),
        new("gold", GoalFamily.Trade, "gold", "🪙", "Gold Rush", "{N} exporting gold", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("gold"), 1, 2, 3, 4, 5, 6, 7)),
        new("gems", GoalFamily.Trade, "gems", "💎", "Treasure Hunt", "{N} exporting diamonds or gems", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("diamond", "precious stones", "gem"), 1, 2, 3)),
        new("cars", GoalFamily.Trade, "cars", "🚗", "Motor Show", "{N} exporting cars", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("cars"), 1, 2, 3, 4, 5)),
        new("ore", GoalFamily.Trade, "ore", "⛏️", "Heavy Metal", "{N} exporting metal ore", "Trade → Exports",
            Exporters("place", ExportsOre, 1, 2, 3, 4)),
        new("copper", GoalFamily.Trade, "copper", "🔶", "Copper Belt", "{N} exporting copper", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("copper"), 1, 2, 3)),
        new("fish", GoalFamily.Trade, "fish", "🐟", "Catch of the Day", "{N} exporting fish or seafood", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("fish", "crustacean", "mollusc", "shellfish"), 1, 2, 3, 4, 5, 6)),
        new("medicine", GoalFamily.Trade, "medicine", "💊", "Pharmacy", "{N} exporting medicines", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("medicament", "medicine", "vaccine", "blood"), 1, 2, 3, 4, 5, 6, 7)),
        new("chips", GoalFamily.Trade, "chips", "💻", "Tech Trail", "{N} exporting computers, phones or chips", "Trade → Exports",
            Exporters("place", f => f.ExportsAny("integrated circuit", "computer", "broadcasting equipment", "telephone"), 1, 2, 3)),
        new("supply-chain", GoalFamily.Trade, "supply-chain", "🔗", "Supply Chain", "{N} where a stop exports something the next linked stop imports", "Trade → Exports and Imports",
            Knobs([1, 2, 3, 4, 5], k => Of(k, "link"), k => Links((a, b) => a.ExportGoods.Intersect(b.ImportGoods).Any(), k))),
        new("trade-empire", GoalFamily.Trade, "exports", "🚢", "Trade Empire", "Your places' exports add up to {N}", "Trade → Exports",
            Knobs([20, 50, 100, 250, 500, 1000, 2000, 4000], n => $"${n}bn+", n => Total(f => f.Exports, n * 1e9))),
        new("same-money", GoalFamily.Trade, "currency", "💶", "Common Currency", "{N} that use the same money", "Money → Currency",
            Knobs([2, 3, 4, 5, 6], k => Of(k, "place"), k => Share(f => f.Currencies, k))),
        new("many-money", GoalFamily.Trade, "currencies", "💱", "Money Changer", "{N} different currencies", "Money → Currency",
            Knobs([4, 5, 6, 7, 8], k => Num(k), k => Distinct(f => f.Currencies, k))),
        new("rich-poor", GoalFamily.Trade, "gdp-gap", "⚖️", "Riches and Rags", "One place over {N} a head", "Money → GDP per person",
            Knobs([(20, 5), (40, 5), (20, 2), (60, 3)], s => $"${s.Item1}k a head and one under ${s.Item2}k",
                s => Pair(f => f.GdpPerPerson > s.Item1 * 1000, f => f.GdpPerPerson > 0 && f.GdpPerPerson < s.Item2 * 1000))),
        new("rich", GoalFamily.Trade, "gdp", "💰", "High Rollers", "{N} a head", "Money → GDP per person",
            Knobs([(2, 20), (3, 20), (2, 40), (3, 40), (2, 60)], s => $"{s.Item1} places over ${s.Item2}k",
                s => Count(f => f.GdpPerPerson > s.Item2 * 1000, s.Item1))),

        // Land
        new("peak", GoalFamily.Land, "height", "🏔️", "Peak Bagger", "A highest point over {N}", "Land → Highest point",
            Knobs([2000, 3000, 4000, 5000, 6000, 7000, 8000], n => $"{Num(n)} m", n => Count(f => f.Highest > n, 1))),
        new("summits", GoalFamily.Land, "height", "⛰️", "Three Summits", "3 places topping {N}", "Land → Highest point",
            Knobs([1000, 2000, 3000, 4000, 5000, 6000], n => $"{Num(n)} m", n => Count(f => f.Highest > n, 3))),
        new("flat", GoalFamily.Land, "flat", "🛣️", "Flatlands", "2 places whose highest point is under {N}", "Land → Highest point",
            Knobs([200, 500, 1000, 1500], n => $"{Num(n)} m", n => Count(f => f.Highest < n, 2))),
        new("below-sea", GoalFamily.Land, "below-sea", "🤿", "Below the Waves", "{N} whose lowest point is below sea level", "Land → Lowest point",
            Knobs([1, 2, 3], k => Of(k, "place"), k => Count(f => f.Lowest < 0, k))),
        new("giant", GoalFamily.Land, "area", "🗺️", "Giant", "A place over {N}", "Land → Area",
            Knobs([0.25, 0.5, 1, 2, 3, 5, 9], n => $"{Num(n)}M km²", n => Count(f => f.Area > n * Million, 1))),
        new("deck-biggest", GoalFamily.Land, "area-rank", "📏", "Big Country", "{N} by area in this deck", "Land → Area rank",
            Ranked(f => f.AreaRank)),
        new("pocket", GoalFamily.Land, "area-small", "🔍", "Small Wonders", "{N} km²", "Land → Area",
            Knobs([(2, 1000), (3, 1000), (4, 1000), (5, 1000), (2, 10000), (2, 30000), (3, 30000)], s => $"{Of(s.Item1, "place")} under {Num(s.Item2)}",
                s => Count(f => f.Area > 0 && f.Area < s.Item2, s.Item1))),
        new("ground-covered", GoalFamily.Land, "area", "🧭", "Ground Covered", "Your places cover {N}", "Land → Area",
            Knobs([0.5, 1, 2, 4, 8, 12, 15, 20], n => $"{Num(n)}M km²+", n => Total(f => f.Area, n * Million))),
        new("climb", GoalFamily.Land, "climb", "🧗", "Upward Bound", "{N} linked stops in a row, each with a higher top than the last", "Land → Highest point",
            Knobs([3, 4, 5], k => Num(k), k => Ladder(f => f.Highest, k))),
        new("islands", GoalFamily.Land, "islands", "🏝️", "Island Hopper", "{N}", "Land → Landscapes", Landscape("islands", "island place", 1, 2, 3, 4, 5, 6, 7)),
        new("desert", GoalFamily.Land, "desert", "🐪", "Desert Crossing", "{N}", "Land → Landscapes", Landscape("desert", "desert place", 1, 2, 3)),
        new("mountains", GoalFamily.Land, "mountain", "🥾", "Into the Hills", "{N}", "Land → Landscapes", Landscape("mountain", "mountain place", 1, 2, 3)),
        new("jungle", GoalFamily.Land, "rainforest", "🦜", "Into the Jungle", "{N}", "Land → Landscapes", Landscape("rainforest", "rainforest place", 1, 2, 3, 4, 5)),
        new("savanna", GoalFamily.Land, "savanna", "🦒", "Safari", "{N}", "Land → Landscapes", Landscape("savanna", "savanna place", 1, 2, 3, 4, 5)),
        new("steppe", GoalFamily.Land, "steppe", "🐎", "Open Steppe", "{N}", "Land → Landscapes", Landscape("steppe", "steppe place", 1, 2, 3)),
        new("mines", GoalFamily.Land, "mines", "⚒️", "Mining Country", "{N}", "Land → Landscapes",
            Landscape("mines", "mining place", 2, 3, 4, 5, 6, 7)),
        new("landscapes", GoalFamily.Land, "landscapes", "🖼️", "Every View", "{N} different landscapes", "Land → Landscapes",
            Knobs([3, 4, 5, 6, 7, 8], k => Num(k), k => Distinct(f => f.Landscapes, k))),

        // Climate
        new("freeze", GoalFamily.Climate, "cold", "🥶", "Deep Freeze", "Somewhere averaging below {N} in January", "Climate → Monthly temperature",
            Knobs([5, 0, -5, -10], n => $"{n} °C", n => Count(f => f.Temperature?[0] < n, 1))),
        new("scorcher", GoalFamily.Climate, "heat", "🥵", "Scorcher", "Somewhere averaging {N} in its hottest month", "Climate → Monthly temperature",
            Knobs([25, 28, 30, 32, 34], n => $"{n} °C", n => Count(f => f.Temperature?.Max() >= n, 1))),
        new("hot-cold", GoalFamily.Climate, "hot-cold", "🧳", "Pack for Both", "One place under {N} in the same month", "Climate → Monthly temperature",
            Knobs([(10, 25), (5, 25), (0, 25), (0, 28)], s => $"{s.Item1} °C and one over {s.Item2} °C", s => HotAndCold(s.Item1, s.Item2))),
        new("warming", GoalFamily.Climate, "warming", "☀️", "Chasing the Sun", "{N} linked stops in a row, each warmer in January than the last", "Climate → Monthly temperature",
            Knobs([3, 4, 5], k => Num(k), k => Ladder(f => f.Temperature?[0], k))),
        new("monsoon", GoalFamily.Climate, "rain-month", "🌧️", "Monsoon", "A place with a month over {N} of rain", "Climate → Monthly rain",
            Knobs([150, 200, 300, 400, 500, 600], n => $"{n} mm", n => Count(f => f.Rain?.Max() > n, 1))),
        new("dry", GoalFamily.Climate, "dry", "🏜️", "Bone Dry", "A place with under {N} of rain a year", "Climate → Monthly rain",
            Knobs([150, 300, 500], n => $"{n} mm", n => Count(f => f.RainYear < n, 1))),
        new("wet-year", GoalFamily.Climate, "rain-year", "☔", "Bring an Umbrella", "2 places with over {N} of rain a year", "Climate → Monthly rain",
            Knobs([1000, 1500, 2000, 2500, 3000], n => $"{Num(n)} mm", n => Count(f => f.RainYear > n, 2))),
        new("zones", GoalFamily.Climate, "zones", "🌡️", "Climate Tour", "{N} different climate zones", "Climate → Zone",
            Knobs([3, 4, 5, 6], k => Num(k), k => Distinct(f => f.Zone is { } z ? [z] : [], k))),
        new("same-zone", GoalFamily.Climate, "same-zone", "🌤️", "Same Skies", "{N} linked stops in a row in the same climate zone", "Climate → Zone",
            Knobs([3, 4, 5], k => Num(k), k => SameRun(f => f.Zone, k))),
        new("hemispheres", GoalFamily.Climate, "hemispheres", "🌍", "Both Summers", "A place warmest in July and one warmest in January", "Climate → Monthly temperature",
            [new("", Pair(North, South))]),
        new("mild", GoalFamily.Climate, "mild", "🌱", "Spring All Year", "A place that stays between 15 and 25 °C every month", "Climate → Monthly temperature",
            [new("", Count(f => f.Temperature is { } t && t.Min() >= 15 && t.Max() <= 25, 1))]),

        // Holidays
        new("same-festival", GoalFamily.Holidays, "same-festival", "🎉", "Shared Feast", "{N} that share a big festival", "Holidays → Festivals",
            Knobs([3, 4, 5, 6, 7, 8], k => Of(k, "place"), k => Share(f => f.Festivals, k))),
        new("festivals", GoalFamily.Holidays, "festivals", "🎆", "Festival Hopper", "{N} different big festivals", "Holidays → Festivals",
            Knobs([3, 4, 5, 6, 7], k => Num(k), k => Distinct(f => f.Festivals, k))),
        new("nat-month", GoalFamily.Holidays, "nat-month", "🎈", "Party Month", "{N} whose national days fall in the same month", "Holidays → National day",
            Knobs([2, 3, 4], k => Of(k, "place"), k => Share(NationalMonth, k))),
        new("nat-year", GoalFamily.Holidays, "nat-year", "📅", "All Year Round", "National days in {N} different months", "Holidays → National day",
            Knobs([5, 6, 7, 8], k => Num(k), k => Distinct(NationalMonth, k))),

        // Language and time
        new("time-span", GoalFamily.Language, "time-span", "🕓", "Jet Lag", "Capitals {N} apart", "People → Time zone",
            Knobs([2, 3, 4, 6], n => $"{n} hours", n => GoalJudges.TimeSpan(n))),

        // Transport
        new("seas", GoalFamily.Transport, "seas", "⚓", "Seafarer", "{N} different seas or oceans in your route", "Transport tiles",
            Knobs([1, 2, 3], k => Num(k), k => Seas(k))),
        new("overland", GoalFamily.Transport, "overland", "🚙", "Overland", "A finished route with no transport tiles", "Transport tiles",
            [new("", Overland)]),
    ];

    private static IEnumerable<string> NationalMonth(PlaceFacts f) => f.NationalDayMonth is { } m ? [m.ToString()] : [];

    private static readonly Dictionary<string, GoalCard> byId = All.ToDictionary(c => c.Id);

    public static GoalCard? Find(string id) => byId.GetValueOrDefault(id);

    /// <summary>The cards dealt on <paramref name="tileSet"/>, with their tuned knobs; none for a deck with no goals.</summary>
    public static IReadOnlyList<DeckGoal> For(TileSet tileSet) =>
        Tuning.TryGetValue(tileSet, out var tuned)
            ? [.. All.Where(c => tuned.ContainsKey(c.Id)).Select(c => new DeckGoal(c, c.KnobIndex(tuned[c.Id].Knob), tuned[c.Id].Rate))]
            : [];

    /// <summary>The card <paramref name="id"/> as tuned for <paramref name="tileSet"/>, or null if it isn't dealt there.</summary>
    public static DeckGoal? For(TileSet tileSet, string id) => For(tileSet).FirstOrDefault(g => g.Id == id);
}
