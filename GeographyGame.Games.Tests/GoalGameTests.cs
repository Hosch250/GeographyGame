using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;

namespace GeographyGame.Games.Tests;

public class GoalGameTests
{
    private static GameDriver Europe(int players = 2, bool goals = true) => new(players, EuropeDeck.Tiles, TileSet.Europe, goals: goals);

    private static Dictionary<string, Tile> Tiles => EuropeDeck.DistinctTiles.ToDictionary(t => t.ISO);

    /// <summary>A linked route across Europe: Portugal to Estonia.</summary>
    private static Tile[] Westward()
    {
        var tiles = Tiles;
        Tile[] route = [.. new[] { "PRT", "ESP", "FRA", "BEL", "NLD", "DEU", "POL", "LTU", "LVA", "EST" }.Select(c => tiles[c])];
        Assert.True(Game.IsWinningRoute(route));
        return route;
    }

    private static DealtGoal Goal(string id, string knob) => new(id, knob);

    private static readonly DealtGoal[][] TwoOffers =
    [
        [Goal("peak", "5,000 m"), Goal("coffee", "1 place"), Goal("zones", "4")],
        [Goal("summits", "1,000 m"), Goal("oil", "1 place"), Goal("festivals", "6")],
    ];

    private static void Choose(GameDriver driver, int seat, string goal) =>
        driver.Act(seat, GameEventType.ChooseGoal, new ChooseGoalEvent(goal));

    private static void Expect(string message, Action act) => Assert.Equal(message, Assert.Throws<GameRuleException>(act).Message);

    // --- Turning goals on

    [Fact]
    public void GoalCardsAreOnlyForContinentDecks()
    {
        Expect("Goal cards are only played on continent decks",
            () => new GameDriver(2, DestinationDecks.For(TileSet.Tokyo)!.NewDeck(), TileSet.Tokyo, joinTemplates: [0], goals: true));

        var tokyo = new GameDriver(2, DestinationDecks.For(TileSet.Tokyo)!.NewDeck(), TileSet.Tokyo, joinTemplates: [0]);
        Assert.DoesNotContain(GameEventType.SetGoals, tokyo.Game.AvailableActions(tokyo.PlayerIds[0]));
        Expect("Goal cards are only played on continent decks", () => tokyo.Act(0, GameEventType.SetGoals, new SetGoalsEvent(true)));
    }

    [Fact]
    public void OnlyTheHostTurnsGoalsOnOrOffBeforeTheStart()
    {
        var driver = Europe(goals: false);
        Assert.Contains(GameEventType.SetGoals, driver.Game.AvailableActions(driver.PlayerIds[0]));
        Assert.DoesNotContain(GameEventType.SetGoals, driver.Game.AvailableActions(driver.PlayerIds[1]));
        Expect("Only the host can turn goal cards on or off", () => driver.Act(1, GameEventType.SetGoals, new SetGoalsEvent(true)));

        driver.Act(0, GameEventType.SetGoals, new SetGoalsEvent(true));
        Assert.True(driver.Game.GoalsOn);
        driver.Act(0, GameEventType.SetGoals, new SetGoalsEvent(false));
        Assert.False(driver.Game.GoalsOn);
        driver.Act(0, GameEventType.SetGoals, new SetGoalsEvent(true));

        driver.Start();
        Expect("Game has already started", () => driver.Act(0, GameEventType.SetGoals, new SetGoalsEvent(false)));
    }

    [Fact]
    public void AGameWithoutGoalsDealsNone()
    {
        var driver = Europe(goals: false);
        driver.Start();
        Assert.All(driver.Game.Players, p => Assert.Null(p.GoalOffer));
        Assert.Equal([GameEventType.DrawTile], driver.Game.AvailableActions(driver.PlayerIds[0]));
        Expect("Goal cards are off in this game", () => Choose(driver, 0, "peak"));
    }

    // --- The deal

