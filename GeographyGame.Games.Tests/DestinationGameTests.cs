using GeographyGame.Games.Decks;
using static GeographyGame.Games.Tests.GameDriver;

namespace GeographyGame.Games.Tests;

/// <summary>Playing a destination deck: templates, the deal and slot-checked swaps (design/half-day-rules.md).</summary>
public class DestinationGameTests
{
    private static readonly DestinationDeck Tokyo = DestinationDecks.For(TileSet.Tokyo)!;

    private static GameDriver NewTokyoGame(int playerCount = 4) => new(playerCount, Tokyo.NewDeck(), TileSet.Tokyo);

    private static string Codes(IEnumerable<Tile> tiles) => string.Join(",", tiles.Select(t => t.ISO).Order());

    [Fact]
    public void EveryDestinationDeckIsRegisteredWithThreeTemplatesOfEqualLength()
    {
        Assert.Equal(DestinationDecks.All.Count, DestinationDecks.All.Select(d => d.TileSet).Distinct().Count());
        Assert.All(DestinationDecks.All, deck =>
        {
            Assert.Equal(deck, DestinationDecks.For(deck.TileSet));
            Assert.Equal(3, deck.Templates.Count);
            Assert.All(Enumerable.Range(0, 3), t => Assert.Equal(deck.RouteLength, deck.SlotsFor(t).Length));
        });
        Assert.Null(DestinationDecks.For(TileSet.Europe));
    }

    [Fact]
    public void SlotsFollowTheTemplate()
    {
        // Tokyo template A: 8 days, full on days 3 and 7 (0-based 2 and 6)
        Assert.Equal([2, 6], Tokyo.Templates[0]);
        Assert.Equal(
            [DaySlot.Am, DaySlot.Pm, DaySlot.Am, DaySlot.Pm, DaySlot.Full, DaySlot.Am, DaySlot.Pm, DaySlot.Am, DaySlot.Pm, DaySlot.Am, DaySlot.Pm, DaySlot.Full, DaySlot.Am, DaySlot.Pm],
            Tokyo.SlotsFor(0));
    }

