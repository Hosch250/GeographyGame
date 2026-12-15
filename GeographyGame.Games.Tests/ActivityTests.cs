using static GeographyGame.Games.Tests.GameDriver;

namespace GeographyGame.Games.Tests;

public class ActivityTests
{
    private static GameDriver StartedAndSeeded(int playerCount = 2, int extraTiles = 6)
    {
        var driver = new GameDriver(playerCount, Fillers("T", playerCount * Game.HandSize + 3 + extraTiles));
        driver.Start();
        driver.SeedAll();
        return driver;
    }

    private static List<ActivityType> Types(Game game) => game.Activity.Select(a => a.Type).ToList();

    [Fact]
    public void LobbyEventsAreRecordedInOrder()
    {
        var driver = new GameDriver(2, Fillers("T", 30));
        driver.Act(1, GameEventType.ChangeName, new ChangeNameEvent(default, "Ana"));
        driver.Start();

        Assert.Equal(
            [ActivityType.Created, ActivityType.Joined, ActivityType.Joined, ActivityType.Renamed, ActivityType.Started],
            Types(driver.Game));
        Assert.Equal(TileSet.NorthAmerica, driver.Game.Activity[0].Region);
        Assert.Equal(TileSet.NorthAmerica, driver.Game.TileSet);
        Assert.Equal(TileSet.NorthAmerica, driver.Replay().TileSet);

        var rename = driver.Game.Activity[3];
        Assert.Equal(driver.PlayerIds[1], rename.PlayerId);
        Assert.Equal("<Player 2>", rename.PreviousName);
        Assert.Equal("Ana", rename.PlayerName);
        Assert.Equal(Enumerable.Range(1, 5), driver.Game.Activity.Select(a => a.Seq));
    }

    [Fact]
    public void SeedingRecordsDrawsPlacementsAndTheReveal()
    {
        var driver = StartedAndSeeded();
        var activity = driver.Game.Activity;

        // the first seeding turn: player 0 draws the top tile and places it in the first stop
        var draw = activity.First(a => a.Type == ActivityType.DrewFromDeck);
        Assert.Equal(driver.PlayerIds[0], draw.PlayerId);
        Assert.Equal("T0", draw.Tile!.ISO);

        var place = activity.First(a => a.Type == ActivityType.PlacedTile);
        Assert.Equal(("T0", 0), (place.Tile!.ISO, place.Stop));
        Assert.Null(place.SwappedOut);

        Assert.Equal(2 * Game.HandSize, activity.Count(a => a.Type == ActivityType.PlacedTile));
        Assert.Equal(ActivityType.DiscardsRevealed, activity[^1].Type);
        Assert.Null(activity[^1].PlayerId);
    }

    [Fact]
    public void DiscardsAndTakesNameThePileAndTile()
    {
        var driver = StartedAndSeeded();
        var discardTop = driver.Game.Discards[1][^1];

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard2));
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(4));
        var swappedOut = driver.Game.CurrentPlayer.TileInHand!;
        // taking the only tile emptied Discard 2, and an empty pile must be refilled first
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard2));

        var (take, place, discard) = (driver.Game.Activity[^3], driver.Game.Activity[^2], driver.Game.Activity[^1]);
        Assert.Equal((ActivityType.TookFromDiscard, 1, discardTop.ISO), (take.Type, take.Pile!.Value, take.Tile!.ISO));
        Assert.Equal((ActivityType.PlacedTile, 4, discardTop.ISO, swappedOut.ISO), (place.Type, place.Stop!.Value, place.Tile!.ISO, place.SwappedOut!.ISO));
        Assert.Equal((ActivityType.Discarded, 1, swappedOut.ISO), (discard.Type, discard.Pile!.Value, discard.Tile!.ISO));
    }

    [Fact]
    public void OpponentsDoNotSeeDeckDrawsOrRouteChanges()
    {
        var driver = StartedAndSeeded();
        var actor = driver.PlayerIds[driver.Game.CurrentPlayerIndex];
        var opponent = driver.PlayerIds.First(id => id != actor);

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(2));
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));

        var (draw, place, discard) = (driver.Game.Activity[^3], driver.Game.Activity[^2], driver.Game.Activity[^1]);

        // the actor sees everything
        Assert.Same(draw, draw.ForViewer(actor));
        Assert.Same(place, place.ForViewer(actor));

        // opponents, and anyone not in the game, see that it happened but not what
        foreach (var viewer in new[] { opponent, Guid.NewGuid() })
        {
            var seenDraw = draw.ForViewer(viewer);
            Assert.Equal((ActivityType.DrewFromDeck, actor), (seenDraw.Type, seenDraw.PlayerId!.Value));
            Assert.Null(seenDraw.Tile);

            var seenPlace = place.ForViewer(viewer);
            Assert.Equal(ActivityType.PlacedTile, seenPlace.Type);
            Assert.Null(seenPlace.Tile);
            Assert.Null(seenPlace.SwappedOut);
            Assert.Null(seenPlace.Stop);

            // the discard lands face up, so it stays public
            Assert.Equal(discard, discard.ForViewer(viewer));
        }
    }

    [Fact]
    public void ReshuffleIsRecordedWithoutTheDeck()
    {
        var driver = StartedAndSeeded(extraTiles: 6);
        while (driver.Game.Deck.Count > 0)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
        }

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));

        Assert.Equal([ActivityType.DeckReshuffled, ActivityType.DrewFromDeck], Types(driver.Game)[^2..]);
        var reshuffle = driver.Game.Activity[^2];
        Assert.Null(reshuffle.PlayerId);
        Assert.Null(reshuffle.Tile);
    }

    [Fact]
    public void WinIsRecordedOnce()
    {
        var chain = Chain("C");
        var deck = new List<Tile>();
        for (var round = 0; round < Game.HandSize; round++)
        {
            deck.Add(chain[round]);
            deck.Add(Filler($"F{round}"));
        }
        deck.AddRange(Fillers("X", 6));

        var driver = new GameDriver(2, deck);
        driver.Start();
        driver.SeedAll();

        var wins = driver.Game.Activity.Where(a => a.Type == ActivityType.Won).ToList();
        Assert.Equal(driver.PlayerIds[0], Assert.Single(wins).PlayerId);
        Assert.Equal(ActivityType.Won, driver.Game.Activity[^1].Type);
    }

    [Fact]
    public void ReplayRebuildsTheSameActivity()
    {
        var driver = StartedAndSeeded();
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1));
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));

        static string Describe(Game game) => string.Join("\n", game.Activity.Select(a =>
            $"{a.Seq} {a.Type} {a.PlayerId} {a.PlayerName} {a.Pile} {a.Tile?.ISO} {a.SwappedOut?.ISO} {a.Stop} {a.PreviousName} {a.Region}"));

        Assert.Equal(Describe(driver.Game), Describe(driver.Replay()));
    }
}