    [Fact]
    public void TheStartDealsThreeGoalsToEachPlayerAndStoresThem()
    {
        var driver = Europe(players: 4);
        driver.Start();

        var offers = driver.Game.Players.Select(p => p.GoalOffer!).ToArray();
        Assert.True(GoalDeal.FollowsTheRules(TileSet.Europe, [.. offers.Select(o => o.Select(g => g.Id).ToArray())]));
        Assert.All(offers.SelectMany(o => o), g => Assert.Equal(GoalCards.For(TileSet.Europe, g.Id)!.Card.Knobs[GoalCards.For(TileSet.Europe, g.Id)!.Knob].Label, g.Knob));

        var stored = driver.Stored.Last().Data.FromJsonDocument<StartGameEvent>();
        Assert.Equal(offers.Select(o => o.ToList()), stored.Goals!.Select(o => o.ToList()));

        var replay = driver.Replay();
        Assert.Equal(offers.Select(o => o.ToList()), replay.Players.Select(p => p.GoalOffer!.ToList()));
    }

    [Fact]
    public void AStoredDealKeepsItsKnobsWhateverTheTuningSaysNow()
    {
        var driver = Europe();
        driver.StartWith([[Goal("peak", "2,000 m"), Goal("coffee", "3 places"), Goal("zones", "6")], TwoOffers[1]]);
        Choose(driver, 0, "peak");
        Assert.Equal("A highest point over 2,000 m", driver.Game.GoalOf(driver.Game.Players[0])!.Rule);
    }

    [Fact]
    public void AStoredDealNamingAnUnknownCardIsRefused()
    {
        var driver = Europe();
        Assert.Throws<InvalidOperationException>(() => driver.StartWith([[Goal("young", "1 place"), Goal("coffee", "1 place"), Goal("zones", "4")], TwoOffers[1]]));
        Assert.Throws<InvalidOperationException>(() => driver.StartWith([TwoOffers[0]]));
    }

    // --- Choosing

    [Fact]
    public void EveryoneChoosesBeforeTheirFirstDrawInAnyOrder()
    {
        var driver = Europe();
        driver.StartWith(TwoOffers);
        var game = driver.Game;

        Assert.All(driver.PlayerIds, id => Assert.Equal([GameEventType.ChooseGoal], game.AvailableActions(id)));
        Expect("Choose your goal before you draw", () => driver.Act(0, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck)));

        Choose(driver, 1, "oil"); // not their turn: choosing is for everyone at once
        Assert.Equal([GameEventType.ChooseGoal], game.AvailableActions(driver.PlayerIds[0]));
        Assert.Empty(game.AvailableActions(driver.PlayerIds[1]));

        Expect("Choose one of the three goals you were dealt", () => Choose(driver, 0, "oil"));
        Choose(driver, 0, "zones");
        Expect("You have already chosen your goal, and it can't be changed", () => Choose(driver, 0, "peak"));

        Assert.Equal([GameEventType.DrawTile], game.AvailableActions(driver.PlayerIds[0]));
        driver.Act(0, GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        Assert.Equal("zones", game.Players[0].Goal!.Id);
    }

    [Fact]
    public void NoOneButTheChooserSeesWhichGoalTheyKept()
    {
        var driver = Europe();
        driver.StartWith(TwoOffers);
        Choose(driver, 0, "coffee");

        var chose = driver.Game.Activity.Last();
        Assert.Equal(ActivityType.ChoseGoal, chose.Type);
        Assert.Equal("coffee", chose.ForViewer(driver.PlayerIds[0]).Goal);
        Assert.Null(chose.ForViewer(driver.PlayerIds[1]).Goal);
        Assert.Equal(driver.PlayerIds[0], chose.ForViewer(driver.PlayerIds[1]).PlayerId);
    }

    // --- Winning

