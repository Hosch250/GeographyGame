namespace GeographyGame.Games.Tests;

public class GrandTourTests
{
    private static TourDeck Deck(string id) => GrandTour.For(id)!;

    private static Func<TileSet, bool> WonOn(params TileSet[] tileSets) => tileSets.Contains;

    [Fact]
    public void Ids_are_unique()
    {
        Assert.Empty(GrandTour.Decks.GroupBy(d => d.Id).Where(g => g.Count() > 1).Select(g => g.Key));
    }

    [Fact]
    public void Every_parent_is_in_the_tree_and_every_line_of_parents_ends_at_a_continent()
    {
        void Climb(TourDeck deck, int depth)
        {
            Assert.True(depth < 10, $"{deck.Id} has a loop of parents");
            foreach (var parent in deck.Parents)
            {
                Assert.True(GrandTour.For(parent) is not null, $"{deck.Id} has an unknown parent {parent}");
                Climb(GrandTour.For(parent)!, depth + 1);
            }
        }

        Assert.All(GrandTour.Decks, d => Climb(d, 0));
    }

    [Fact]
    public void Continents_have_no_parents_and_every_other_deck_has_one()
    {
        Assert.All(GrandTour.Decks, d => Assert.Equal(d.Kind == TourDeckKind.Continent, d.Parents.Length == 0));
    }

    [Fact]
    public void Every_tile_set_is_one_built_deck_in_one_of_the_trees()
    {
        Assert.All(Enum.GetValues<TileSet>(), t => Assert.Single(GrandTour.Decks.Concat(GrandTour.Then), d => d.TileSet == t));
    }

    [Fact]
    public void A_new_traveller_holds_only_the_continents_visas()
    {
        var open = GrandTour.Decks.Where(d => !d.Planned && GrandTour.HasVisa(d, WonOn())).Select(d => d.Kind).Distinct();

        Assert.Equal([TourDeckKind.Continent], open);
    }

    [Fact]
    public void A_continent_win_opens_its_countries_and_a_country_win_opens_its_cities()
    {
        Assert.True(GrandTour.HasVisa(Deck("peru"), WonOn(TileSet.SouthAmerica)));
        Assert.False(GrandTour.HasVisa(Deck("cusco"), WonOn(TileSet.SouthAmerica)));
        Assert.True(GrandTour.HasVisa(Deck("cusco"), WonOn(TileSet.Peru)));
    }

    [Fact]
    public void Istanbul_needs_both_Europe_and_Asia()
    {
        Assert.False(GrandTour.HasVisa(Deck("istanbul"), WonOn(TileSet.Europe)));
        Assert.True(GrandTour.HasVisa(Deck("istanbul"), WonOn(TileSet.Europe, TileSet.Asia)));
        Assert.Equal("Win a game on Asia to get a visa for Istanbul.", GrandTour.VisaNeeded(TileSet.Istanbul, WonOn(TileSet.Europe)));
    }

    [Fact]
    public void A_city_under_a_built_country_needs_a_win_on_that_country()
    {
        Assert.False(Deck("usa").Planned);
        Assert.Equal(["usa"], Deck("losangeles").Parents);
        Assert.False(GrandTour.HasVisa(Deck("losangeles"), WonOn(TileSet.NorthAmerica)));
        Assert.True(GrandTour.HasVisa(Deck("losangeles"), WonOn(TileSet.USA)));
        Assert.Equal("Win a game on USA to get a visa for Los Angeles.", GrandTour.VisaNeeded(TileSet.LosAngeles, WonOn(TileSet.NorthAmerica)));
    }

    [Fact]
    public void A_deck_already_played_stays_playable()
    {
        Assert.True(GrandTour.CanPlay(TileSet.Cusco, WonOn(), played: t => t == TileSet.Cusco));
        Assert.False(GrandTour.CanPlay(TileSet.Cusco, WonOn(), played: _ => false));
    }
}
