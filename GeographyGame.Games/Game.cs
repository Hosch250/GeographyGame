using GeographyGame.Games.Decks;

namespace GeographyGame.Games;

public sealed record Tile(string Name, string ISO, int CountInDeck, string[] BordersISOs, string? Icon = null)
{
    public override int GetHashCode() => ISO.GetHashCode();
    public bool Equals(Tile? obj) => obj is not null && ISO == obj.ISO;
}

public sealed record Player(Guid Id, string Name, Tile?[] Tiles)
{
    public Tile? TileInHand { get; set; }

    /// <summary>Destination games: the itinerary template (0-2) the player picked, or null if they haven't yet.</summary>
    public int? Template { get; set; }

    /// <summary>Destination games: the slot type of each route position, set when the routes are dealt.</summary>
    public DaySlot[]? Slots { get; set; }

    public bool IsSeeding { get => Tiles.Any(a => a is null); }
}

/// <summary>
/// The deck a game is played with: a continent (0-5), or a destination (see <see cref="DestinationDecks"/>), which
/// is played over a trip of full and split days (design/half-day-rules.md).
/// </summary>
public enum TileSet
{
    NorthAmerica = 0,
    SouthAmerica = 1,
    Europe = 2,
    Africa = 3,
    Asia = 4,
    Oceania = 5,
    Peru = 6,
    Spain = 7,
    Indonesia = 8,
    LosAngeles = 9,
    Cusco = 10,
    Tokyo = 11,
    Berlin = 12,
    Nairobi = 13,
    NewZealand = 14,
    Morocco = 15,
    NorthIndia = 16,
    Iceland = 17,
    Vietnam = 18,
    Istanbul = 19,
    Cairo = 20,
    Rome = 21,
    Sydney = 22,
    MexicoCity = 23,
    CapeTown = 24,
    AbuDhabi = 25,
    Accra = 26,
    AddisAbaba = 27,
    Agra = 28,
    Almaty = 29,
    Amsterdam = 30,
    Anchorage = 31,
    Argentina = 32,
    Australia = 33,
    Austria = 34,
    Cancun = 35,
    Colombia = 36,
    Fiji = 37,
    France = 38,
    Germany = 39,
    Kathmandu = 40,
    Kazakhstan = 41,
    Malaysia = 42,
    Mendoza = 43,
    Athens = 44,
    Auckland = 45,
    Bahamas = 46,
    Banff = 47,
    Bangkok = 48,
    Beijing = 49,
    Bolivia = 50,
    Botswana = 51,
    Brazil = 52,
    Busan = 53,
    Cairns = 54,
    Cambodia = 55,
    Canada = 56,
    Chamonix = 57,
    ChiangMai = 58,
    Chicago = 59,
    Chile = 60,
    China = 61,
    CostaRica = 62,
    Croatia = 63,
    Cuba = 64,
    Czechia = 65,
    Darwin = 66,
    Dubai = 67,
    Dublin = 68,
    Dubrovnik = 69,
    Ecuador = 70,
    Egypt = 71,
    Ethiopia = 72,
    Finland = 73,
    Georgia = 74,
    Ghana = 75,
    Guatemala = 76,
    Greece = 77,
    HoiAn = 78,
    HongKong = 79,
    Jamaica = 80,
    Ireland = 81,
    Irkutsk = 82,
    Italy = 83,
    Jakarta = 84,
    Japan = 85,
    Jordan = 86,
    Kenya = 87,
    Kochi = 88,
    Lagos = 89,
    Lima = 90,
    Madagascar = 91,
    Maldives = 92,
    Manaus = 93,
    Marrakech = 94,
    Medellin = 95,
    Mexico = 96,
    Mombasa = 97,
    Nepal = 98,
    Netherlands = 99,
    Lisbon = 100,
    Mauritius = 101,
    Montreal = 102,
    Namibia = 103,
    Oman = 104,
    Oslo = 105,
    Munich = 106,
    NewYork = 107,
    Nice = 108,
    Nigeria = 109,
    Norway = 110,
    Oaxaca = 111,
    Panama = 112,
    PuertoNatales = 113,
    Philippines = 114,
    Poland = 115,
    Perth = 116,
    Quito = 117,
    RioDeJaneiro = 118,
    Russia = 119,
    Rwanda = 120,
    Samarkand = 121,
    Samoa = 122,
    SouthAfrica = 123,
    SouthIndia = 124,
    Salvador = 125,
    Seoul = 126,
    Sweden = 127,
    Tonga = 128,
    SaoPaulo = 129,
    Shanghai = 130,
    SiemReap = 131,
    SouthKorea = 132,
    SriLanka = 133,
    Switzerland = 134,
    Taiwan = 135,
    Tanzania = 136,
    Thailand = 137,
    Tunisia = 138,
    UnitedArabEmirates = 139,
    USA = 140,
    Ushuaia = 141,
    Uzbekistan = 142,
    Vancouver = 143,
    Vanuatu = 144,
    Tunis = 145,
    UnitedKingdom = 146,
    Uruguay = 147,
    Venice = 148,
    VictoriaFalls = 149,
    Vienna = 150,
    Vladivostok = 151,
    Wellington = 152,
    Xian = 153,
    Yogyakarta = 154,
    ZanzibarCity = 155,
    Zimbabwe = 156,
    WashingtonDC = 157,
    Montevideo = 158,
    PanamaCity = 159,
    Portugal = 160,
    Queenstown = 161,
    Senegal = 162,
    Windhoek = 163,
    AliceSprings = 164,
    Barcelona = 165,
    Brisbane = 166,
    Budapest = 167,
    BuenosAires = 168,
    Cameroon = 169,
    Cartagena = 170,
    Chengdu = 171,
    Copenhagen = 172,
    Dakar = 173,
    Delhi = 174,
    Denmark = 175,
    Edinburgh = 176,
    Fes = 177,
    Florence = 178,
    Hanoi = 179,
    Havana = 180,
    Hiroshima = 181,
    HoChiMinhCity = 182,
    Honolulu = 183,
    Hungary = 184,
    Jaipur = 185,
    Johannesburg = 186,
    Kigali = 187,
    Krakow = 188,
    KualaLumpur = 189,
    Kyoto = 190,
    LaPaz = 191,
    London = 192,
    Luxor = 193,
    Madrid = 194,
    Manila = 195,
    Melbourne = 196,
    Mongolia = 197,
    Moscow = 198,
    Mumbai = 199,
    NewOrleans = 200,
    PapuaNewGuinea = 201,
    Paris = 202,
    Prague = 203,
    SanFrancisco = 204,
    Santiago = 205,
    Seville = 206,
    Singapore = 207,
    Stockholm = 208,
    StPetersburg = 209,
    Taipei = 210,
    Tbilisi = 211,
    Toronto = 212,
    Uganda = 213,
    Ulaanbaatar = 214,
    Varanasi = 215,
}
/// <summary>
/// How a game was started. Grand Tour games need a visa for the deck (<see cref="GrandTour"/>) and count towards the
/// passport; Free play games are open on every deck and count for nothing.
/// </summary>
public enum GameMode
{
    GrandTour = 0,
    FreePlay = 1,
}

