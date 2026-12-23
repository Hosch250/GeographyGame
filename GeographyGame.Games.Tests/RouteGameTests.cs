using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Tests;

/// <summary>Trails and journeys: routes fill as the game goes, placed tiles stay put, weather locks a day.</summary>
public class RouteGameTests
{
    private static readonly RouteDeck Inca = RouteDecks.For(TileSet.IncaTrail)!;

    private static Tile T(string code) => Inca.Places.First(p => p.Tile.ISO == code).Tile;

    /// <summary>The classic trail, slot by slot: Km 82 to Machu Picchu.</summary>
    private static readonly string[] Classic = ["KMP", "PAT", "WAY", "DWP", "PAC", "RUN", "SAY", "CHA", "PHU", "INT", "WIN", "SUN", "MAC"];

    /// <summary>
    /// A two-player Inca Trail game. The first three tiles are revealed onto the discard piles; then the deck deals
    /// <paramref name="draws"/> in order, followed by the rest of the deck.
    /// </summary>
    private static GameDriver NewGame(string[] discards, params string[] draws)
    {
        var pool = Inca.NewDeck();
        var order = new List<Tile>();
        foreach (var code in discards.Concat(draws))
        {
            var tile = pool.First(t => t.ISO == code);
            pool.Remove(tile);
            order.Add(tile);
        }

        var driver = new GameDriver(2, [.. order, .. pool.Where(t => !Inca.IsWeather(t))], TileSet.IncaTrail);
        driver.Start();
        return driver;
    }

