using GeographyGame.Games.Achievements;
using GeographyGame.Games.Decks;
using static GeographyGame.Games.Tests.GameDriver;

namespace GeographyGame.Games.Tests;

/// <summary>Replaying games for what the achievements look at, and the achievements a player's games earn.</summary>
public class AchievementTests
{
    private static readonly Guid Rowan = Guid.NewGuid(), Ash = Guid.NewGuid(), Bea = Guid.NewGuid(), Cy = Guid.NewGuid();
    private static DateTime clock = new(2026, 3, 1, 12, 0, 0, DateTimeKind.Utc);

    /// <summary>Ten tiles with these codes, each bordering the next, plus any extra borders given per code.</summary>
    private static List<Tile> ChainOf(string[] isos, Dictionary<string, string[]>? extra = null) =>
        isos.Select((iso, i) => new Tile(
            $"Place {iso}",
            iso,
            1,
            [.. new[] { i - 1, i + 1 }.Where(n => n >= 0 && n < isos.Length).Select(n => isos[n]), .. extra?.GetValueOrDefault(iso) ?? []]))
            .ToList();

    /// <summary>A deck where seeding deals the player at <paramref name="winner"/> the chain in order; the others get fillers.</summary>
    private static List<Tile> DealsChain(List<Tile> chain, int players, int winner = 0)
    {
        var deck = new List<Tile>();
        for (var round = 0; round < Game.HandSize; round++)
        {
            for (var p = 0; p < players; p++)
            {
                deck.Add(p == winner ? chain[round] : Filler($"F{p}-{round}"));
            }
        }
        deck.AddRange(Fillers("X", 8));
        return deck;
    }

    /// <summary>Replays the driver's events a minute apart, ending later than any game reviewed before.</summary>
    private static GameReview Review(GameDriver driver)
    {
        var events = driver.Stored.Select(e => (e, clock = clock.AddMinutes(1))).ToList();
        clock = clock.AddDays(1);
        return GameReview.Of(driver.Game.Id, events)!;
    }

    /// <summary>A game the player at <paramref name="winner"/> wins while seeding, with <paramref name="chain"/>.</summary>
    private static GameReview Won(Guid[] players, int winner = 0, TileSet tileSet = TileSet.Europe, List<Tile>? chain = null, GameMode mode = GameMode.GrandTour)
    {
        var driver = new GameDriver(players.Length, DealsChain(chain ?? Chain("C"), players.Length, winner), tileSet, playerIds: players, mode: mode);
        driver.Start();
        driver.SeedAll();
        Assert.Equal(players[winner], driver.Game.WinningPlayer?.Id);
        return Review(driver);
    }