    [Fact]
    public void PlayersPickTemplatesBeforeTheStartAndFillTheirRoutesByThem()
    {
        var driver = NewTokyoGame(3);
        Assert.Contains(GameEventType.ChooseTemplate, driver.Game.AvailableActions(driver.PlayerIds[1]));

        driver.Act(1, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 2));
        driver.Act(2, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 1));
        driver.Act(2, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 0));
        driver.Start();

        // the routes start empty: the players take turns drawing and placing, as in a continent game
        var game = driver.Game;
        Assert.Equal([0, 2, 0], game.Players.Select(p => p.Template));
        Assert.All(game.Players, player =>
        {
            Assert.Equal(Tokyo.SlotsFor(player.Template!.Value), player.Slots);
            Assert.All(player.Tiles, Assert.Null);
        });
        Assert.All(game.Discards, Assert.Empty);

        driver.SeedAll();
        Assert.All(game.Players, player =>
            Assert.All(Enumerable.Range(0, player.Tiles.Length), i => Assert.True(Tokyo.FitsSlot(player.Tiles[i]!, player.Slots![i]))));

        // seeding reveals the discard piles, and the first player draws
        Assert.All(game.Discards, pile => Assert.Single(pile));
        Assert.Equal([GameEventType.DrawTile], game.AvailableActions(driver.PlayerIds[0]));
        Assert.Contains(game.Activity, a => a.Type == ActivityType.ChoseTemplate && a.Template == 2);
    }

    [Fact]
    public void PlayersAfterTheHostPickATemplateToJoin()
    {
        var driver = NewTokyoGame(1);
        var joiner = Guid.NewGuid();

        Assert.Throws<GameRuleException>(() => driver.Join(joiner, null));
        Assert.Throws<GameRuleException>(() => driver.Join(joiner, 3));
        Assert.Single(driver.Game.Players);

        driver.Join(joiner, 2);
        Assert.Equal([null, 2], driver.Game.Players.Select(p => p.Template));
        Assert.Contains(driver.Game.Activity, a => a.Type == ActivityType.Joined && a.Template == 2);

        // joiners can still change their mind before the start
        driver.Act(0, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 1));
        Assert.Equal([1, 2], driver.Game.Players.Select(p => p.Template));

        var continent = new GameDriver(1, Fillers("T", 30));
        Assert.Throws<GameRuleException>(() => continent.Join(Guid.NewGuid(), 0));
    }

    [Fact]
    public void GamesStoredBeforeJoinersPickedATemplateStillReplay()
    {
        var driver = NewTokyoGame(1);
        var stored = new GameEvent(Guid.NewGuid(), GameEventType.PlayerJoin, new PlayerJoinEvent(default, "Old").ToJsonDocument());

        var game = driver.Replay();
        EventApplier.Apply(game, stored, isReplay: true);

        Assert.Equal(2, game.Players.Count);
        Assert.Null(game.Players[1].Template);
    }

    [Fact]
    public void ThePlayerChoosesWhichSlotEachTileGoesIn()
    {
        var driver = NewTokyoGame(2);
        driver.Start();
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));

        var player = driver.Game.CurrentPlayer;
        var held = player.TileInHand!;
        var slots = player.Slots!;
        var fitting = Enumerable.Range(0, slots.Length).Where(i => Tokyo.FitsSlot(held, slots[i])).ToList();
        var misfit = Array.FindIndex(slots, s => !Tokyo.FitsSlot(held, s));
        Assert.Equal([GameEventType.PlayTile], driver.Game.AvailableActions(player.Id));

        var error = Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(misfit)));
        Assert.Contains(held.Name, error.Message);

        // any empty slot the tile fits, not just the first
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(fitting[^1]));
        Assert.Equal(held, player.Tiles[fitting[^1]]);
        Assert.Equal(1, driver.Game.Players.Sum(p => p.Tiles.Count(t => t is not null)));
        Assert.Equal(1, driver.Game.CurrentPlayerIndex);
    }

    [Fact]
    public void ADrawSetsAsideTilesThatFitNoEmptySlotAndALaterDrawThatFitsTakesThemFirst()
    {
        // both players use template A, with two full days
        var pool = Tokyo.NewDeck();
        Tile Take(Func<Tile, bool> match)
        {
            var tile = pool.First(match);
            pool.Remove(tile);
            return tile;
        }

        bool Half(Tile t) => !Tokyo.IsFullDay(t);
        var (f0, h0, f1, h1, f2, h2) = (Take(Tokyo.IsFullDay), Take(Half), Take(Tokyo.IsFullDay), Take(Half), Take(Tokyo.IsFullDay), Take(Half));
        var driver = new GameDriver(2, [f0, h0, f1, h1, f2, h2, .. pool], TileSet.Tokyo);
        driver.Start();

        void DrawAndPlace()
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(driver.FirstEmptySlotForHand()));
        }

        // player 0 fills both full days with f0 and f1; player 1 places h0 and h1
        for (var i = 0; i < 4; i++)
        {
            DrawAndPlace();
        }

        // f2 fits none of player 0's empty slots, so it is set aside and they get h2
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        Assert.Equal(h2, driver.Game.CurrentPlayer.TileInHand);
        Assert.Equal([f2], driver.Game.SetAside);
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(driver.FirstEmptySlotForHand()));

        // player 1 still has a full day open, so their draw takes f2
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        Assert.Equal(f2, driver.Game.CurrentPlayer.TileInHand);
        Assert.Empty(driver.Game.SetAside);
    }

    [Fact]
    public void SeedingKeepsEveryTileAndShufflesTheSetAsideOnesBackIn()
    {
        var deck = Tokyo.NewDeck();
        var driver = new GameDriver(4, deck, TileSet.Tokyo);
        driver.Start();
        driver.SeedAll();

        var game = driver.Game;
        Assert.Empty(game.SetAside);
        var everywhere = game.Players.SelectMany(p => p.Tiles!).Concat(game.Deck).Concat(game.Discards.SelectMany(d => d));
        Assert.Equal(Codes(deck), Codes(everywhere!));
    }

    [Fact]
    public void ReplayAfterSeedingIsDeterministic()
    {
        var driver = NewTokyoGame();
        driver.Act(3, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 1));
        driver.Start();
        driver.SeedAll();
        for (var turn = 0; turn < 6; turn++)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
        }

        var replayed = driver.Replay();
        Assert.Equal(Snapshot(driver.Game), Snapshot(replayed));
        Assert.Equal(driver.Game.Players.Select(p => p.Slots), replayed.Players.Select(p => p.Slots));
    }

    [Fact]
    public void TheClientCannotChooseTheDeckAfterSeeding()
    {
        var driver = NewTokyoGame(2);
        driver.Start();
        while (true)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            if (driver.Game.PlayEndsSeeding())
            {
                break;
            }

            driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(driver.FirstEmptySlotForHand()));
        }

        var forged = Fillers("FORGED", 3);
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(driver.FirstEmptySlotForHand(), forged));

        var stored = driver.Stored.Last().Data.FromJsonDocument<PlayTileEvent>();
        Assert.NotNull(stored.DeckAfterSeeding);
        Assert.DoesNotContain(stored.DeckAfterSeeding, t => t.ISO.StartsWith("FORGED"));
    }

    [Fact]
    public void ASwapMustFitTheSlot()
    {
        var driver = NewTokyoGame(2);
        driver.Start();
        driver.SeedAll();
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));

        var player = driver.Game.CurrentPlayer;
        var held = player.TileInHand!;
        var slots = player.Slots!;
        var misfit = Array.FindIndex(slots, s => !Tokyo.FitsSlot(held, s));
        var fit = Array.FindIndex(slots, s => Tokyo.FitsSlot(held, s));

        var error = Assert.Throws<GameRuleException>(() => driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(misfit)));
        Assert.Contains(held.Name, error.Message);
        Assert.Same(held, player.TileInHand);

        var replaced = player.Tiles[fit];
        driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(fit));
        Assert.Same(held, player.Tiles[fit]);
        Assert.Same(replaced, player.TileInHand);
    }

    [Fact]
    public void AMorningOnlyPlaceDoesNotFitAnAfternoon()
    {
        var market = Tokyo.DistinctTiles.First(t => t.ISO == "TSU");
        var night = Tokyo.DistinctTiles.First(t => t.ISO == "DOM");
        var fullDay = Tokyo.DistinctTiles.First(t => Tokyo.IsFullDay(t));

        Assert.True(Tokyo.FitsSlot(market, DaySlot.Am));
        Assert.False(Tokyo.FitsSlot(market, DaySlot.Pm));
        Assert.False(Tokyo.FitsSlot(night, DaySlot.Am));
        Assert.True(Tokyo.FitsSlot(night, DaySlot.Pm));
        Assert.True(Tokyo.FitsSlot(fullDay, DaySlot.Full));
        Assert.False(Tokyo.FitsSlot(fullDay, DaySlot.Am));
        Assert.False(Tokyo.FitsSlot(market, DaySlot.Full));
    }

    [Fact]
    public void TemplatesAreLockedOnceTheGameStarts()
    {
        var driver = NewTokyoGame(2);
        driver.Start();

        Assert.Throws<GameRuleException>(() => driver.Act(1, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 1)));
        Assert.DoesNotContain(GameEventType.ChooseTemplate, driver.Game.AvailableActions(driver.PlayerIds[1]));
    }

    [Fact]
    public void TemplatesMustExistAndOnlyDestinationGamesHaveThem()
    {
        var tokyo = NewTokyoGame(2);
        Assert.Throws<GameRuleException>(() => tokyo.Act(0, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 3)));

        var continent = new GameDriver(2, Fillers("T", 30));
        Assert.DoesNotContain(GameEventType.ChooseTemplate, continent.Game.AvailableActions(continent.PlayerIds[0]));
        Assert.Throws<GameRuleException>(() => continent.Act(0, GameEventType.ChooseTemplate, new ChooseTemplateEvent(default, 0)));
    }

    [Fact]
    public void SeedingStopsWhenNoTileLeftFitsTheRoute()
    {
        var driver = new GameDriver(2, [.. Tokyo.NewDeck().Take(20)], TileSet.Tokyo);
        driver.Start();

        var error = Assert.Throws<GameRuleException>(driver.SeedAll);
        Assert.Equal("There are no tiles left that fit your route", error.Message);
    }
}