/// <param name="Mode">Grand Tour unless set: games created before modes existed were all Grand Tour games.</param>
public record CreateGameEvent(TileSet TileSet, List<Tile> Deck, GameMode Mode = GameMode.GrandTour);

/// <param name="Template">
/// Destination games: the itinerary template (0-2) the player joins with. Every player but the host must pick one to
/// join (GameManager checks it on live events); the host picks theirs in the waiting room.
/// </param>
public record PlayerJoinEvent(Guid Id, string Name, int? Template = null);

public record PlayerLeaveEvent(Guid Id);

public enum DrawFromEnum { Deck, Discard1, Discard2, Discard3 }

/// <param name="ReshuffledDeck">
/// Set by the server, never the client, when drawing from an empty deck: the new deck order after the
/// discard piles are shuffled back in. Storing it keeps replaying the events deterministic.
/// </param>
public record DrawTileEvent(DrawFromEnum DrawFrom, List<Tile>? ReshuffledDeck = null);

/// <param name="DeckAfterSeeding">
/// Set by the server, never the client, on the play that fills the last empty slot in a destination game: the deck
/// order after the set-aside tiles are shuffled back in. Storing it keeps replaying the events deterministic.
/// </param>
public record PlayTileEvent(int AtIndex, List<Tile>? DeckAfterSeeding = null);

