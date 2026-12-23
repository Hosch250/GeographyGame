using GeographyGame.Games.Achievements;
using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

/// <summary>The Grand Tour's past (design/historical-geography.md): a tree of its own that takes no visas from today's.</summary>
public class HistoryTreeTests
{
    private static TourDeck Deck(string id) => GrandTour.ForThen(id)!;

    private static Func<TileSet, bool> WonOn(params TileSet[] tileSets) => tileSets.Contains;

    [Fact]
    public void A_today_link_names_a_built_deck_of_todays_tree()
    {
        var linked = GrandTour.Then.Where(d => d.Today is not null).ToList();
        Assert.NotEmpty(linked);
        Assert.All(linked, d => Assert.False(GrandTour.For(d.Today!)?.TileSet is null, $"{d.Id} links to {d.Today}, which isn't a built deck"));
    }

    [Fact]
    public void Ids_are_unique()
    {
        Assert.Empty(GrandTour.Then.GroupBy(d => d.Id).Where(g => g.Count() > 1).Select(g => g.Key));
    }

    [Fact]
    public void Every_deck_is_in_the_past_and_set_in_one_year()
    {
        Assert.All(GrandTour.Then, d => Assert.Equal(TourEra.Then, d.Era));
        Assert.All(GrandTour.Then.Where(d => d.Kind != TourDeckKind.Region), d => Assert.NotNull(d.Year));
        Assert.All(GrandTour.Then, d => Assert.Contains(d.Kind, new[] { TourDeckKind.Region, TourDeckKind.Empire, TourDeckKind.City, TourDeckKind.Trail, TourDeckKind.Journey }));
    }

    [Fact]
    public void Every_parent_is_in_the_past_and_every_line_of_parents_ends_at_a_region()
    {
        void Climb(TourDeck deck, int depth)
        {
            Assert.True(depth < 10, $"{deck.Id} has a loop of parents");
            Assert.Equal(deck.Kind == TourDeckKind.Region, deck.Parents.Length == 0);
            foreach (var parent in deck.Parents)
            {
                Assert.True(GrandTour.ForThen(parent) is not null, $"{deck.Id} has an unknown parent {parent}");
                Climb(GrandTour.ForThen(parent)!, depth + 1);
            }
        }

        Assert.All(GrandTour.Then, d => Climb(d, 0));
    }

    [Fact]
    public void A_new_traveller_holds_the_visa_for_every_starting_deck_and_no_other()
    {
        var open = GrandTour.Then.Where(d => d.Kind != TourDeckKind.Region && GrandTour.HasVisa(d, WonOn())).Select(d => d.Id).ToHashSet();

        Assert.Contains("rom117", open);
        Assert.Contains("hannibal", open);
        Assert.Contains("kaifeng1120", open);
        Assert.DoesNotContain("pompeii", open);
        Assert.All(open, id => Assert.Empty(GrandTour.Requirement(Deck(id))));
    }

    [Fact]
    public void Every_empire_is_a_starting_deck()
    {
        Assert.All(GrandTour.Then.Where(d => d.Kind == TourDeckKind.Empire), d => Assert.Empty(GrandTour.Requirement(d)));
    }

    [Fact]
    public void An_empire_win_opens_the_decks_under_it()
    {
        Assert.Equal([Deck("rom117")], GrandTour.Requirement(Deck("pompeii")));
        Assert.True(GrandTour.HasVisa(Deck("pompeii"), WonOn(TileSet.RomanEmpire)));
        Assert.Equal("Win a game on Roman Empire to get a visa for Pompeii.", GrandTour.VisaNeeded(TileSet.Pompeii, WonOn()));
    }

    [Fact]
    public void Todays_wins_open_nothing_in_the_past()
    {
        TileSet[] everything = [.. GrandTour.Decks.Where(d => d.TileSet is not null).Select(d => d.TileSet!.Value)];

        Assert.False(GrandTour.HasVisa(Deck("pompeii"), WonOn(everything)));
        Assert.False(GrandTour.CanPlay(TileSet.Pompeii, WonOn(everything), played: _ => false));
    }

    [Fact]
    public void Every_deck_is_built_and_a_city_under_an_empire_needs_a_win_on_it()
    {
        Assert.Empty(GrandTour.Then.Where(d => d.Kind != TourDeckKind.Region && d.TileSet is null).Select(d => d.Id));
        Assert.False(GrandTour.HasVisa(Deck("athens430"), WonOn()));
        Assert.True(GrandTour.HasVisa(Deck("athens430"), WonOn(Deck("greece431").TileSet!.Value)));
    }

    [Fact]
    public void The_trees_never_share_a_lookup()
    {
        Assert.Equal(TourEra.Then, GrandTour.For(TileSet.Pompeii)!.Era);
        Assert.True(GrandTour.IsThen(TileSet.HannibalsMarch));
        Assert.False(GrandTour.IsThen(TileSet.Rome));
        Assert.Null(GrandTour.For("pompeii"));
        Assert.Null(GrandTour.For("rom117"));
        Assert.Equal(TourDeckKind.Continent, GrandTour.For("eu")!.Kind);
        Assert.Equal(TourDeckKind.Region, GrandTour.ForThen("eu")!.Kind);
    }

    [Fact]
    public void Each_built_deck_is_playable_as_its_kind()
    {
        foreach (var deck in GrandTour.Then.Where(d => d.TileSet is not null))
        {
            var tileSet = deck.TileSet!.Value;
            switch (deck.Kind)
            {
                case TourDeckKind.Empire:
                    Assert.NotNull(EmpireDecks.For(tileSet));
                    break;
                case TourDeckKind.City:
                    Assert.NotNull(DestinationDecks.For(tileSet));
                    break;
                case TourDeckKind.Trail:
                    Assert.Equal(RouteDeckKind.Trail, RouteDecks.For(tileSet)!.Kind);
                    break;
                case TourDeckKind.Journey:
                    Assert.Equal(RouteDeckKind.Journey, RouteDecks.For(tileSet)!.Kind);
                    break;
                default:
                    Assert.Fail($"{deck.Id} is a {deck.Kind}");
                    break;
            }
        }
    }

    [Fact]
    public void Empire_codes_are_never_a_country_code()
    {
        var countries = new[] { NorthAmericaDeck.DistinctTiles, SouthAmericaDeck.DistinctTiles, EuropeDeck.DistinctTiles, AfricaDeck.DistinctTiles, AsiaDeck.DistinctTiles, OceaniaDeck.DistinctTiles }
            .SelectMany(d => d).Select(t => t.ISO).ToHashSet();

        Assert.All(EmpireDecks.All, e => Assert.Empty(e.DistinctTiles.Select(t => t.ISO).Where(countries.Contains)));
    }

    [Fact]
    public void Todays_achievement_hints_leave_out_the_past()
    {
        var hints = AchievementBook.Hints;

        Assert.DoesNotContain(TileSet.Pompeii, hints.EarlyBird);
        Assert.DoesNotContain(TileSet.Pompeii, hints.NightOwl);
        Assert.DoesNotContain(hints.DawnToDusk, p => p.TileSet == TileSet.Pompeii);
    }
}
