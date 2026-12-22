using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;

namespace GeographyGame.Games.Tests;

public class GoalTests
{
    private static readonly PlaceFacts Blank = PlaceFacts.Transport("");

    private static GoalStop Place(string code, PlaceFacts facts, params string[] borders) =>
        new(new Tile(code, code, 1, borders), facts with { Name = code });

    private static GoalStop Transport(string code, string name, params string[] borders) =>
        new(new Tile(name, code, 1, borders), PlaceFacts.Transport(name));

    private static GoalRoute Route(params GoalStop?[] stops) => new(stops);

    private static GoalProgress Judge(string id, string knob, GoalRoute route)
    {
        var card = GoalCards.Find(id)!;
        var index = card.KnobIndex(knob);
        Assert.True(index >= 0, $"{id} has no knob {knob}");
        return card.Knobs[index].Judge(route);
    }

    private static readonly TileSet[] Continents =
        [TileSet.NorthAmerica, TileSet.SouthAmerica, TileSet.Europe, TileSet.Africa, TileSet.Asia, TileSet.Oceania];

    // --- The catalogue and its tuning

    [Fact]
    public void CardIdsAreUniqueAndEveryRuleHasARoomForItsKnob()
    {
        Assert.Equal(GoalCards.All.Count, GoalCards.All.Select(c => c.Id).Distinct().Count());
        foreach (var card in GoalCards.All)
        {
            Assert.NotEmpty(card.Knobs);
            var labelled = card.Knobs.All(k => k.Label != "");
            Assert.True(labelled == card.Rule.Contains("{N}"), card.Id);
            Assert.Equal(card.Knobs.Length, card.Knobs.Select(k => k.Label).Distinct().Count());
        }
    }

    [Fact]
    public void CardsThatNeedFactsNotYetCleanAreLeftOut()
    {
        foreach (var id in new[] { "young", "old", "named-water", "same-tongue", "tongues" })
            Assert.Null(GoalCards.Find(id));
        Assert.NotNull(GoalCards.Find("overland"));
        Assert.All(Continents, deck => Assert.Null(GoalCards.For(deck, "overland")));
    }

    [Fact]
    public void EveryContinentDeckDealsAtLeastThirtyTunedCards()
    {
        Assert.Equal(Continents, GoalFacts.Decks.Order());
        foreach (var deck in Continents)
        {
            var goals = GoalCards.For(deck);
            Assert.True(goals.Count >= 30, $"{deck} has {goals.Count} cards");
            Assert.All(goals, g =>
            {
                Assert.InRange(g.Knob, 0, g.Card.Knobs.Length - 1);
                Assert.InRange(g.Rate, 10, 70);
                Assert.DoesNotContain("{N}", g.Rule);
            });
        }
    }

    [Fact]
    public void DestinationDecksHaveNoGoals()
    {
        Assert.Empty(GoalCards.For(TileSet.Tokyo));
        Assert.False(GoalFacts.HasFacts(TileSet.Tokyo));
    }

    [Fact]
    public void TheFillInReadsAsARule()
    {
        Assert.Equal("A capital of 10M people or more", GoalCards.For(TileSet.Europe, "big-capital")!.Rule);
        Assert.Equal("2 places of 20M+ people each", GoalCards.Find("crowds")!.RuleFor(0));
        Assert.Equal("1 island place", GoalCards.Find("islands")!.RuleFor(0));
        Assert.Equal("the top place by area in this deck", GoalCards.Find("deck-biggest")!.RuleFor(4));
        Assert.Equal("A highest point over 5,000 m", GoalCards.Find("peak")!.RuleFor(3));
    }

    [Fact]
    public void TheFactsAreTheGuidebooks()
    {
        var russia = GoalFacts.For(TileSet.Europe, "RUS")!;
        Assert.Equal("Russia", russia.Name);
        Assert.True(russia.Area > 17_000_000);
        Assert.Equal(1, russia.AreaRank);
        Assert.Equal(12, russia.Temperature!.Length);
        Assert.Equal("Mediterranean Sea", GoalFacts.For(TileSet.Europe, "$MS")!.Name);
        Assert.Null(GoalFacts.For(TileSet.Europe, "$MS")!.Population);
    }