public enum DiscardToEnum { Discard1, Discard2, Discard3 }
public record DiscardTileEvent(DiscardToEnum DiscardTo);

public record ChangeNameEvent(Guid Id, string NewName);

public record StartGameEvent(Guid Id = default);

/// <summary>Destination games, before the start: pick itinerary template 0, 1 or 2 (A, B or C).</summary>
public record ChooseTemplateEvent(Guid Id, int Template);

public class Game(Guid id)
{
    public const int MinPlayers = 2;
    public const int MaxPlayers = 4;
    public const int HandSize = 10;

    /// <summary>Transport tiles ("$" codes: seas, rivers, cruises, roads, railways, flights) link countries but cannot start or end a winning route.</summary>
    public static bool IsTransportation(Tile tile) => tile.ISO.StartsWith('$');

    private bool isCreated;

    public Guid Id => id;

    /// <summary>The deck the game was created with.</summary>
    public TileSet TileSet { get; private set; }

    public GameMode Mode { get; private set; }

    /// <summary>The destination deck's rules (templates, full days, AM/PM-only places), or null for a continent game.</summary>
    public DestinationDeck? Destination { get; private set; }

    /// <summary>Stops in each player's route: 10 in a continent game, the trip's slots in a destination game.</summary>
    public int RouteLength => Destination?.RouteLength ?? HandSize;

    public bool IsStarted { get; private set; }

    internal List<Tile> Deck { get; private set; } = [];
    public List<Tile>[] Discards { get; private set; } = [[], [], []];

    /// <summary>
    /// Destination games, while seeding: tiles drawn that fit none of the drawer's empty slots. A later draw that fits
    /// takes one of these first; the rest are shuffled back into the deck when seeding ends.
    /// </summary>
    internal List<Tile> SetAside { get; } = [];

    public int CurrentPlayerIndex { get; private set; } = 0;
    public Player CurrentPlayer => Players.Count > 0
        ? Players[CurrentPlayerIndex]
        : throw new GameRuleException("The game has no players");

    /// <summary>True once the current player has swapped a tile into their hand this turn; they must discard next.</summary>
    public bool HasPlayedThisTurn { get; private set; }

    public Tile?[] LastDiscards { get => Discards.Select(s => s.LastOrDefault()).ToArray(); }

    public List<Player> Players { get; } = [];

    /// <summary>Everything that has happened, oldest first. Filter it with <see cref="GameActivity.ForViewer"/> before sending it.</summary>
    public List<GameActivity> Activity { get; } = [];

    public int? WinningPlayerIndex
    {
        get
        {
            var index = Players.FindIndex(IsWinningHand);
            return index == -1 ? null : index;
        }
    }

    public Player? WinningPlayer => WinningPlayerIndex is int index ? Players[index] : null;

    private static bool IsWinningHand(Player player) => !player.IsSeeding && IsWinningRoute(player.Tiles);

    /// <summary>A full route where each stop borders the next, starting and ending on a place rather than a transport link.</summary>
    internal static bool IsWinningRoute(IReadOnlyList<Tile?> route) =>
        route.All(t => t is not null) && !IsTransportation(route[0]!) && !IsTransportation(route[^1]!) && Links(route) == route.Count - 1;

    /// <summary>Neighbouring stops in a route that border each other; a winning route has one fewer than its stops.</summary>
    public static int Links(IReadOnlyList<Tile?> route) =>
        Enumerable.Range(1, Math.Max(0, route.Count - 1)).Count(i => route[i - 1] is { } a && route[i] is { } b && a.BordersISOs.Contains(b.ISO));

    /// <summary>Whether putting <paramref name="tile"/> in one of the player's stops (one it fits, in a trip) would complete their route.</summary>
    internal bool WouldComplete(Player player, Tile tile) =>
        !player.IsSeeding && Enumerable.Range(0, player.Tiles.Length).Any(i =>
        {
            if (Destination is not null && player.Slots is { } slots && !Destination.FitsSlot(tile, slots[i]))
            {
                return false;
            }

            var route = player.Tiles.ToArray();
            route[i] = tile;
            return IsWinningRoute(route);
        });