    /// <summary>A game <paramref name="people"/>[0] hosts and wins while seeding, with <paramref name="bots"/> Basic bots in the seats after the people.</summary>
    private static GameReview WonWithBots(Guid[] people, int bots)
    {
        var driver = new GameDriver(people.Length, DealsChain(Chain("C"), people.Length + bots), TileSet.Europe, playerIds: people);
        for (var i = 0; i < bots; i++)
        {
            driver.Act(0, GameEventType.PlayerJoin, new PlayerJoinEvent(Guid.Empty, "", null, Bots.BotKind.Basic));
        }
        driver.Start();
        // as SeedAll, acting for whoever's turn it is: the driver only knows the people's ids
        void Act(GameEventType type, object data) => driver.Apply(new GameEvent(driver.Game.CurrentPlayer.Id, type, data.ToJsonDocument()));
        while (driver.Game.Players.Any(p => p.IsSeeding) && driver.Game.WinningPlayer is null)
        {
            Act(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            Act(GameEventType.PlayTile, new PlayTileEvent(driver.FirstEmptySlotForHand()));
        }
        Assert.Equal(people[0], driver.Game.WinningPlayer?.Id);
        return Review(driver);
    }

    private static AchievementBook Book(Guid player, params GameReview[] games) => AchievementBook.For(player, games, _ => false);

    private static string[] Ids(AchievementBook book) => [.. book.Earned.Select(e => e.Deck is { } deck ? $"{e.Id}:{deck}" : e.Id)];

    [Fact]
    public void AReviewKnowsTheWinnerWhenTheGameEndedAndEachPlayersRoute()
    {
        var review = Won([Rowan, Ash]);

        Assert.Equal(Rowan, review.Winner);
        Assert.Equal(Rowan, review.Host);
        Assert.NotNull(review.FinishedOn);
        Assert.Equal(9, review.Players[0].Links);
        Assert.All(review.Players, p => Assert.Equal(0, p.Takes));
    }

    [Fact]
    public void AReviewCountsTakesFromTheDiscardsAndTheTileThatWouldHaveWon()
    {
        // Rowan is dealt C0-C8 and a filler, so C9 completes their route; Ash gets fillers
        var chain = Chain("C");
        var deck = DealsChain([.. chain[..9], Filler("F0-9")], 2);
        deck.InsertRange(20 + 3, [chain[9]]); // after the deal and the three tiles that open the discard piles
        var driver = new GameDriver(2, deck, TileSet.Europe, playerIds: [Rowan, Ash]);
        driver.Start();
        driver.SeedAll();

        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
        Assert.Equal("C9", driver.Game.CurrentPlayer.TileInHand?.ISO);
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));
        driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Discard1));
        driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(DiscardToEnum.Discard1));

        var review = Review(driver);
        Assert.Null(review.FinishedOn);
        Assert.Equal("C9", review.Players[0].DiscardedWinner?.ISO);
        Assert.Equal(1, review.Players[0].TurnsWithFullRoute);
        Assert.Equal(1, review.Players[1].Takes);
        Assert.Null(review.Players[1].DiscardedWinner);
        Assert.Equal(1, review.Players[1].TurnsWithFullRoute);
        // Rowan has 8 links and Ash none; checked after each of their own turns
        Assert.Equal(0, review.Players[0].MostBehind);
        Assert.Equal(8, review.Players[1].MostBehind);
    }

    [Fact]
    public void AWinEarnsTheFirstStampAndTheWinningAchievementsALossOnlyTheStamp()
    {
        var game = Won([Rowan, Ash, Bea, Cy]);

        Assert.Equal(["first", "clean", "express", "house", "offbeat:Europe"], Ids(Book(Rowan, game))); // the test chain has one copy of each place
        Assert.Equal(["first"], Ids(Book(Ash, game)));
        Assert.All(Book(Rowan, game).Earned, e => Assert.Equal((game.Id, game.FinishedOn), (e.GameId, (DateTime?)e.On)));
    }

    [Fact]
    public void FreePlayGamesAndGamesStillGoingEarnNothing()
    {
        Assert.Empty(Book(Rowan, Won([Rowan, Ash], mode: GameMode.FreePlay)).Earned);

        var going = new GameDriver(2, Fillers("F", 40), TileSet.Europe, playerIds: [Rowan, Ash]);
        going.Start();
        Assert.Empty(Book(Rowan, Review(going)).Earned);
    }

    [Fact]
    public void HomeTurfTiersAreEarnedOnceForEachDeckAndAnotherDeckStartsTheCountAgain()
    {
        var games = new List<GameReview>();
        for (var i = 0; i < 3; i++)
        {
            games.Add(Won([Rowan, Ash], winner: 1));
        }
        games.Add(Won([Rowan, Ash], winner: 1, tileSet: TileSet.Asia));
        games.Add(Won([Rowan, Ash], winner: 1, tileSet: TileSet.Europe));
        games.Add(Won([Rowan, Ash], winner: 1, tileSet: TileSet.Europe));

        var book = Book(Rowan, [.. games]);
        Assert.Equal(["first", "local:Europe", "host"], Ids(book)); // Rowan hosted all six
        Assert.Equal("3 Europe games in a row", book.Earned[1].Why);
        Assert.Equal(games[2].Id, book.Earned[1].GameId);

        // the run on Europe is 2: Local is earned there already, so only Resident and Native count it
        Assert.DoesNotContain(book.Progress, p => p.Id == "local");
        Assert.Contains(new AchievementProgress("resident", 2, 5, TileSet.Europe), book.Progress);
        Assert.Contains(book.Progress, p => p.Id == "native" && p.Have == 2);
    }

    [Fact]
    public void ThreeWinsInARowAndProgressOnTheOthers()
    {
        var book = Book(Rowan, Won([Rowan, Ash]), Won([Rowan, Ash], tileSet: TileSet.Asia), Won([Rowan, Ash], tileSet: TileSet.Africa));

        Assert.Contains("roll", Ids(book));
        Assert.Contains(new AchievementProgress("globe", 3, 6), book.Progress);
        Assert.Contains(new AchievementProgress("regular", 3, 7), book.Progress);
        Assert.Contains(new AchievementProgress("host", 3, 5), book.Progress);
        // every destination deck of today and every continent: the count grows as decks are registered
        Assert.Contains(new AchievementProgress("full", 3, DestinationDecks.All.Count(d => !GrandTour.IsThen(d.TileSet)) + GrandTour.Continents.Count), book.Progress);
    }

    [Fact]
    public void ABorderChainOfLandlockedCountriesThroughSanMarinoWithACrossroads()
    {
        // every country landlocked, San Marino in it, and Austria given 8 borders
        string[] isos = ["SMR", "AUT", "CHE", "LIE", "CZE", "SVK", "HUN", "SRB", "MKD", "XKX"];
        var chain = ChainOf(isos, new() { ["AUT"] = ["DEU", "ITA", "SVN", "LIE", "CZE", "HUN"] });

        var book = Book(Rowan, Won([Rowan, Ash], chain: chain));

        Assert.Contains("land", Ids(book));
        Assert.Contains("vatican", Ids(book));
        Assert.Contains(book.Earned, e => e.Id == "big" && e.Why == "Place AUT has 8 borders");
        Assert.DoesNotContain("island", Ids(book));
    }

    [Fact]
    public void AWinThroughALoneSingleCopyPlaceIsOffTheBeatenTrackOnceForEachDeck()
    {
        // every place has two copies and 4 links, but Place C has one copy and 3 links, and Place E one copy and 2
        string[] isos = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
        var busy = ChainOf(isos, new() { ["A"] = ["Y", "Z", "W"], ["C"] = ["Z"], ["J"] = ["Y", "Z", "W"] })
            .Select(t => t with { CountInDeck = 2, BordersISOs = t.BordersISOs.Length < 4 && t.ISO is not ("C" or "E") ? [.. t.BordersISOs, "Y", "Z"] : t.BordersISOs })
            .Select(t => t.ISO is "C" or "E" ? t with { CountInDeck = 1 } : t)
            .ToList();

        var book = Book(Rowan, Won([Rowan, Ash], chain: busy), Won([Rowan, Ash], chain: busy), Won([Rowan, Ash], tileSet: TileSet.Asia, chain: busy));

        Assert.Equal(["offbeat:Europe", "offbeat:Asia"], Ids(book).Where(id => id.StartsWith("offbeat")));
        Assert.Equal("Place E: one copy, 2 links", book.Earned.First(e => e.Id == "offbeat").Why);
    }

    [Fact]
    public void PlacesWithTwoCopiesOrFourLinksAreNotOffTheBeatenTrack()
    {
        string[] isos = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
        var chain = ChainOf(isos, new() { ["A"] = ["Y", "Z", "W"], ["J"] = ["Y", "Z", "W"] })
            .Select(t => t.BordersISOs.Length < 4 ? t with { CountInDeck = 2 } : t)
            .ToList();

        Assert.DoesNotContain(Ids(Book(Rowan, Won([Rowan, Ash], chain: chain))), id => id.StartsWith("offbeat"));
    }

    [Fact]
    public void ThreeTransportLinksMakeAnIslandHopperButNotALandlockedRoute()
    {
        string[] isos = ["AUT", "$A", "CHE", "$B", "LIE", "$C", "CZE", "SVK", "HUN", "SRB"];

        var book = Book(Rowan, Won([Rowan, Ash], chain: ChainOf(isos)));

        Assert.Contains(book.Earned, e => e.Id == "island" && e.Why == "Place $A, Place $B and Place $C");
        Assert.DoesNotContain("land", Ids(book));
    }

    [Fact]
    public void BotsDoNotFillAFullHouseOrMakeAHostOrARival()
    {
        var full = WonWithBots([Rowan], bots: 3);
        Assert.Equal([null, Bots.BotKind.Basic, Bots.BotKind.Basic, Bots.BotKind.Basic], full.Players.Select(p => p.Bot));
        Assert.DoesNotContain("house", Ids(Book(Rowan, full)));
        Assert.Contains("house", Ids(Book(Rowan, Won([Rowan, Ash, Bea, Cy]))));

        // five hosted games against bots alone count for nothing; one person makes a game hosted
        var games = Enumerable.Range(0, 5).Select(_ => WonWithBots([Rowan], bots: 1)).ToArray();
        var book = AchievementBook.For(Rowan, games, _ => true); // even if a bot's id were signed up
        Assert.DoesNotContain("host", Ids(book));
        Assert.DoesNotContain("rival", Ids(book));
        Assert.Contains(new AchievementProgress("host", 1, 5), Book(Rowan, [.. games, WonWithBots([Rowan, Ash], bots: 1)]).Progress);
    }

    [Fact]
    public void FiveFinishedGamesWithTheSameSignedUpPlayerMakeARival()
    {
        var games = Enumerable.Range(0, 5).Select(_ => Won([Rowan, Ash, Bea])).ToArray();

        Assert.Contains("rival", Ids(AchievementBook.For(Rowan, games, id => id == Ash)));
        Assert.DoesNotContain("rival", Ids(AchievementBook.For(Rowan, games, _ => false)));
        Assert.Contains(new AchievementProgress("rival", 4, 5), AchievementBook.For(Rowan, games[..4], id => id == Ash).Progress);
    }

    [Fact]
    public void TheTripHintsComeFromTheDeckData()
    {
        var hints = AchievementBook.Hints;

        Assert.All(hints.EarlyBird, t => Assert.True(DestinationDecks.For(t)!.AmOnlyCodes.Count >= 2));
        Assert.All(hints.NightOwl, t => Assert.True(DestinationDecks.For(t)!.PmOnlyCodes.Count >= 2));
        Assert.NotEmpty(hints.DawnToDusk);
        Assert.All(hints.DawnToDusk, pair =>
        {
            var deck = DestinationDecks.For(pair.TileSet)!;
            var am = deck.DistinctTiles.Single(t => t.Name == pair.Morning);
            var pm = deck.DistinctTiles.Single(t => t.Name == pair.Evening);
            Assert.Contains(pm.ISO, am.BordersISOs);
        });
    }

    /// <summary>
    /// A two-player route game <see cref="Rowan"/> wins, filling the route slot by slot with the places
    /// <paramref name="prefer"/> ranks first wherever they fit. With <paramref name="weather"/>, Rowan draws a weather
    /// tile just before the last place, on a day other than the last slot's.
    /// </summary>
    private static GameReview WonRoute(TileSet tileSet, Func<Tile, bool> prefer, bool weather = false)
    {
        var deck = RouteDecks.For(tileSet)!;
        var pool = deck.NewDeck();
        Tile Take(Tile tile)
        {
            pool.Remove(tile);
            return tile;
        }

        // a backtracking search over the slots, as the route check doesn't count copies ahead
        var route = new Tile?[deck.RouteLength];
        var left = pool.Where(t => !deck.IsWeather(t)).GroupBy(t => t.ISO).ToDictionary(g => g.Key, g => g.Count());
        var kinds = pool.Where(t => !deck.IsWeather(t)).Distinct().OrderByDescending(prefer).ThenBy(t => t.ISO, StringComparer.Ordinal).ToList();
        bool Fill(int i)
        {
            if (i == route.Length)
            {
                return true;
            }
            var gone = left.Where(e => e.Value == 0).Select(e => e.Key).ToHashSet();
            foreach (var tile in kinds.Where(t => left[t.ISO] > 0 && deck.Fits(route, t, i, gone: gone)))
            {
                route[i] = tile;
                left[tile.ISO]--;
                if (Fill(i + 1))
                {
                    return true;
                }
                left[tile.ISO]++;
                route[i] = null;
            }
            return false;
        }
        Assert.True(Fill(0), $"{tileSet}: no route can be filled");
        foreach (var tile in route)
        {
            Take(tile!);
        }

        var storm = weather ? Take(pool.First(t => deck.IsWeather(t) && deck.PlaceOf(t).WeatherDay != deck.Slots[^1].Day)) : null;
        var fillers = pool.Where(t => !deck.IsWeather(t)).ToList();
        // three fillers are revealed onto the discard piles; then Rowan draws each place and Ash a filler to discard
        var order = fillers.Take(3).ToList();
        for (var i = 0; i < route.Length; i++)
        {
            if (storm is not null && i == route.Length - 1)
            {
                order.Add(storm);
            }
            order.Add(route[i]!);
            order.Add(fillers[3 + i]);
        }
        order.AddRange(fillers.Skip(3 + route.Length));

        var driver = new GameDriver(2, order, tileSet, playerIds: [Rowan, Ash]);
        driver.Start();
        for (var i = 0; i < route.Length; i++)
        {
            driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            if (storm is not null && i == route.Length - 1)
            {
                driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            }
            driver.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(i));
            if (i < route.Length - 1)
            {
                driver.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
                driver.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent((DiscardToEnum)(i % 3)));
            }
        }
        Assert.Equal(Rowan, driver.Game.WinningPlayer?.Id);
        return Review(driver);
    }

    /// <summary>
    /// A game <see cref="Rowan"/> wins on <paramref name="deck"/>: a route for a trail or journey, else a border chain,
    /// so not a destination deck, which deals a trip.
    /// </summary>
    private static GameReview WonOn(TourDeck deck) => RouteDecks.For(deck.TileSet!.Value) is not null
        ? WonRoute(deck.TileSet.Value, _ => true)
        : Won([Rowan, Ash], tileSet: deck.TileSet.Value);

    [Fact]
    public void ThenAndNowIsAHistoryDeckAndTodaysDeckForTheSamePlaceInEitherOrder()
    {
        // trails both: the Camino of 1140 and today's
        var then = GrandTour.ForThen("camino1140")!;
        var now = GrandTour.For(then.Today!)!;
        var other = GrandTour.ForThen("rom117")!;

        Assert.DoesNotContain("thenandnow", Ids(Book(Rowan, WonOn(other), WonOn(now))));
        Assert.Contains("thenandnow", Ids(Book(Rowan, WonOn(then), WonOn(now))));
        var book = Book(Rowan, WonOn(now), WonOn(then));
        Assert.Equal($"{then.Name}, after {now.Name}", book.Earned.Single(e => e.Id == "thenandnow").Why);
        // a loss on either doesn't count
        Assert.DoesNotContain("thenandnow", Ids(Book(Ash, WonOn(now), WonOn(then))));
    }

    [Fact]
    public void TimeTravellerIsAWinInEachEraOfTheTimeline()
    {
        Assert.Equal(1, AchievementBook.EraOf(-500));
        Assert.Equal(0, AchievementBook.EraOf(-501));
        Assert.Equal(5, AchievementBook.EraOf(1913));

        var oneEach = GrandTour.Then.Where(d => d.Kind == TourDeckKind.Empire)
            .GroupBy(d => AchievementBook.EraOf(d.Year!.Value)).OrderBy(g => g.Key).Select(g => WonOn(g.First())).ToArray();
        Assert.Equal(AchievementBook.Eras.Length, oneEach.Length);

        var five = Book(Rowan, oneEach[..^1]);
        Assert.DoesNotContain("timetraveller", Ids(five));
        Assert.Equal(5, five.Progress.Single(p => p.Id == "timetraveller").Have);
        Assert.Contains("timetraveller", Ids(Book(Rowan, oneEach)));
        // today's decks have no era
        Assert.DoesNotContain(Book(Rowan, Won([Rowan, Ash])).Progress, p => p.Id == "timetraveller" && p.Have > 0);
    }

    [Fact]
    public void WhereExactlyIsAWinWithThreeDebatedPlaces()
    {
        var debated = AchievementBook.Debated["hannibal"];
        var many = WonRoute(TileSet.HannibalsMarch, t => debated.Contains(t.ISO));
        var none = WonRoute(TileSet.HannibalsMarch, t => !debated.Contains(t.ISO));

        Assert.True(many.Players[0].Route.Count(t => debated.Contains(t!.ISO)) >= AchievementBook.DebatedNeed);
        Assert.True(none.Players[0].Route.Count(t => debated.Contains(t!.ISO)) < AchievementBook.DebatedNeed);
        Assert.Contains("whereexactly", Ids(Book(Rowan, many)));
        Assert.DoesNotContain("whereexactly", Ids(Book(Rowan, none)));
        Assert.DoesNotContain("whereexactly", Ids(Book(Ash, many)));
    }

    [Fact]
    public void EveryDebatedRouteCanBeWonWithThreeOfThem()
    {
        Assert.Equal(["alexander", "hannibal", "norse1000", "tenthousand"], AchievementBook.Debated.Keys.Order());
        Assert.All(AchievementBook.Debated, entry =>
        {
            var game = WonRoute(GrandTour.ForThen(entry.Key)!.TileSet!.Value, t => entry.Value.Contains(t.ISO));
            Assert.True(game.Players[0].Route.Count(t => entry.Value.Contains(t!.ISO)) >= AchievementBook.DebatedNeed, entry.Key);
            Assert.Contains("whereexactly", Ids(Book(Rowan, game)));
        });
    }

    [Fact]
    public void TheDebatedPlacesAreOnTheirDecks()
    {
        Assert.All(AchievementBook.Debated, entry =>
        {
            var deck = RouteDecks.For(GrandTour.ForThen(entry.Key)!.TileSet!.Value)!;
            Assert.All(entry.Value, code => Assert.Contains(deck.Places, p => p.Tile.ISO == code && !p.IsWeather));
            Assert.True(entry.Value.Count >= AchievementBook.DebatedNeed);
        });
    }

    [Fact]
    public void SnowedInIsWinningARouteAfterTheWeatherLockedADay()
    {
        var stormy = WonRoute(TileSet.IncaTrail, _ => true, weather: true);
        var calm = WonRoute(TileSet.IncaTrail, _ => true);

        Assert.Contains("snowedin", Ids(Book(Rowan, stormy)));
        Assert.DoesNotContain("snowedin", Ids(Book(Ash, stormy)));
        Assert.DoesNotContain("snowedin", Ids(Book(Rowan, calm)));
    }
}