    [Fact]
    public void EveryDealtCardJudgesARealRoute()
    {
        foreach (var deck in Continents)
        {
            var catalog = Bots.Catalog.For(deck);
            var route = GoalRoute.From(deck, catalog.Tiles.Take(10).ToArray());
            Assert.All(GoalCards.For(deck), goal =>
            {
                var progress = goal.Judge(route);
                Assert.Equal(progress.Have >= progress.Need, progress.Met);
                Assert.All(progress.Counting, code => Assert.Contains(code, route.Stops.Select(s => s!.Code)));
            });
        }
    }

    [Fact]
    public void ARouteFromTilesReadsEachPlacesFacts()
    {
        var tiles = EuropeDeck.DistinctTiles.ToDictionary(t => t.ISO);
        var route = GoalRoute.From(TileSet.Europe, [tiles["FRA"], tiles["$MS"], tiles["ITA"], null, tiles["FRA"]]);

        Assert.Equal(["FRA", "ITA"], route.Places.Select(p => p.Code));
        Assert.True(Judge("giant", "0.5M km²", route).Met); // France
        Assert.False(Judge("giant", "1M km²", route).Met);
    }

    // --- Rules every card follows

    [Fact]
    public void TwoCopiesOfAPlaceAreOnePlace()
    {
        var a = Place("AAA", Blank with { Population = 500_000 });
        var route = Route(a, a);
        Assert.Equal(1, Judge("tiny", "2 places", route).Have);
        Assert.Equal(["AAA"], Judge("tiny", "2 places", route).Counting);
    }

    [Fact]
    public void TransportTilesAreNeverPlaces()
    {
        var route = Route(Place("AAA", Blank with { Landscapes = ["islands"] }, "$SS"), Transport("$SS", "Some Sea", "AAA"));
        Assert.Single(route.Places);
        Assert.Equal(1, Judge("landscapes", "3", route).Have);
    }

    [Fact]
    public void APlaceWithNoValueNeverCounts()
    {
        var route = Route(Place("AAA", Blank), Place("BBB", Blank));
        Assert.False(Judge("flat", "200 m", route).Met);
        Assert.False(Judge("rural", "60%", route).Met);
        Assert.False(Judge("dry", "500 mm", route).Met);
        Assert.False(Judge("freeze", "5 °C", route).Met);
        Assert.Equal(0, Judge("nat-year", "5", route).Have);
    }

    [Fact]
    public void TotalsAddEachPlaceOnce()
    {
        var a = Place("AAA", Blank with { Population = 15_000_000 });
        var b = Place("BBB", Blank with { Population = 6_000_000 });

        Assert.False(Judge("head-count", "20M+", Route(a, a)).Met);
        var both = Judge("head-count", "20M+", Route(a, a, b));
        Assert.True(both.Met);
        Assert.Equal(21_000_000, both.Have);
        Assert.Equal(20_000_000, both.Need);
        Assert.Equal(["AAA", "BBB"], both.Counting);
    }

    [Fact]
    public void InARowNeedsLinkedStops()
    {
        GoalStop P(string code, long pop, params string[] borders) => Place(code, Blank with { Population = pop }, borders);
        var a = P("AAA", 1_000_000, "BBB");
        var b = P("BBB", 2_000_000, "AAA", "CCC");
        var c = P("CCC", 3_000_000, "BBB");

        var linked = Judge("pop-ladder", "3", Route(a, b, c));
        Assert.True(linked.Met);
        Assert.Equal(["AAA", "BBB", "CCC"], linked.Counting);

        var notNeighbours = P("DDD", 3_000_000); // doesn't border B
        Assert.Equal(2, Judge("pop-ladder", "3", Route(a, b, notNeighbours)).Have);

        var sea = Transport("$SS", "Some Sea", "BBB", "CCC");
        Assert.Equal(2, Judge("pop-ladder", "3", Route(a, b, sea, c)).Have);

        Assert.False(Judge("pop-ladder", "3", Route(c, b, a)).Met); // falling, not rising
    }

    [Fact]
    public void ARunCanStartPartWayAlong()
    {
        GoalStop Z(string code, string zone, params string[] borders) => Place(code, Blank with { Zone = zone }, borders);
        var route = Route(Z("AAA", "arid", "BBB"), Z("BBB", "oceanic", "AAA", "CCC"), Z("CCC", "oceanic", "BBB", "DDD"), Z("DDD", "oceanic", "CCC"));

        var run = Judge("same-zone", "3", route);
        Assert.True(run.Met);
        Assert.Equal(["BBB", "CCC", "DDD"], run.Counting);
    }