    public GameEventType[] AvailableActions(Guid playerId)
    {
        if (!IsStarted)
        {
            if (Players.All(a => a.Id != playerId))
            {
                return [];
            }

            GameEventType[] always = Destination is null
                ? [GameEventType.PlayerLeave, GameEventType.ChangeName]
                : [GameEventType.PlayerLeave, GameEventType.ChangeName, GameEventType.ChooseTemplate];
            return Players.Count >= MinPlayers && Players[0].Id == playerId
                ? [.. always, GameEventType.StartGame]
                : always;
        }

        if (Players.Count == 0 || CurrentPlayer.Id != playerId || WinningPlayer is not null)
        {
            return [];
        }

        if (CurrentPlayer.TileInHand is null)
        {
            return [GameEventType.DrawTile];
        }

        if (CurrentPlayer.IsSeeding)
        {
            return [GameEventType.PlayTile];
        }

        return HasPlayedThisTurn
            ? [GameEventType.DiscardTile]
            : [GameEventType.PlayTile, GameEventType.DiscardTile];
    }

    /// <summary>Every tile below the top tile of each discard pile: what goes back into the deck when it runs out.</summary>
    internal List<Tile> ReshufflePool() => Discards.SelectMany(pile => pile.Take(pile.Count - 1)).ToList();

    internal bool NeedsReshuffle(DrawFromEnum drawFrom) => drawFrom == DrawFromEnum.Deck && Deck.Count == 0 && !IsDestinationSeeding;

    /// <summary>Destination games, while the current player is still filling their route: draws skip tiles that fit no empty slot.</summary>
    private bool IsDestinationSeeding => Destination is not null && CurrentPlayer.IsSeeding;

    internal void Handle(CreateGameEvent ev)
    {
        if (isCreated)
        {
            throw new GameRuleException("Game has already been created");
        }

        isCreated = true;
        TileSet = ev.TileSet;
        Mode = ev.Mode;
        Destination = DestinationDecks.For(ev.TileSet);
        Deck.AddRange(ev.Deck);
    }

    internal void Handle(PlayerJoinEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game is already started");
        }

        if (Players.Count == MaxPlayers)
        {
            throw new GameRuleException("Player limit hit");
        }

        if (Players.Any(a => a.Id == ev.Id))
        {
            throw new GameRuleException("You are already in the game");
        }

        if (ev.Template is int template)
        {
            if (Destination is null)
            {
                throw new GameRuleException("Only destination games have itinerary templates");
            }

            // validates the index
            Destination.SlotsFor(template);
        }

