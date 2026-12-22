using GeographyGame.Games.Decks;

namespace GeographyGame.Games.Bots;

/// <summary>
/// What one seat can see, and nothing more: its own route and hand, the face-up discard piles, the activity log as the
/// server filters it for that player (opponents' deck draws and placements hidden), and the rule checks the client is
/// given (open slots, blocked piles, stuck). Bots get this, never the <see cref="Game"/>.
/// </summary>
public sealed class SeatView(Game game, int seat)
{
    public int Seat => seat;
    public int PlayerCount => game.Players.Count;
    public Player Me => game.Players[seat];
    public IReadOnlyList<List<Tile>> Discards => game.Discards;
    public DestinationDeck? Destination => game.Destination;
    public RouteDeck? Route => game.Route;
    public int? LockedDay => game.LockedDay;
    public TileSet TileSet => game.TileSet;

    /// <summary>Goal games: the goal this seat kept, with its knob set, or null.</summary>
    public Goals.DeckGoal? Goal => game.GoalOf(Me);

    public IEnumerable<GameActivity> Activity => game.Activity.Select(a => a.ForViewer(Me.Id));

    /// <summary>The seat a player id sits in.</summary>
    public int SeatOf(Guid? id) => game.Players.FindIndex(p => p.Id == id);

    public int[] OpenSlots(Tile tile) => game.OpenSlots(Me, tile);
    public bool[] BlockedPiles() => game.BlockedPiles(Me);
    public bool IsStuck() => game.IsStuck(Me);
}