    [Fact]
    public void AFinishedRouteOnlyWinsIfItMeetsTheGoal()
    {
        var driver = Europe();
        driver.StartWith(TwoOffers);
        Choose(driver, 0, "peak");    // over 5,000 m: no place on the route has one
        Choose(driver, 1, "summits"); // 3 places over 1,000 m: Portugal (Pico), Spain, Germany, Poland (France has no highest point in the facts)
        var game = driver.Game;
        var route = Westward();

        route.CopyTo(game.Players[0].Tiles, 0);
        Assert.Null(game.WinningPlayer);
        Assert.True(game.RouteCompleteGoalUnmet(game.Players[0]));
        Assert.False(game.GoalProgressOf(game.Players[0])!.Met);
        Assert.Contains(GameEventType.DrawTile, game.AvailableActions(driver.PlayerIds[0]));

        route.CopyTo(game.Players[1].Tiles, 0);
        Assert.Same(game.Players[1], game.WinningPlayer);
        Assert.False(game.RouteCompleteGoalUnmet(game.Players[1]));
        var progress = game.GoalProgressOf(game.Players[1])!;
        Assert.True(progress.Met);
        Assert.Equal(["PRT", "ESP", "DEU", "POL"], progress.Counting);
    }

    [Fact]
    public void WithGoalsOffAnyFinishedRouteWins()
    {
        var driver = Europe(goals: false);
        driver.Start();
        Westward().CopyTo(driver.Game.Players[0].Tiles, 0);
        Assert.Same(driver.Game.Players[0], driver.Game.WinningPlayer);
        Assert.False(driver.Game.RouteCompleteGoalUnmet(driver.Game.Players[0]));
        Assert.Null(driver.Game.GoalProgressOf(driver.Game.Players[0]));
    }

    [Fact]
    public void ACompletingSwapCountsOnlyIfTheGoalIsMet()
    {
        var driver = Europe();
        driver.StartWith(TwoOffers);
        Choose(driver, 0, "peak");
        Choose(driver, 1, "summits");
        var game = driver.Game;
        var route = Westward();
        var tiles = Tiles;

        // everything but the last stop, which holds a place that doesn't link
        foreach (var p in game.Players)
        {
            route.CopyTo(p.Tiles, 0);
            p.Tiles[^1] = tiles["PRT"];
        }

        Assert.False(game.WouldComplete(game.Players[0], tiles["EST"]));
        Assert.True(game.WouldComplete(game.Players[1], tiles["EST"]));
    }

    // --- Bots

    [Theory]
    [InlineData(TileSet.Europe)]
    [InlineData(TileSet.Africa)]
    public void BotsKeepAGoalAndWinByMeetingItAndTheGameReplays(TileSet tileSet)
    {
        var deck = tileSet == TileSet.Europe ? EuropeDeck.Tiles : AfricaDeck.Tiles;
        var driver = new GameDriver(1, deck, tileSet, goals: true);
        foreach (var kind in new[] { BotKind.Basic, BotKind.Counting, BotKind.Basic })
            driver.Act(0, GameEventType.PlayerJoin, new PlayerJoinEvent(Guid.Empty, "", null, kind));
        driver.Start();
        var game = driver.Game;

        // the bots choose at once, whoever's turn it is; the person still has to
        for (var i = 0; i < 3; i++)
        {
            Assert.True(BotMoves.IsBotTurn(game));
            var choice = BotMoves.Next(game)!;
            Assert.Equal(GameEventType.ChooseGoal, choice.Type);
            driver.Apply(choice);
        }

        Assert.All(game.Players.Skip(1), p => Assert.NotNull(p.Goal));
        Assert.All(game.Players.Skip(1), p => Assert.Equal(p.GoalOffer!.Max(g => Game.CardOf(tileSet, g)!.Rate), Game.CardOf(tileSet, p.Goal!)!.Rate));
        Assert.False(BotMoves.IsBotTurn(game)); // the person's turn, and their goal to choose
        Assert.Null(BotMoves.Next(game));

        var moves = 0;
        while (game.WinningPlayer is null && moves++ < 40_000)
            driver.Apply(BotMoves.Next(game) ?? BotMoves.Next(game, playAs: BotKind.Counting)!);

        var winner = game.WinningPlayer;
        Assert.NotNull(winner);
        Assert.True(game.GoalProgressOf(winner)!.Met);
        Assert.Equal(GameDriver.Snapshot(game), GameDriver.Snapshot(driver.Replay()));
    }
}