        var name = string.IsNullOrWhiteSpace(ev.Name) ? $"<Player {Players.Count + 1}>" : ev.Name;
        Players.Add(new Player(ev.Id, name, new Tile?[RouteLength]) { Template = ev.Template });
    }

    internal void Handle(PlayerLeaveEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.All(a => a.Id != ev.Id))
        {
            throw new GameRuleException("You are not in the game");
        }

        Players.RemoveAll(player => player.Id == ev.Id);
    }

    internal void Handle(DrawTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is not null)
        {
            throw new GameRuleException("Current player has already drawn a tile");
        }

        if (ev.DrawFrom == DrawFromEnum.Deck && IsDestinationSeeding)
        {
            DrawForSeeding();
        }
        else if (ev.DrawFrom == DrawFromEnum.Deck)
        {
            if (Deck.Count == 0)
            {
                Reshuffle(ev.ReshuffledDeck);
            }

            CurrentPlayer.TileInHand = Deck[0];
            Deck.RemoveAt(0);
        }
        else
        {
            var discardIndex = ev.DrawFrom switch
            {
                DrawFromEnum.Discard1 => 0,
                DrawFromEnum.Discard2 => 1,
                DrawFromEnum.Discard3 => 2,
                _ => throw new GameRuleException($"Unknown pile '{ev.DrawFrom}'"),
            };

            var pile = Discards[discardIndex];
            if (pile.Count == 0)
            {
                throw new GameRuleException("That discard pile is empty");
            }

            CurrentPlayer.TileInHand = pile[^1];
            pile.RemoveAt(pile.Count - 1);
        }
    }

    private void Reshuffle(List<Tile>? reshuffledDeck)
    {
        var pool = ReshufflePool();
        if (pool.Count == 0)
        {
            throw new GameRuleException("There are no tiles left to draw");
        }

        // GameManager always sets the order before storing the event; a missing one means the event is corrupt.
        if (reshuffledDeck is null)
        {
            throw new InvalidOperationException("Drawing from an empty deck requires the reshuffled deck order");
        }

        if (!reshuffledDeck.Select(s => s.ISO).Order().SequenceEqual(pool.Select(s => s.ISO).Order()))
        {
            throw new GameRuleException("Reshuffled deck does not match the discard piles");
        }

        Deck = [.. reshuffledDeck];
        Discards = Discards.Select(pile => pile.Count > 0 ? new List<Tile> { pile[^1] } : []).ToArray();
    }

    internal void Handle(PlayTileEvent ev)
    {
        EnsureInProgress();

        if (ev.AtIndex < 0 || ev.AtIndex >= CurrentPlayer.Tiles.Length)
        {
            throw new GameRuleException("Invalid index");
        }

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (HasPlayedThisTurn)
        {
            throw new GameRuleException("You have already played a tile this turn; discard to end your turn");
        }

        if (CurrentPlayer.IsSeeding && CurrentPlayer.Tiles[ev.AtIndex] is not null)
        {
            throw new GameRuleException("You already have a tile there");
        }

        if (Destination is not null && CurrentPlayer.Slots is { } slots && !Destination.FitsSlot(CurrentPlayer.TileInHand, slots[ev.AtIndex]))
        {
            throw new GameRuleException(WhyItDoesNotFit(CurrentPlayer.TileInHand, slots[ev.AtIndex]));
        }

        var endsSeeding = PlayEndsSeeding();
        (CurrentPlayer.TileInHand, CurrentPlayer.Tiles[ev.AtIndex]) = (CurrentPlayer.Tiles[ev.AtIndex], CurrentPlayer.TileInHand);

        if (endsSeeding)
        {
            ReturnSetAside(ev.DeckAfterSeeding);
        }

        // if the player does not have a tile to discard after playing, their turn is over
        // this case handles while the users are seeding their tiles at the game start
        if (CurrentPlayer.TileInHand is null)
        {
            EndTurn();
        }
        else
        {
            HasPlayedThisTurn = true;
        }
    }

    internal void Handle(DiscardTileEvent ev)
    {
        EnsureInProgress();

        if (CurrentPlayer.TileInHand is null)
        {
            throw new GameRuleException("Current player has not drawn a tile");
        }

        if (CurrentPlayer.IsSeeding)
        {
            throw new GameRuleException("Place your tile in an empty slot");
        }

        var discardIndex = ev.DiscardTo switch
        {
            DiscardToEnum.Discard1 => 0,
            DiscardToEnum.Discard2 => 1,
            DiscardToEnum.Discard3 => 2,
            _ => throw new GameRuleException($"Unknown pile '{ev.DiscardTo}'"),
        };

        // empty discard piles must be refilled first
        var firstEmptyPile = Discards.FirstIndexOf(a => a.Count == 0);
        if (firstEmptyPile != -1 && firstEmptyPile != discardIndex)
        {
            throw new GameRuleException("Invalid discard pile");
        }

        Discards[discardIndex].Add(CurrentPlayer.TileInHand);
        CurrentPlayer.TileInHand = null;

        // discarding a tile ends a player's turn
        EndTurn();
    }

    internal void Handle(ChangeNameEvent ev)
    {
        var index = Players.FindIndex(a => a.Id == ev.Id);
        if (index == -1)
        {
            throw new GameRuleException("You are not in the game");
        }

        var name = string.IsNullOrWhiteSpace(ev.NewName) ? $"<Player {index + 1}>" : ev.NewName;
        Players[index] = Players[index] with { Name = name };
    }

    internal void Handle(ChooseTemplateEvent ev)
    {
        if (Destination is null)
        {
            throw new GameRuleException("Only destination games have itinerary templates");
        }

        if (IsStarted)
        {
            throw new GameRuleException("Templates are locked once the game starts");
        }

        var player = Players.Find(p => p.Id == ev.Id) ?? throw new GameRuleException("You are not in the game");

        // validates the index
        Destination.SlotsFor(ev.Template);
        player.Template = ev.Template;
    }

    internal void Handle(StartGameEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.Count == 0 || Players[0].Id != ev.Id)
        {
            throw new GameRuleException("Only the host can start the game");
        }

        if (Players.Count < MinPlayers)
        {
            throw new GameRuleException($"Game can only be played with {MinPlayers}-{MaxPlayers} players");
        }

        // destination games: templates lock now, and each player fills their own route's slots while seeding
        if (Destination is not null)
        {
            foreach (var player in Players)
            {
                player.Template ??= 0;
                player.Slots = Destination.SlotsFor(player.Template.Value);
            }
        }

        IsStarted = true;
    }

    private bool FitsAnEmptySlot(Player player, Tile tile) =>
        Enumerable.Range(0, player.Tiles.Length).Any(i => player.Tiles[i] is null && Destination!.FitsSlot(tile, player.Slots![i]));

    /// <summary>
    /// Destination games, seeding: the player draws the first tile that fits one of their empty slots, using a
    /// set-aside tile that fits before the deck. Tiles drawn from the deck that don't fit are set aside.
    /// </summary>
    private void DrawForSeeding()
    {
        var player = CurrentPlayer;
        var k = SetAside.FindIndex(t => FitsAnEmptySlot(player, t));
        if (k >= 0)
        {
            player.TileInHand = SetAside[k];
            SetAside.RemoveAt(k);
            return;
        }

        while (Deck.Count > 0)
        {
            var tile = Deck[0];
            Deck.RemoveAt(0);
            if (FitsAnEmptySlot(player, tile))
            {
                player.TileInHand = tile;
                return;
            }

            SetAside.Add(tile);
        }

        throw new GameRuleException("There are no tiles left that fit your route");
    }

    /// <summary>True when the play would fill the last empty slot of the last player still seeding a destination route.</summary>
    internal bool PlayEndsSeeding() =>
        Destination is not null && IsStarted && Players.Count(p => p.IsSeeding) == 1 && CurrentPlayer.Tiles.Count(t => t is null) == 1;

    /// <summary>What goes back into the deck when seeding ends: the deck and the set-aside tiles, before shuffling.</summary>
    internal List<Tile> DeckAfterSeedingPool() => [.. Deck, .. SetAside];

    private void ReturnSetAside(List<Tile>? deckAfterSeeding)
    {
        // GameManager always sets the order before storing the event; a missing one means the event is corrupt.
        if (deckAfterSeeding is null)
        {
            throw new InvalidOperationException("Ending a destination game's seeding requires the deck order after it");
        }

        if (!deckAfterSeeding.Select(s => s.ISO).Order().SequenceEqual(DeckAfterSeedingPool().Select(s => s.ISO).Order()))
        {
            throw new GameRuleException("The deck after seeding does not match the deck and the set-aside tiles");
        }

        Deck = [.. deckAfterSeeding];
        SetAside.Clear();
    }

    private string WhyItDoesNotFit(Tile tile, DaySlot slot)
    {
        if (Destination!.IsFullDay(tile))
        {
            return $"{tile.Name} takes a full day, so it can only replace a full-day stop";
        }

        if (slot == DaySlot.Full)
        {
            return $"{tile.Name} is a half day, so it can only replace a morning or afternoon stop";
        }

        return slot == DaySlot.Am ? $"{tile.Name} is afternoon only" : $"{tile.Name} is morning only";
    }

    internal void RevealDiscards()
    {
        if (Discards.Any(a => a.Count > 0))
        {
            throw new GameRuleException("Discards have already been revealed");
        }

        if (Deck.Count < Discards.Length)
        {
            throw new GameRuleException("Not enough tiles left to reveal the discard piles");
        }

        foreach (var pile in Discards)
        {
            pile.Add(Deck[0]);
            Deck.RemoveAt(0);
        }
    }

    private void EnsureInProgress()
    {
        if (!IsStarted)
        {
            throw new GameRuleException("Game has not started");
        }

        if (WinningPlayer is not null)
        {
            throw new GameRuleException("Game is over");
        }
    }

    private void EndTurn()
    {
        HasPlayedThisTurn = false;
        CurrentPlayerIndex = (CurrentPlayerIndex + 1) % Players.Count;
    }
}
