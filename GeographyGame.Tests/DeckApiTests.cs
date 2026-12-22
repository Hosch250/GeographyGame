using GeographyGame.Games;
using System.Net;
using System.Net.Http.Json;

namespace GeographyGame.Tests;

/// <summary>The deck explorer's data: every place once, with its copies, links and the deck's rules.</summary>
public class DeckApiTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private record TileView(string Name, string Iso, int CountInDeck, string[] BordersISOs);
    private record DeckView(int TileSet, TileView[] Tiles, object? Destination, object? Route);

    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    private async Task<DeckView> Get(TileSet tileSet)
    {
        var response = await api.Client(null).GetAsync($"/api/decks/{(int)tileSet}", Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        return (await response.Content.ReadFromJsonAsync<DeckView>(Ct))!;
    }

    [Theory]
    [InlineData(TileSet.Europe)]
    [InlineData(TileSet.Accra)]
    [InlineData(TileSet.AppalachianTrail)]
    public async Task A_deck_lists_each_place_once_and_needs_no_account(TileSet tileSet)
    {
        var deck = await Get(tileSet);

        Assert.Equal((int)tileSet, deck.TileSet);
        Assert.NotEmpty(deck.Tiles);
        Assert.Equal(deck.Tiles.Length, deck.Tiles.Select(t => t.Iso).Distinct().Count());
        Assert.All(deck.Tiles, t => Assert.True(t.CountInDeck >= 1));
    }

    [Fact]
    public async Task A_continent_has_no_trip_rules_a_city_has_its_trip_and_a_trail_its_stages()
    {
        var europe = await Get(TileSet.Europe);
        var accra = await Get(TileSet.Accra);
        var trail = await Get(TileSet.AppalachianTrail);

        Assert.Null(europe.Destination);
        Assert.Null(europe.Route);
        Assert.NotNull(accra.Destination);
        Assert.Null(accra.Route);
        Assert.NotNull(trail.Route);
        Assert.Contains(europe.Tiles, t => t.Iso == "FRA" && t.BordersISOs.Contains("ESP"));
    }

    [Fact]
    public async Task The_copies_add_up_to_the_deck_a_game_deals()
    {
        var deck = await Get(TileSet.Europe);

        Assert.Equal(Games.Decks.EuropeDeck.Tiles.Count, deck.Tiles.Sum(t => t.CountInDeck));
    }

    [Fact]
    public async Task An_unknown_deck_is_not_found()
    {
        var response = await api.Client(null).GetAsync("/api/decks/9999", Ct);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
