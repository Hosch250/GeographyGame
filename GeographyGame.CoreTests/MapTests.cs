using GeographyGame.Games;

namespace GeographyGame.CoreTests;

/// <summary>What has to be true of the decks whatever else changes in them.</summary>
public class MapTests
{
    /// <summary>The links of a new game's deck: each place's code, and the codes it links to.</summary>
    private static async Task<Dictionary<string, string[]>> LinksOf(TileSet tileSet)
    {
        await using var db = Table.Connect($"core-{Guid.NewGuid()}");
        var manager = new GameManager(db);
        var game = await manager.CreateGameAsync(tileSet, Guid.NewGuid(), "Player");
        var (record, _) = await manager.LoadGameAsync(game.Id);
        var created = record.Events.Single(e => e.EventType == (int)GameEventType.CreateGame).EventData!;
        return created.RootElement.GetProperty("Deck").EnumerateArray()
            .DistinctBy(t => t.GetProperty("ISO").GetString())
            .ToDictionary(t => t.GetProperty("ISO").GetString()!, t => t.GetProperty("BordersISOs").EnumerateArray().Select(b => b.GetString()!).ToArray());
    }

    [Fact]
    public async Task Every_link_in_every_deck_goes_both_ways()
    {
        var oneWay = new List<string>();
        foreach (var tileSet in Enum.GetValues<TileSet>())
        {
            var links = await LinksOf(tileSet);
            Assert.NotEmpty(links);
            oneWay.AddRange(
                from place in links
                from other in place.Value
                where other == place.Key || !links.TryGetValue(other, out var back) || !back.Contains(place.Key)
                select $"{tileSet}: {place.Key} to {other}");
        }

        Assert.Empty(oneWay);
    }

    [Theory]
    [InlineData(TileSet.Europe, "PRT", "ESP")]
    [InlineData(TileSet.Europe, "ESP", "FRA")]
    [InlineData(TileSet.Europe, "FRA", "DEU")]
    [InlineData(TileSet.NorthAmerica, "USA", "CAN")]
    [InlineData(TileSet.NorthAmerica, "USA", "MEX")]
    [InlineData(TileSet.SouthAmerica, "BRA", "ARG")]
    [InlineData(TileSet.Africa, "EGY", "SDN")]
    [InlineData(TileSet.Asia, "CHN", "MNG")]
    public async Task Countries_that_share_a_border_link(TileSet tileSet, string a, string b) =>
        Assert.Contains(b, (await LinksOf(tileSet))[a]);

    [Theory]
    [InlineData(TileSet.Europe, "PRT", "FRA")]
    [InlineData(TileSet.NorthAmerica, "CAN", "MEX")]
    [InlineData(TileSet.SouthAmerica, "BRA", "CHL")]
    [InlineData(TileSet.Africa, "EGY", "ZAF")]
    [InlineData(TileSet.Asia, "MNG", "IND")]
    public async Task Countries_far_apart_do_not_link(TileSet tileSet, string a, string b) =>
        Assert.DoesNotContain(b, (await LinksOf(tileSet))[a]);
}