    // --- Card by card

    [Fact]
    public void SupplyChainCountsLinksWhereTheNextStopImportsAnExport()
    {
        var a = Place("AAA", Blank with { ExportGoods = ["coffee"] }, "BBB");
        var b = Place("BBB", Blank with { ImportGoods = ["coffee"], ExportGoods = ["cars"] }, "AAA", "CCC");
        var c = Place("CCC", Blank with { ImportGoods = ["cars"] }, "BBB");

        Assert.Equal(2, Judge("supply-chain", "2 links", Route(a, b, c)).Have);
        Assert.Equal(0, Judge("supply-chain", "1 link", Route(c, b, a)).Have); // backwards: C imports what B exports, not the other way
    }

    [Fact]
    public void SharedAndDistinctValues()
    {
        var a = Place("AAA", Blank with { Currencies = ["EUR"], Festivals = ["christmas", "easter"] });
        var b = Place("BBB", Blank with { Currencies = ["EUR", "USD"], Festivals = ["christmas", "diwali"] });
        var c = Place("CCC", Blank with { Currencies = ["USD"], Festivals = ["lunarNY", "midAutumn"] });
        var route = Route(a, b, c);

        Assert.Equal(2, Judge("same-money", "3 places", route).Have);
        Assert.Equal(2, Judge("many-money", "4", route).Have);
        Assert.Equal(["AAA", "BBB"], Judge("same-festival", "3 places", route).Counting);
        Assert.Equal(5, Judge("festivals", "5", route).Have);
        Assert.True(Judge("festivals", "5", route).Met);
    }

    [Fact]
    public void CountedFactsAndThresholds()
    {
        var route = Route(
            Place("AAA", Blank with { CapitalPopulation = 10_500_000, ExportGoods = ["iron ore", "crude petroleum"], Highest = 5_642 }),
            Place("BBB", Blank with { CapitalPopulation = 900_000, ExportGoods = ["forestry products"], Highest = 4_000, Lowest = -28 }));

        Assert.True(Judge("big-capital", "10M", route).Met);
        Assert.False(Judge("big-capital", "15M", route).Met);
        Assert.Equal(["AAA"], Judge("ore", "1 place", route).Counting); // "forestry" isn't ore
        Assert.True(Judge("oil", "1 place", route).Met);
        Assert.True(Judge("peak", "5,000 m", route).Met);
        Assert.True(Judge("below-sea", "1 place", route).Met);
    }

    [Fact]
    public void DeckRanksCountAgainstTheDeck()
    {
        var route = Route(Place("AAA", Blank with { PopulationRank = 1 }), Place("BBB", Blank with { PopulationRank = 5 }), Place("CCC", Blank with { PopulationRank = 6 }));
        Assert.True(Judge("deck-giants", "2 of the top 5 places", route).Met);
        Assert.False(Judge("deck-giants", "2 of the top 3 places", route).Met);
        Assert.True(Judge("deck-giants", "the top place", route).Met);
    }

    [Fact]
    public void RichesAndRagsNeedsTwoPlaces()
    {
        var rich = Place("AAA", Blank with { GdpPerPerson = 45_000 });
        var poor = Place("BBB", Blank with { GdpPerPerson = 1_500 });

        var one = Judge("rich-poor", "$20k a head and one under $5k", Route(rich));
        Assert.False(one.Met);
        Assert.Equal(1, one.Have);
        var both = Judge("rich-poor", "$20k a head and one under $5k", Route(poor, rich));
        Assert.True(both.Met);
        Assert.Equal(["AAA", "BBB"], both.Counting);
    }

    [Fact]
    public void PackForBothNeedsTheSameMonth()
    {
        static double[] Months(double jan, double jul) => [jan, jan, jan, jan, jan, jan, jul, jul, jul, jul, jul, jul];
        var coldJan = Place("AAA", Blank with { Temperature = Months(-5, 18) });
        var hotJul = Place("BBB", Blank with { Temperature = Months(15, 30) });
        var hotJan = Place("CCC", Blank with { Temperature = Months(28, 20) });

        Assert.False(Judge("hot-cold", "10 °C and one over 25 °C", Route(coldJan, hotJul)).Met);
        Assert.True(Judge("hot-cold", "10 °C and one over 25 °C", Route(coldJan, hotJan)).Met);
        Assert.True(Judge("hemispheres", "", Route(coldJan, hotJan)).Met); // A warmest in July, C in January
        Assert.False(Judge("hemispheres", "", Route(coldJan, hotJul)).Met);
    }