    private static void Draw(GameDriver d, DrawFromEnum from = DrawFromEnum.Deck) =>
        d.ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(from));

    private static void Play(GameDriver d, int at) => d.ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(at));

    private static void Discard(GameDriver d, DiscardToEnum to = DiscardToEnum.Discard1) =>
        d.ActAsCurrent(GameEventType.DiscardTile, new DiscardTileEvent(to));

    private static GameRuleException Refused(Action act) => Assert.Throws<GameRuleException>(act);

    [Fact]
    public void Routes_start_empty_and_no_one_seeds()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "KMP");

        Assert.All(d.Game.Players, p => Assert.All(p.Tiles, t => Assert.Null(t)));
        Assert.All(d.Game.Players, p => Assert.False(p.IsSeeding));
        Assert.Equal(13, d.Game.RouteLength);
        Assert.Equal([GameEventType.DrawTile], d.Game.AvailableActions(d.Game.CurrentPlayer.Id));
        Assert.All(d.Game.Discards, pile => Assert.Single(pile));
    }

    [Fact]
    public void A_drawn_tile_goes_in_a_slot_it_fits_and_ends_the_turn()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "KMP");
        Draw(d);

        Assert.Equal([0], d.Game.OpenSlots(d.Game.CurrentPlayer, d.Game.CurrentPlayer.TileInHand!));
        Assert.Equal([GameEventType.PlayTile, GameEventType.DiscardTile], d.Game.AvailableActions(d.Game.CurrentPlayer.Id));
        Refused(() => Play(d, 1));

        Play(d, 0);
        Assert.Equal("KMP", d.Game.Players[0].Tiles[0]!.ISO);
        Assert.Equal(1, d.Game.CurrentPlayerIndex);
    }

    [Fact]
    public void A_tile_must_link_to_its_filled_neighbours()
    {
        // Soraypampa's Salkantay track doesn't meet the classic trail's Patallacta
        var d = NewGame(["CUS", "MIS", "LLA"], "PAT", "WAY", "SOR");
        Draw(d); Play(d, 1);
        Draw(d); Discard(d, DiscardToEnum.Discard2);
        Draw(d);

        var why = Refused(() => Play(d, 0));
        Assert.Contains("link", why.Message);
        Assert.Empty(d.Game.OpenSlots(d.Game.CurrentPlayer, d.Game.CurrentPlayer.TileInHand!));
        Assert.Equal([GameEventType.DiscardTile], d.Game.AvailableActions(d.Game.CurrentPlayer.Id));
    }

    [Fact]
    public void A_trail_only_goes_forward()
    {
        // Pacaymayo (stage 5) links to Sayacmarca (stage 6) but can't camp after it
        var d = NewGame(["CUS", "MIS", "LLA"], "SAY", "HUM", "PAC");
        Draw(d); Play(d, 6);
        Draw(d); Discard(d, DiscardToEnum.Discard1);
        Draw(d);

        Assert.DoesNotContain(7, d.Game.OpenSlots(d.Game.CurrentPlayer, d.Game.CurrentPlayer.TileInHand!));
        Assert.Contains("backwards", Refused(() => Play(d, 7)).Message);
    }

    [Fact]
    public void Placed_tiles_stay_put()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "KMP", "KMC", "SOR");
        Draw(d); Play(d, 0);
        Draw(d); Play(d, 0);
        Draw(d);

        Assert.Contains("stay put", Refused(() => Play(d, 0)).Message);
    }

    [Fact]
    public void The_first_full_route_wins()
    {
        string[] fillers = ["HUM", "SAP", "HUA", "CUY", "CLF", "COL", "IPA", "LLM", "PAA", "LLP", "HID", "COF"];
        var draws = Classic.SelectMany((code, i) => i < fillers.Length ? new[] { code, fillers[i] } : [code]).ToArray();
        var d = NewGame(["CUS", "LLA", "MIS"], draws);

        for (var i = 0; i < Classic.Length; i++)
        {
            Assert.Null(d.Game.WinningPlayer);
            Draw(d); Play(d, i);
            if (i < Classic.Length - 1)
            {
                Draw(d); Discard(d, (DiscardToEnum)(i % 3));
            }
        }

        Assert.Same(d.Game.Players[0], d.Game.WinningPlayer);
        Assert.Equal(Classic, d.Game.Players[0].Tiles.Select(t => t!.ISO));
    }

    [Fact]
    public void Weather_locks_its_day_until_the_drawers_next_turn()
    {
        var pool = Inca.NewDeck();
        Tile Take(string code)
        {
            var tile = pool.First(t => t.ISO == code);
            pool.Remove(tile);
            return tile;
        }

        // ~RAI locks day 1; player 0 draws it, then draws Km 82, which can only go on day 1
        List<Tile> deck = [Take("CUS"), Take("WAY"), Take("KMC"), Take("~RAI"), Take("KMP"), Take("SOR"), Take("PAT"), .. pool];
        var d = new GameDriver(2, deck, TileSet.IncaTrail);
        d.Start();

        Draw(d);
        Assert.Equal("~RAI", d.Game.Weather!.ISO);
        Assert.Equal(1, d.Game.LockedDay);
        Assert.Null(d.Game.CurrentPlayer.TileInHand);
        Assert.Equal([GameEventType.DrawTile], d.Game.AvailableActions(d.Game.CurrentPlayer.Id));

        Draw(d);
        Assert.Equal("KMP", d.Game.CurrentPlayer.TileInHand!.ISO);
        Assert.Empty(d.Game.OpenSlots(d.Game.CurrentPlayer, d.Game.CurrentPlayer.TileInHand!));
        Assert.Contains("locked", Refused(() => Play(d, 0)).Message);
        Discard(d, DiscardToEnum.Discard1);

        // player 1 can't take Km 82 or Km 104 off the piles, as they only fit the locked day; Wayllabamba can camp on day 2
        Assert.Equal([true, false, true], d.Game.BlockedPiles(d.Game.CurrentPlayer));
        Refused(() => Draw(d, DrawFromEnum.Discard1));
        Draw(d); Discard(d, DiscardToEnum.Discard2);

        // back to player 0: the weather clears
        Assert.Null(d.Game.Weather);
        Assert.Null(d.Game.LockedDay);
        Draw(d, DrawFromEnum.Discard1);
        Play(d, 0);
        Assert.Equal("KMP", d.Game.Players[0].Tiles[0]!.ISO);
    }

    [Fact]
    public void Weather_is_never_revealed_onto_a_discard_pile()
    {
        var pool = Inca.NewDeck();
        var rain = pool.First(t => t.ISO == "~RAI");
        pool.Remove(rain);
        var d = new GameDriver(2, [rain, .. pool.Where(t => !Inca.IsWeather(t))], TileSet.IncaTrail);
        d.Start();

        Assert.All(d.Game.Discards, pile => Assert.False(Inca.IsWeather(pile[^1])));
        Assert.Null(d.Game.Weather);
    }

    [Fact]
    public void A_pile_emptied_by_a_tile_placed_is_dealt_a_new_top_tile()
    {
        var d = NewGame(["KMP", "MIS", "LLA"], "SOR");
        var deck = d.Game.Deck.Count;
        Draw(d, DrawFromEnum.Discard1);
        Play(d, 0);

        Assert.Equal("KMP", d.Game.Players[0].Tiles[0]!.ISO);
        Assert.Equal(["SOR"], d.Game.Discards[0].Select(t => t.ISO));
        Assert.Equal(deck - 1, d.Game.Deck.Count);
    }

    [Fact]
    public void A_pile_emptied_by_a_take_stays_empty_until_the_turn_is_over()
    {
        var d = NewGame(["KMP", "MIS", "LLA"], "SOR");
        var deck = d.Game.Deck.Count;
        Draw(d, DrawFromEnum.Discard2);

        // nothing is dealt yet, so the tile taken can only go back where it came from
        Assert.Empty(d.Game.Discards[1]);
        Discard(d, DiscardToEnum.Discard2);

        Assert.Equal(["MIS"], d.Game.Discards[1].Select(t => t.ISO));
        Assert.Equal(deck, d.Game.Deck.Count);
    }

    [Fact]
    public void A_refill_skips_weather_and_sends_it_to_the_bottom()
    {
        var d = NewGame(["KMP", "MIS", "LLA"], "~RAI", "SOR");
        Draw(d, DrawFromEnum.Discard1);
        Play(d, 0);

        Assert.Equal(["SOR"], d.Game.Discards[0].Select(t => t.ISO));
        Assert.Equal("~RAI", d.Game.Deck[^1].ISO);
        Assert.Null(d.Game.Weather);
    }

    [Fact]
    public void A_route_that_can_no_longer_finish_is_stuck()
    {
        var route = new Tile?[13];
        route[0] = T("LAR");
        var gone = new HashSet<string> { "HUA", "$BUS", "$MUL", "$TRN" };

        // Lares hot springs goes on only through the weavers or transport: with those gone, the route can't finish
        Assert.True(Inca.Completable(route));
        Assert.False(Inca.Completable(route, gone));
        Assert.True(Inca.Completable(new Tile?[13], gone));
    }

    [Fact]
    public void A_stuck_player_puts_a_tile_back_in_place_of_a_draw()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "LAR", "PAT");
        Draw(d); Play(d, 0);
        Draw(d); Discard(d, DiscardToEnum.Discard1);

        // every copy of every place that can follow Lares is in player 1's route
        var other = d.Game.Players[1].Tiles;
        string[] taken = ["HUA", "HUA", "$BUS", "$BUS", "$MUL", "$MUL", "$TRN", "$TRN"];
        for (var i = 0; i < taken.Length; i++)
        {
            other[i] = T(taken[i]);
        }

        Assert.True(d.Game.IsStuck(d.Game.Players[0]));
        Assert.Equal([GameEventType.DrawTile, GameEventType.ReturnTile], d.Game.AvailableActions(d.Game.CurrentPlayer.Id));
        Refused(() => d.ActAsCurrent(GameEventType.ReturnTile, new ReturnTileEvent(1, DiscardToEnum.Discard1)));

        d.ActAsCurrent(GameEventType.ReturnTile, new ReturnTileEvent(0, DiscardToEnum.Discard2));
        Assert.Null(d.Game.Players[0].Tiles[0]);
        Assert.Equal("LAR", d.Game.Discards[1][^1].ISO);
        Assert.Equal(1, d.Game.CurrentPlayerIndex);
    }

    [Fact]
    public void Only_a_stuck_player_may_put_back()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "KMP", "SOR");
        Draw(d); Play(d, 0);
        Draw(d); Play(d, 0);

        Assert.DoesNotContain(GameEventType.ReturnTile, d.Game.AvailableActions(d.Game.CurrentPlayer.Id));
        Assert.Contains("can no longer be finished",
            Refused(() => d.ActAsCurrent(GameEventType.ReturnTile, new ReturnTileEvent(0, DiscardToEnum.Discard1))).Message);
    }

    [Fact]
    public void A_route_game_replays_to_the_same_state()
    {
        var d = NewGame(["CUS", "MIS", "LLA"], "KMP", "SOR", "PAT", "HUM");
        Draw(d); Play(d, 0);
        Draw(d); Play(d, 0);
        Draw(d); Play(d, 1);
        Draw(d); Play(d, 1);

        Assert.Equal(GameDriver.Snapshot(d.Game), GameDriver.Snapshot(d.Replay()));
    }
}
