namespace GeographyGame.Client.Play.Hooks;

/// <summary>What the player may do right now, derived from `me.nextActionTypes`.</summary>
public sealed class Turn {
  private readonly Game game;
  private readonly bool canDraw, canPlace, canDiscard;

  public Turn(Game game, bool busy) {
    this.game = game;
    var actions = busy ? [] : (game.Me?.NextActionTypes ?? []);
    Route = game.Me?.TileSet ?? TurnHook.EmptyRoute(game.RouteLength);
    Slots = DestinationRules.MySlots(game);
    MeIndex = game.Players.FindIndex(p => p.IsMe);
    canDraw = actions.Contains(ActionType.DrawTile);
    canPlace = actions.Contains(ActionType.PlayTile);
    canDiscard = actions.Contains(ActionType.DiscardTile) && !Seeding;
    CanPutBack = actions.Contains(ActionType.ReturnTile);
    // The server makes you refill an empty discard pile, leftmost first, before stacking on the others.
    FirstEmptyPile = game.Discards.FindIndex(pile => pile.Count == 0);
  }

  public PlayerHand? Me => game.Me;
  public int MeIndex { get; }
  public IReadOnlyList<Tile?> Route { get; }
  public Tile? Hand => Me?.TileInHand;
  public Destination? Destination => game.Destination;
  /// <summary>Destination games: the slot type of each route position (full, AM, PM).</summary>
  public IReadOnlyList<DaySlot>? Slots { get; }
  /// <summary>The trail or journey, or null unless the game is played on one: routes fill as it goes, with no seeding.</summary>
  public Route? Trip => game.Route;
  public bool Seeding => Trip is null && Route.Any(tile => tile is null);
  public bool Finished => game.GameState == GameState.Finished;
  public bool MyTurn => !Finished && MeIndex != -1 && game.CurrentPlayerIndex == MeIndex;
  public bool CanDraw => canDraw;
  public bool CanPlace => canPlace;
  public bool CanDiscard => canDiscard;
  public bool MustDiscard => canDiscard && !canPlace;
  public int FirstEmptyPile { get; }
  /// <summary>Route games: the slots the tile in hand can go in, as the server worked them out.</summary>
  public IReadOnlyList<int>? OpenSlots => Trip is null ? null : Me?.OpenSlots ?? [];
  /// <summary>Route games: for each discard pile, the slots its top tile could go in now, as the server worked them out.</summary>
  public IReadOnlyList<IReadOnlyList<int>>? PileOpenSlots => Trip is null ? null : Me?.PileOpenSlots;
  /// <summary>Route games: the route can no longer be finished, so a placed tile may go back on a pile in place of a draw.</summary>
  public bool CanPutBack { get; }
  /// <summary>Goal games: you still have to keep one of your three goals.</summary>
  public bool ChoosingGoal => !Finished && Me?.GoalOffer is not null;
  /// <summary>Goal games: the places (and transport tiles) on your route that count toward your goal.</summary>
  public IReadOnlyList<string>? GoalCounting => Me?.Goal?.Progress?.Counting;
  public Weather? Weather => game.Weather;
  public DrawFrom? DiscardTarget => FirstEmptyPile == -1 ? null : DrawFrom.Discard1 + FirstEmptyPile;

  /// <summary>Whether `tile` may go at route position `index`: always in a continent game.</summary>
  public bool FitsAt(Tile tile, int index) => Destination is null || Slots is null || DestinationRules.Fits(Destination, tile, Slots[index]);

  public bool CanDiscardTo(int pile) => canDiscard && (FirstEmptyPile == -1 || FirstEmptyPile == pile);

  public bool CanDrawFrom(int pile) => canDraw && game.Discards[pile].Count > 0 && Me?.BlockedPiles?.At(pile) != true;

  public bool CanPlaceAt(int index) => canPlace && (OpenSlots is { } open
    ? open.Contains(index)
    : (!Seeding || Route[index] is null) && (Hand is null || FitsAt(Hand, index)));

  /// <summary>
  /// Whether to light up route position `index` as a place for the tile in hand: every stop it may go in, except that
  /// while seeding a transport tile isn't suggested for the first or last stop (a route can't win with transport at
  /// either end) unless no other empty stop takes it. Those stops can still be clicked.
  /// </summary>
  public bool SuggestAt(int index) => CanPlaceAt(index) && !(Seeding && Hand is not null && GameGeo.IsTransport(Hand.Iso) && AtAnEnd(index) && AMiddleStopIsOpen());

  private bool AtAnEnd(int index) => index == 0 || index == Route.Count - 1;

  private bool AMiddleStopIsOpen() => Enumerable.Range(0, Route.Count).Any(i => !AtAnEnd(i) && CanPlaceAt(i));
}