    [Fact]
    public void JetLagMeasuresTheSpanOfCapitalClocks()
    {
        var route = Route(Place("AAA", Blank with { CapitalUtc = -5 }), Place("BBB", Blank with { CapitalUtc = -3.5 }), Place("CCC", Blank));
        var span = Judge("time-span", "2 hours", route);
        Assert.False(span.Met);
        Assert.Equal(1.5, span.Have);
        Assert.Equal(["AAA", "BBB"], span.Counting);
    }

    [Fact]
    public void SeafarerCountsDifferentSeasButNotOtherTransport()
    {
        var a = Place("AAA", Blank);
        var route = Route(a, Transport("$MS", "Mediterranean Sea"), a, Transport("$FL", "Low-cost Flights"), a, Transport("$MS", "Mediterranean Sea"),
            a, Transport("$NS", "North Sea"), a);
        var seas = Judge("seas", "2", route);
        Assert.True(seas.Met);
        Assert.Equal(["$MS", "$NS"], seas.Counting);
        Assert.False(Judge("overland", "", route).Met);
        Assert.True(Judge("overland", "", Route(a, Place("BBB", Blank))).Met);
    }

    [Fact]
    public void ProgressCountsAPartRoute()
    {
        var a = Place("AAA", Blank with { Landscapes = ["desert"] });
        var progress = Judge("desert", "3 desert places", Route(a, null, null, Place("BBB", Blank with { Landscapes = ["desert", "mines"] }), null));
        Assert.False(progress.Met);
        Assert.Equal(2, progress.Have);
        Assert.Equal(3, progress.Need);
    }

    // --- Dealing

    [Fact]
    public void DealsFollowTheRulesOnEveryDeck()
    {
        foreach (var deck in Continents)
            for (var players = 1; players <= 4; players++)
                for (var seed = 0; seed < 100; seed++)
                {
                    var offers = GoalDeal.Deal(deck, players, new Random(seed));
                    Assert.Equal(players, offers.Length);
                    Assert.True(GoalDeal.FollowsTheRules(deck, offers), $"{deck}, {players} players, seed {seed}: {string.Join(" | ", offers.Select(o => string.Join(",", o)))}");
                }
    }

    [Fact]
    public void TheSameSeedDealsTheSameGoals()
    {
        var first = GoalDeal.Deal(TileSet.Africa, 4, new Random(42));
        var again = GoalDeal.Deal(TileSet.Africa, 4, new Random(42));
        Assert.Equal(first, again);
    }

    [Fact]
    public void DealingVariesTheCards()
    {
        var seen = Enumerable.Range(0, 50).SelectMany(seed => GoalDeal.Deal(TileSet.SouthAmerica, 4, new Random(seed)).SelectMany(o => o)).Distinct().Count();
        Assert.True(seen > GoalCards.For(TileSet.SouthAmerica).Count * 0.8, $"only {seen} cards ever dealt");
    }

    [Fact]
    public void TheRuleCheckCatchesABadDeal()
    {
        var deck = TileSet.Europe;
        Assert.False(GoalDeal.FollowsTheRules(deck, [["peak", "summits", "coffee"]])); // same fact, same family
        Assert.False(GoalDeal.FollowsTheRules(deck, [["peak", "oil", "zones"], ["peak", "cars", "festivals"]])); // offered twice
        Assert.False(GoalDeal.FollowsTheRules(deck, [["coffee", "peak", "zones"]])); // coffee isn't dealt in Europe
        string[] hard = ["summits", "fish", "zones"];
        Assert.All(hard, id => Assert.True(GoalCards.For(deck, id)!.Rate < 30, id));
        Assert.False(GoalDeal.FollowsTheRules(deck, [hard])); // no comfortable card
        Assert.True(GoalDeal.FollowsTheRules(deck, [["summits", "fish", "nat-year"]]));
        Assert.Throws<InvalidOperationException>(() => GoalDeal.Deal(TileSet.Tokyo, 2, new Random(1)));
    }

    [Fact]
    public void DealingCanFailAndSaysSo()
    {
        Assert.Throws<InvalidOperationException>(() => GoalDeal.Deal(TileSet.Europe, 100, new Random(1)));
    }
}
